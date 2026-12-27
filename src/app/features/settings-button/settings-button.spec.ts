import { type ComponentFixture, TestBed } from '@angular/core/testing'
import { Settings } from '@shared/settings'
import { render } from '@test-helpers'
import { SettingsButton } from './settings-button'

function getParts(fixture: ComponentFixture<SettingsButton>) {
   const page: HTMLElement = fixture.nativeElement
   const options = [...page.querySelectorAll('label')].map((label) => ({
      name: label.textContent?.trim(),
      input: label.control as HTMLInputElement,
   }))
   return { button: page.querySelector('button')!, dialog: page.querySelector('dialog')!, options }
}

describe('SettingsButton', () => {
   it('should offer the three themes and show which one is chosen', async () => {
      // Arrange
      TestBed.inject(Settings).theme.set('dark')

      // Act
      const { options } = getParts(await render(SettingsButton))

      // Assert
      expect(options.map(({ name, input }) => [name, input.checked])).toEqual([
         ['Light', false],
         ['Dark', true],
         ['System', false],
      ])
   })

   it('should change the theme, leaving the dialog open', async () => {
      // Arrange
      const { button, dialog, options } = getParts(await render(SettingsButton))
      button.click()

      // Act
      options.find(({ name }) => name === 'Dark')!.input.click()

      // Assert
      expect(TestBed.inject(Settings).theme()).toBe('dark')
      expect(dialog.open).toBe(true)
   })

   it('should close the dialog on a tap outside it, not on one inside', async () => {
      // Arrange
      const { button, dialog } = getParts(await render(SettingsButton))
      button.click()

      // Act
      dialog.querySelector('h2')!.click()
      const openAfterTapInside = dialog.open
      dialog.click()

      // Assert
      expect(openAfterTapInside).toBe(true)
      expect(dialog.open).toBe(false)
   })
})
