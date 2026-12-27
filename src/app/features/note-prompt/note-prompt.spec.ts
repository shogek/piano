import { type PianoKey } from '@features/data/notes'
import { query, render } from '@test-helpers'
import { NotePrompt } from './note-prompt'

/** What the prompt shows for this note after this key: its texts, its mark and its colour. */
async function show(note: string, touchedKey: PianoKey | null) {
   const fixture = await render(NotePrompt, { note, touchedKey })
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

   it.each([
      ['Sol', ['Sol']],
      ['Sol♯', ['Sol♯', 'La♭']],
      ['La♭', ['Sol♯', 'La♭']],
   ])('should turn green with a check mark after the right key for %s', async (note, key) => {
      // Act
      const prompt = await show(note, key)

      // Assert
      expect(prompt).toEqual({ note, check: true, cross: false, colour: 'is-right' })
   })

   it.each([
      ['Sol', ['Fa'], 'That was Fa'],
      ['Sol', ['Sol♯', 'La♭'], 'That was Sol♯ / La♭'],
      ['La♭', ['La'], 'That was La'],
   ])(
      'should turn red with a cross and name the wrong key: for %s, %s',
      async (note, key, message) => {
         // Act
         const prompt = await show(note, key)

         // Assert
         expect(prompt).toEqual({ note, message, check: false, cross: true, colour: 'is-wrong' })
      },
   )
})
