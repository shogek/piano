import { Component, signal } from '@angular/core'
import { type PianoKey, randomNote } from '@features/data/notes'
import { NotePrompt } from '@features/note-prompt/note-prompt'
import { PianoKeyboard } from '@features/piano-keyboard/piano-keyboard'
import { SettingsButton } from '@features/settings-button/settings-button'

/** How long the green result shows before the next note, in milliseconds. */
const NEXT_NOTE_DELAY = 800

@Component({
   imports: [NotePrompt, PianoKeyboard, SettingsButton],
   selector: 'app-root',
   styleUrl: './app.css',
   templateUrl: './app.html',
})
export class App {
   protected readonly note = signal(randomNote())
   protected readonly touchedKey = signal<PianoKey | null>(null)

   protected checkKey(key: PianoKey): void {
      if (this.touchedKey()?.includes(this.note())) {
         // Already found; the next note is on its way.
         return
      }

      this.touchedKey.set(key)
      if (key.includes(this.note())) {
         setTimeout(() => {
            this.note.update(randomNote)
            this.touchedKey.set(null)
         }, NEXT_NOTE_DELAY)
      }
   }
}
