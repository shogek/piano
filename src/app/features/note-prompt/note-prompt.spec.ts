import { type CheckedTouch, type PianoKey } from '@features/data/notes'
import { query, render } from '@test-helpers'
import { NotePrompt } from './note-prompt'

function checkedTouch(key: PianoKey, isRight: boolean): CheckedTouch {
   return { key, index: 0, x: 0, y: 0, isRight }
}

/** What the prompt shows after this touch: its texts, its mark and its colour. */
async function show(note: string, lastTouch: CheckedTouch | null) {
   const fixture = await render(NotePrompt, { note, lastTouch })
   return {
      note: query(fixture, '.note')?.textContent,
      message: query(fixture, '.message')?.textContent,
      check: query(fixture, 'app-check-icon') !== null,
      cross: query(fixture, 'app-cross-icon') !== null,
      colour: fixture.nativeElement.className,
   }
}

describe('NotePrompt', () => {
   it('should show only the note before a key is touched', async () => {
      // Act
      const prompt = await show('Sol', null)

      // Assert
      expect(prompt).toEqual({ note: 'Sol', check: false, cross: false, colour: '' })
   })

   it('should turn green with a check mark after the right key', async () => {
      // Act
      const prompt = await show('La♭', checkedTouch(['Sol♯', 'La♭'], true))

      // Assert
      expect(prompt).toEqual({ note: 'La♭', check: true, cross: false, colour: 'is-right' })
   })

   it.each([
      [['Fa'], 'That was Fa'],
      [['Sol♯', 'La♭'], 'That was Sol♯ / La♭'],
   ])('should turn red with a cross and name the wrong key: %s', async (key, message) => {
      // Act
      const prompt = await show('Sol', checkedTouch(key, false))

      // Assert
      expect(prompt).toEqual({
         note: 'Sol',
         message,
         check: false,
         cross: true,
         colour: 'is-wrong',
      })
   })

   it('should shake the note again when the same wrong key is touched again', async () => {
      // Arrange
      const fixture = await render(NotePrompt, {
         note: 'Sol',
         lastTouch: checkedTouch(['Fa'], false),
      })
      const shaken = query(fixture, '.note')

      // Act
      fixture.componentRef.setInput('lastTouch', checkedTouch(['Fa'], false))
      await fixture.whenStable()

      // Assert
      // Only a new element starts its animation from the beginning.
      expect(query(fixture, '.note')).not.toBe(shaken)
   })
})
