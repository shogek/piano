import { TestBed } from '@angular/core/testing'
import { type CheckedTouch } from '@features/data/notes'
import { Feedback } from '@shared/feedback'
import { collect, getKeys, render, touch } from '@test-helpers'
import { PianoKeyboard } from './piano-keyboard'

const OCTAVE = [
   'Do',
   'Do♯ / Re♭',
   'Re',
   'Re♯ / Mi♭',
   'Mi',
   'Fa',
   'Fa♯ / Sol♭',
   'Sol',
   'Sol♯ / La♭',
   'La',
   'La♯ / Si♭',
   'Si',
]

describe('PianoKeyboard', () => {
   it('should have two octaves, with the black keys where a piano has them', async () => {
      // Act
      const fixture = await render(PianoKeyboard, { lastTouch: null })

      // Assert
      expect(getKeys(fixture).map((key) => key.ariaLabel)).toEqual([...OCTAVE, ...OCTAVE])
      const blackKeys = getKeys(fixture).filter((key) => key.classList.contains('black-key'))
      const sharps = OCTAVE.filter((label) => label.includes('♯'))
      expect(blackKeys.map((key) => key.ariaLabel)).toEqual([...sharps, ...sharps])
   })

   it('should not show the names of the keys', async () => {
      // Act
      const fixture = await render(PianoKeyboard, { lastTouch: null })

      // Assert
      expect(getKeys(fixture)).not.toHaveLength(0)
      expect(fixture.nativeElement.textContent.trim()).toBe('')
   })

   it('should report and play every key when it is touched, before the finger lifts', async () => {
      // Arrange
      const playKey = vi.spyOn(TestBed.inject(Feedback), 'playKey')
      const fixture = await render(PianoKeyboard, { lastTouch: null })
      const touched = collect(fixture.componentInstance.touched)

      // Act
      for (const key of getKeys(fixture)) {
         touch(fixture, key)
      }

      // Assert
      const octave = OCTAVE.map((label) => label.split(' / '))
      expect(touched.map(({ key }) => key)).toEqual([...octave, ...octave])
      const fromLeftToRight = [...touched.keys()]
      expect(touched.map(({ index }) => index)).toEqual(fromLeftToRight)
      expect(playKey.mock.calls.flat()).toEqual(fromLeftToRight)
   })

   it('should report where on the screen a key is touched', async () => {
      // Arrange
      const fixture = await render(PianoKeyboard, { lastTouch: null })
      const touched = collect(fixture.componentInstance.touched)

      // Act
      getKeys(fixture, 'La')[1].dispatchEvent(
         new PointerEvent('pointerdown', { clientX: 12, clientY: 34 }),
      )

      // Assert
      expect(touched).toEqual([{ key: ['La'], index: 21, x: 12, y: 34 }])
   })

   it.each([
      ['green', true, 'is-right'],
      ['red', false, 'is-wrong'],
   ])('should flash only the touched key %s, on every touch', async (_, isRight, colour) => {
      // Arrange
      const lastTouch: CheckedTouch = { key: ['Do'], index: 12, x: 0, y: 0, isRight }
      const fixture = await render(PianoKeyboard, { lastTouch })
      const flashes = () => getKeys(fixture).map((key) => key.querySelector('.flash'))
      const first = flashes()

      // Act
      fixture.componentRef.setInput('lastTouch', { ...lastTouch })
      await fixture.whenStable()

      // Assert
      expect(first.flatMap((flash, index) => (flash ? [index] : []))).toEqual([12])
      expect(first[12]?.classList).toContain(colour)
      // Only a new element starts its animation from the beginning.
      expect(flashes()[12]).not.toBe(first[12])
   })

   it.each(['pointerup', 'pointerleave'])(
      'should show every held key as held, until its own %s',
      async (release) => {
         // Arrange
         const fixture = await render(PianoKeyboard, { lastTouch: null })
         const heldKeys = () =>
            getKeys(fixture)
               .filter((key) => key.classList.contains('is-held'))
               .map((key) => key.ariaLabel)
         const [first, second] = getKeys(fixture)

         // Act
         touch(fixture, first)
         touch(fixture, second)
         const whileBothHeld = heldKeys()
         first.dispatchEvent(new PointerEvent(release))
         fixture.detectChanges()

         // Assert
         expect(whileBothHeld).toEqual(['Do', 'Do♯ / Re♭'])
         expect(heldKeys()).toEqual(['Do♯ / Re♭'])
      },
   )
})
