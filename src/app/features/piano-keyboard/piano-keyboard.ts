import { Component, output } from '@angular/core'
import { type Note, NOTES, type PianoKey } from '@features/data/notes'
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
   protected readonly notes = NOTES

   protected hasBlackKeyAfter(note: Note): boolean {
      return note !== 'Mi' && note !== 'Si'
   }
}
