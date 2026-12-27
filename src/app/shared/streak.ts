import { computed, Service, signal } from '@angular/core'
import { readStorage, writeStorage } from './storage'

const BEST_KEY = 'piano.best-streak'
/** The lengths that are celebrated. */
const MILESTONES = [10, 25, 50]

/** How many notes in a row the player has found on the first try. */
@Service()
export class Streak {
   readonly length = signal(0)
   /** The longest streak before this one, 0 if there was none. */
   private readonly bestBefore = signal(Number(readStorage(BEST_KEY)) || 0)
   /** The longest streak ever, this one included. It is saved for the next visit. */
   readonly best = computed(() => Math.max(this.length(), this.bestBefore()))
   readonly isNewBest = computed(() => this.bestBefore() > 0 && this.length() > this.bestBefore())

   /** Counts one more note. Returns whether to celebrate: at a milestone, or as the best streak is beaten. */
   extend(): boolean {
      const length = this.length() + 1
      this.length.set(length)
      writeStorage(BEST_KEY, String(this.best()))
      return MILESTONES.includes(length) || (this.isNewBest() && length === this.bestBefore() + 1)
   }

   end(): void {
      // First, because the best streak includes this one only until its length is gone.
      this.bestBefore.set(this.best())
      this.length.set(0)
   }
}
