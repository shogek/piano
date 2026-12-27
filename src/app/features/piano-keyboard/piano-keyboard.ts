import { Component, inject, input, output } from '@angular/core'
import { type CheckedTouch, KEYS, type KeyTouch, type PianoKey } from '@features/data/notes'
import { Feedback } from '@shared/feedback'
import { HeldKey } from './held-key'

/** Two octaves of piano keys, of which portrait shows one. */
@Component({
   imports: [HeldKey],
   selector: 'app-piano-keyboard',
   templateUrl: './piano-keyboard.html',
   styleUrl: './piano-keyboard.css',
})
export class PianoKeyboard {
   /** The touch whose key shows if it was right, `null` for none. */
   readonly lastTouch = input.required<CheckedTouch | null>()
   readonly touched = output<KeyTouch>()
   private readonly feedback = inject(Feedback)
   protected readonly octaves = [0, 1]
   protected readonly keys = KEYS

   protected isBlack(key: PianoKey): boolean {
      return key.length === 2
   }

   protected touchKey(key: PianoKey, index: number, { clientX, clientY }: PointerEvent): void {
      this.feedback.playKey(index)
      this.touched.emit({ key, index, x: clientX, y: clientY })
   }
}
