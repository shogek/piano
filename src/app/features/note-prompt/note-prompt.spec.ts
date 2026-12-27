import { query, render } from '@test-helpers'
import { NotePrompt } from './note-prompt'

/** What the prompt shows for "Sol" after this key: its texts, its mark and its colour. */
async function show(touchedKey: string | null) {
   const fixture = await render(NotePrompt, { note: 'Sol', touchedKey })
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
      const prompt = await show(null)

      // Assert
      expect(prompt).toEqual({ note: 'Sol', check: false, cross: false, colour: '' })
   })

   it('should turn green with a check mark after the right key', async () => {
      // Act
      const prompt = await show('Sol')

      // Assert
      expect(prompt).toEqual({ note: 'Sol', check: true, cross: false, colour: 'is-right' })
   })

   it.each([
      ['Fa', 'That was Fa'],
      ['black', 'That was a black key'],
   ])('should turn red with a cross and name the wrong key: %s', async (key, message) => {
      // Act
      const prompt = await show(key)

      // Assert
      expect(prompt).toEqual({
         note: 'Sol',
         message,
         check: false,
         cross: true,
         colour: 'is-wrong',
      })
   })
})
