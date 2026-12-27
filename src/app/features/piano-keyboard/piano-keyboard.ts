import { Component, output } from '@angular/core'
import { KEYS, type PianoKey } from '@features/data/notes'
import { HeldKey } from './held-key'

/** Two octaves of piano keys, of which portrait shows one. */
@Component({
   imports: [HeldKey],
   selector: 'app-piano-keyboard',
   templateUrl: './piano-keyboard.html',
   styleUrl: './piano-keyboard.css',
})
export class PianoKeyboard {
   readonly touched = output<PianoKey>()
   protected readonly octaves = [1, 2]
   protected readonly keys = KEYS

   protected isBlack(key: PianoKey): boolean {
      return key.length === 2
   }
}
