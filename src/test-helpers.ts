import { type Type } from '@angular/core'
import { type ComponentFixture, TestBed } from '@angular/core/testing'

export async function render<T>(component: Type<T>): Promise<ComponentFixture<T>> {
   const fixture = TestBed.createComponent(component)
   await fixture.whenStable()
   return fixture
}

/** The first element that matches. Fails the test when there is none. */
export function get<T extends Element = HTMLElement>(
   fixture: ComponentFixture<unknown>,
   selector: string,
): T {
   const element: T | null = fixture.nativeElement.querySelector(selector)
   if (!element) {
      throw new Error(`No element matches ${selector}`)
   }
   return element
}
