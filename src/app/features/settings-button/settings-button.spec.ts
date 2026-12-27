import { type ComponentFixture, TestBed } from '@angular/core/testing'
import { Settings } from '@shared/settings'
import { render } from '@test-helpers'
import { SettingsButton } from './settings-button'

function getParts(fixture: ComponentFixture<SettingsButton>) {
   const page: HTMLElement = fixture.nativeElement
   const inputs = [...page.querySelectorAll('label')].map((label) => ({
      name: label.textContent?.trim(),
      input: label.control as HTMLInputElement,
   }))
   const options = inputs.filter(({ input }) => input.type === 'radio')
   const sound = inputs.find(({ name }) => name === 'Sound')!.input
   return {
      button: page.querySelector('button')!,
      dialog: page.querySelector('dialog')!,
      options,
      sound,
   }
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

   it('should turn the sound off and on again', async () => {
      // Arrange
      const { sound } = getParts(await render(SettingsButton))
      const settings = TestBed.inject(Settings)
      const checkedAtFirst = sound.checked

      // Act
      sound.click()
      const afterOneTap = settings.sound()
      sound.click()

      // Assert
      expect(checkedAtFirst).toBe(true)
      expect(afterOneTap).toBe(false)
      expect(settings.sound()).toBe(true)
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
