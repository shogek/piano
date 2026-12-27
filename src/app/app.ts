import { Component, inject, signal } from '@angular/core'
import { type CheckedTouch, type KeyTouch, randomNote } from '@features/data/notes'
import { NotePrompt } from '@features/note-prompt/note-prompt'
import { PianoKeyboard } from '@features/piano-keyboard/piano-keyboard'
import { SettingsButton } from '@features/settings-button/settings-button'
import { Sparks } from '@features/sparks/sparks'
import { Feedback } from '@shared/feedback'

/** How long the green result shows before the next note, in milliseconds. */
const NEXT_NOTE_DELAY = 500

@Component({
   imports: [NotePrompt, PianoKeyboard, SettingsButton, Sparks],
   selector: 'app-root',
   styleUrl: './app.css',
   templateUrl: './app.html',
})
export class App {
   private readonly feedback = inject(Feedback)
   protected readonly note = signal(randomNote())
   /** The last touch for this note, `null` before the first one. */
   protected readonly lastTouch = signal<CheckedTouch | null>(null)
   /** The last right touch. It stays when the next note comes, so its sparks can finish. */
   protected readonly found = signal<KeyTouch | null>(null)

   protected checkKey(touch: KeyTouch): void {
      if (this.lastTouch()?.isRight) {
         // Already found; the next note is on its way.
         return
      }

      const isRight = touch.key.includes(this.note())
      this.lastTouch.set({ ...touch, isRight })
      this.feedback.vibrate(isRight ? 20 : [40, 60, 40])
      if (isRight) {
         this.found.set(touch)
         setTimeout(() => {
            this.note.update(randomNote)
            this.lastTouch.set(null)
         }, NEXT_NOTE_DELAY)
      }
   }
}
