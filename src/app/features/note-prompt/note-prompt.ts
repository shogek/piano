import { Component, computed, input } from '@angular/core'
import { type Note, type PianoKey } from '@features/data/notes'
import { CheckIcon } from '@icons/check-icon'
import { CrossIcon } from '@icons/cross-icon'

/** Shows the note to find, and whether the key touched last was the right one. */
@Component({
   imports: [CheckIcon, CrossIcon],
   selector: 'app-note-prompt',
   templateUrl: './note-prompt.html',
   styleUrl: './note-prompt.css',
   host: {
      '[class.is-right]': 'isRight()',
      '[class.is-wrong]': 'isWrong()',
   },
})
export class NotePrompt {
   readonly note = input.required<Note>()
   /** The key touched last for this note, `null` before the first one. */
   readonly touchedKey = input.required<PianoKey | null>()
   protected readonly isRight = computed(() => this.touchedKey() === this.note())
   protected readonly isWrong = computed(() => this.touchedKey() !== null && !this.isRight())
}
