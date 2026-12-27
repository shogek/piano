import { type OutputRef, type Type } from '@angular/core'
import { type ComponentFixture, TestBed } from '@angular/core/testing'

type Fixture = ComponentFixture<unknown>

export async function render<T>(
   component: Type<T>,
   inputs: Readonly<Record<string, unknown>> = {},
): Promise<ComponentFixture<T>> {
   const fixture = TestBed.createComponent(component)
   for (const [name, value] of Object.entries(inputs)) {
      fixture.componentRef.setInput(name, value)
   }
   await fixture.whenStable()
   return fixture
}

/** A list that everything the output emits from now on is added to. */
export function collect<T>(output: OutputRef<T>): readonly T[] {
   const emitted: T[] = []
   output.subscribe((value) => emitted.push(value))
   return emitted
}

export function query(fixture: Fixture, selector: string): HTMLElement | null {
   return fixture.nativeElement.querySelector(selector)
}

/** The piano keys with this label, from left to right, or every key. */
export function getKeys(fixture: Fixture, label?: string): HTMLElement[] {
   const keys: HTMLElement[] = [...fixture.nativeElement.querySelectorAll('button')]
   return label ? keys.filter((key) => key.ariaLabel === label) : keys
}

/** Touches a piano key without lifting the finger. */
export function touch(fixture: Fixture, key: HTMLElement): void {
   key.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }))
   // Not whenStable(), which never settles while a test controls the clock.
   fixture.detectChanges()
}
