import { Component, computed, input } from '@angular/core'

/** Sparks that fly once from a point on the screen. */
@Component({
   selector: 'app-sparks',
   templateUrl: './sparks.html',
   styleUrl: './sparks.css',
   host: {
      '[class.is-big]': 'isBig()',
      '[style.left.px]': 'x()',
      '[style.top.px]': 'y()',
   },
})
export class Sparks {
   readonly x = input.required<number>()
   readonly y = input.required<number>()
   /** For a celebration: more sparks, which fly further. */
   readonly isBig = input(false)
   /** The direction of each spark, in degrees. */
   protected readonly directions = computed(() => {
      const count = this.isBig() ? 24 : 12
      return Array.from({ length: count }, (_, index) => (index * 360) / count)
   })
}
