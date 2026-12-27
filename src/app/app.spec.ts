import { type ComponentFixture } from '@angular/core/testing'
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
      wait(fixture, 800)

      // Act
      touch(fixture, getKeys(fixture, blackKey)[0])
      touch(fixture, getKeys(fixture, 'Fa')[0])
      const result = shown(fixture)
      wait(fixture, 800)

      // Assert
      expect(result).toBe(`${note} right`)
      expect(shown(fixture)).toBe(whiteKey)
   })

   it('should ask for another note 0.8 seconds after the right key', async () => {
      // Arrange
      const fixture = await startGame()
      touch(fixture, getKeys(fixture, 'Do')[0])

      // Act
      wait(fixture, 799)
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
      wait(fixture, 500)

      // Act
      touch(fixture, getKeys(fixture, 'Fa')[0])
      touch(fixture, getKeys(fixture, 'Do')[0])
      const afterMoreKeys = shown(fixture)
      wait(fixture, 300)
      const next = shown(fixture)
      wait(fixture, 800)

      // Assert
      expect(afterMoreKeys).toBe('Do right')
      expect(next).toBe('Do♯')
      expect(shown(fixture)).toBe('Do♯')
   })
})
