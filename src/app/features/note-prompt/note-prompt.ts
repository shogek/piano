import { Component, input } from '@angular/core'
import { type CheckedTouch } from '@features/data/notes'
import { CheckIcon } from '@icons/check-icon'
import { CrossIcon } from '@icons/cross-icon'

/** Shows the note to find, and whether the key touched last was the right one. */
@Component({
   imports: [CheckIcon, CrossIcon],
   selector: 'app-note-prompt',
   templateUrl: './note-prompt.html',
   styleUrl: './note-prompt.css',
   host: {
      '[class.is-right]': 'lastTouch()?.isRight === true',
      '[class.is-wrong]': 'lastTouch()?.isRight === false',
   },
})
export class NotePrompt {
   readonly note = input.required<string>()
   /** The last touch for this note, `null` before the first one. */
   readonly lastTouch = input.required<CheckedTouch | null>()
}
