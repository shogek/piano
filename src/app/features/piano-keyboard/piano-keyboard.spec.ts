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
      const fixture = await render(PianoKeyboard)

      // Assert
      expect(getKeys(fixture).map((key) => key.ariaLabel)).toEqual([...OCTAVE, ...OCTAVE])
      const blackKeys = getKeys(fixture).filter((key) => key.classList.contains('black-key'))
      const sharps = OCTAVE.filter((label) => label.includes('♯'))
      expect(blackKeys.map((key) => key.ariaLabel)).toEqual([...sharps, ...sharps])
   })

   it('should not show the names of the keys', async () => {
      // Act
      const fixture = await render(PianoKeyboard)

      // Assert
      expect(getKeys(fixture)).not.toHaveLength(0)
      expect(fixture.nativeElement.textContent.trim()).toBe('')
   })

   it('should report every key when it is touched, before the finger lifts', async () => {
      // Arrange
      const fixture = await render(PianoKeyboard)
      const touched = collect(fixture.componentInstance.touched)

      // Act
      for (const key of getKeys(fixture)) {
         touch(fixture, key)
      }

      // Assert
      const octave = OCTAVE.map((label) => label.split(' / '))
      expect(touched).toEqual([...octave, ...octave])
   })

   it.each(['pointerup', 'pointerleave'])(
      'should show every held key as held, until its own %s',
      async (release) => {
         // Arrange
         const fixture = await render(PianoKeyboard)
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
