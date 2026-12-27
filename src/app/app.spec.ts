import { type ComponentFixture, TestBed } from '@angular/core/testing'
import { Feedback } from '@shared/feedback'
import { Streak } from '@shared/streak'
import { getKeys, query, render, touch } from '@test-helpers'
import { App } from './app'

/**
 * The game with `Math.random()` fixed at `pick`.
 * At 0 it asks for "Do", "Do♯", "Do" and so on, at 0.99 for "Si", "Si♭", "Si" and so on.
 */
async function startGame(pick = 0): Promise<ComponentFixture<App>> {
   const random = vi.spyOn(Math, 'random').mockReturnValue(pick)
   const fixture = await render(App)
   vi.useFakeTimers()
   onTestFinished(() => {
      vi.useRealTimers()
      random.mockRestore()
   })
   return fixture
}

function wait(fixture: ComponentFixture<App>, milliseconds: number): void {
   vi.advanceTimersByTime(milliseconds)
   fixture.detectChanges()
}

/** The note to find, and whether the last key was right or wrong. */
function shown(fixture: ComponentFixture<App>): string {
   const result = ['right', 'wrong'].find((name) => query(fixture, `.is-${name}`))
   return [query(fixture, '.note')?.textContent, result].filter(Boolean).join(' ')
}

describe('App', () => {
   it('should start with a note to find', async () => {
      // Act
      const fixture = await startGame()

      // Assert
      expect(shown(fixture)).toBe('Do')
   })

   it.each([
      ['first', 0],
      ['second', 1],
   ])('should accept the right key in the %s octave', async (_, octave) => {
      // Arrange
      const fixture = await startGame()

      // Act
      touch(fixture, getKeys(fixture, 'Do')[octave])

      // Assert
      expect(shown(fixture)).toBe('Do right')
   })

   it.each([
      ['Do♯', 0, 'Do', 'Do♯ / Re♭'],
      ['Si♭', 0.99, 'Si', 'La♯ / Si♭'],
   ])('should accept the black key of %s', async (note, pick, whiteKey, blackKey) => {
      // Arrange
      const fixture = await startGame(pick)
      touch(fixture, getKeys(fixture, whiteKey)[0])
      wait(fixture, 500)

      // Act
      touch(fixture, getKeys(fixture, blackKey)[0])
      touch(fixture, getKeys(fixture, 'Fa')[0])
      const result = shown(fixture)
      wait(fixture, 500)

      // Assert
      expect(result).toBe(`${note} right`)
      expect(shown(fixture)).toBe(whiteKey)
   })

   it('should ask for another note half a second after the right key', async () => {
      // Arrange
      const fixture = await startGame()
      touch(fixture, getKeys(fixture, 'Do')[0])

      // Act
      wait(fixture, 499)
      const justBefore = shown(fixture)
      wait(fixture, 1)

      // Assert
      expect(justBefore).toBe('Do right')
      expect(shown(fixture)).toBe('Do♯')
   })

   it('should keep the note after a wrong key until its own key is touched', async () => {
      // Arrange
      const fixture = await startGame()

      // Act
      touch(fixture, getKeys(fixture, 'Fa')[0])
      wait(fixture, 60_000)
      const afterWrongKey = shown(fixture)
      touch(fixture, getKeys(fixture, 'Do')[0])

      // Assert
      expect(afterWrongKey).toBe('Do wrong')
      expect(shown(fixture)).toBe('Do right')
   })

   it('should ignore keys until the next note comes', async () => {
      // Arrange
      const fixture = await startGame()
      touch(fixture, getKeys(fixture, 'Do')[0])
      wait(fixture, 300)

      // Act
      touch(fixture, getKeys(fixture, 'Fa')[0])
      touch(fixture, getKeys(fixture, 'Do')[0])
      const afterMoreKeys = shown(fixture)
      wait(fixture, 200)
      const next = shown(fixture)
      wait(fixture, 500)

      // Assert
      expect(afterMoreKeys).toBe('Do right')
      expect(next).toBe('Do♯')
      expect(shown(fixture)).toBe('Do♯')
   })
   it('should vibrate twice for a wrong key and briefly for the right one', async () => {
      // Arrange
      const vibrate = vi.spyOn(TestBed.inject(Feedback), 'vibrate')
      const fixture = await startGame()

      // Act
      touch(fixture, getKeys(fixture, 'Fa')[0])
      touch(fixture, getKeys(fixture, 'Do')[0])
      touch(fixture, getKeys(fixture, 'Do')[0])

      // Assert
      expect(vibrate.mock.calls).toEqual([[[40, 60, 40]], [20]])
   })

   it('should throw sparks from the right key only, which outlast its note', async () => {
      // Arrange
      const fixture = await startGame()

      // Act
      touch(fixture, getKeys(fixture, 'Fa')[0])
      const afterWrongKey = query(fixture, 'app-sparks')
      touch(fixture, getKeys(fixture, 'Do')[0])
      const afterRightKey = query(fixture, 'app-sparks')
      wait(fixture, 500)

      // Assert
      expect(afterWrongKey).toBeNull()
      expect(afterRightKey).not.toBeNull()
      expect(query(fixture, 'app-sparks')).toBe(afterRightKey)
   })

   it('should count the notes found on the first try, until a wrong key', async () => {
      // Arrange
      const fixture = await startGame()
      const streak = TestBed.inject(Streak)
      const findNote = (key: string) => {
         touch(fixture, getKeys(fixture, key)[0])
         wait(fixture, 500)
         return streak.length()
      }

      // Act
      const lengths = [
         findNote('Do'),
         findNote('Do♯ / Re♭'),
         findNote('Fa'), // Wrong: it asks for Do.
         findNote('Do'), // Right, but not on the first try.
         findNote('Do♯ / Re♭'),
      ]

      // Assert
      expect(lengths).toEqual([1, 2, 0, 0, 1])
      expect(streak.best()).toBe(2)
   })

   it('should throw bigger sparks when the streak is celebrated', async () => {
      // Arrange
      vi.spyOn(TestBed.inject(Streak), 'extend').mockReturnValueOnce(false).mockReturnValue(true)
      const fixture = await startGame()

      // Act
      touch(fixture, getKeys(fixture, 'Do')[0])
      const first = query(fixture, 'app-sparks')?.className
      wait(fixture, 500)
      touch(fixture, getKeys(fixture, 'Do♯ / Re♭')[0])

      // Assert
      expect(first).toBe('')
      expect(query(fixture, 'app-sparks')?.className).toBe('is-big')
   })
})
