import { Component, input } from '@angular/core'

/** Sparks that fly once from a point on the screen. */
@Component({
   selector: 'app-sparks',
   templateUrl: './sparks.html',
   styleUrl: './sparks.css',
   host: {
      '[style.left.px]': 'x()',
      '[style.top.px]': 'y()',
   },
})
export class Sparks {
   readonly x = input.required<number>()
   readonly y = input.required<number>()
   /** The direction of each spark, in degrees. */
   protected readonly directions = Array.from({ length: 12 }, (_, index) => index * 30)
}
