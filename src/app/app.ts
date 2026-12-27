import { Component, inject, signal } from '@angular/core'
import { type CheckedTouch, type KeyTouch, randomNote } from '@features/data/notes'
import { NotePrompt } from '@features/note-prompt/note-prompt'
import { PianoKeyboard } from '@features/piano-keyboard/piano-keyboard'
import { SettingsButton } from '@features/settings-button/settings-button'
import { Sparks } from '@features/sparks/sparks'
import { StreakCounter } from '@features/streak-counter/streak-counter'
import { Feedback } from '@shared/feedback'
import { Streak } from '@shared/streak'

/** How long the green result shows before the next note, in milliseconds. */
const NEXT_NOTE_DELAY = 500

@Component({
   imports: [NotePrompt, PianoKeyboard, SettingsButton, Sparks, StreakCounter],
   selector: 'app-root',
   styleUrl: './app.css',
   templateUrl: './app.html',
})
export class App {
   private readonly feedback = inject(Feedback)
   private readonly streak = inject(Streak)
   protected readonly note = signal(randomNote())
   /** The last touch for this note, `null` before the first one. */
   protected readonly lastTouch = signal<CheckedTouch | null>(null)
   /** Where the last right touch throws sparks. It stays when the next note comes, so they can finish. */
   protected readonly sparks = signal<{ x: number; y: number; isBig: boolean } | null>(null)

   protected checkKey(touch: KeyTouch): void {
      if (this.lastTouch()?.isRight) {
         // Already found; the next note is on its way.
         return
      }

      const isRight = touch.key.includes(this.note())
      const isFirstTry = this.lastTouch() === null
      this.lastTouch.set({ ...touch, isRight })
      this.feedback.vibrate(isRight ? 20 : [40, 60, 40])
      if (isRight) {
         // Only a note found on the first try counts.
         const isBig = isFirstTry && this.streak.extend()
         this.sparks.set({ x: touch.x, y: touch.y, isBig })
         setTimeout(() => {
            this.note.update(randomNote)
            this.lastTouch.set(null)
         }, NEXT_NOTE_DELAY)
      } else {
         this.streak.end()
      }
   }
}
