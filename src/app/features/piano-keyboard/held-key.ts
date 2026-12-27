import { Directive, signal } from '@angular/core'

/**
 * Marks a piano key as held while a finger is on it.
 * `:active` cannot do this: Chrome sets it late for a touch, and never for several fingers.
 */
@Directive({
   selector: 'button[appHeldKey]',
   host: {
      '[class.is-held]': 'held()',
      '(pointerdown)': 'held.set(true)',
      '(pointerup)': 'held.set(false)',
      // A mouse that slides off the key, or a touch the phone takes over.
      '(pointerleave)': 'held.set(false)',
   },
})
export class HeldKey {
   protected readonly held = signal(false)
}
