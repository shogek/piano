import { Component, inject } from '@angular/core'
import { Streak } from '@shared/streak'

/** Shows how many notes in a row were found on the first try, and the best streak. */
@Component({
   selector: 'app-streak-counter',
   templateUrl: './streak-counter.html',
   styleUrl: './streak-counter.css',
})
export class StreakCounter {
   protected readonly streak = inject(Streak)
}
