import { TestBed } from '@angular/core/testing'
import { Settings } from './settings'

const THEME_KEY = 'piano.theme'

/** Stands in for the phone's own theme setting. */
function mockSystemTheme(dark: boolean) {
   const media = Object.assign(new EventTarget(), { matches: dark })
   vi.spyOn(window, 'matchMedia').mockReturnValue(media as unknown as MediaQueryList)
   return {
      change: (nowDark: boolean) => {
         media.matches = nowDark
         media.dispatchEvent(new Event('change'))
         TestBed.tick()
      },
   }
}

/** The settings, once the page shows them. */
function startSettings(): Settings {
   const settings = TestBed.inject(Settings)
   TestBed.tick()
   return settings
}

function appliedTheme(): string | undefined {
   return document.documentElement.dataset['theme']
}

describe('Settings', () => {
   afterEach(() => {
      vi.restoreAllMocks()
      delete document.documentElement.dataset['theme']
   })

   it('should follow the system theme until the player chooses one', () => {
      // Arrange
      const system = mockSystemTheme(true)
      const settings = startSettings()
      const themeAtFirst = appliedTheme()

      // Act
      system.change(false)

      // Assert
      expect(settings.theme()).toBe('system')
      expect(themeAtFirst).toBe('dark')
      expect(appliedTheme()).toBe('light')
   })

   it.each([
      ['dark', false],
      ['light', true],
   ] as const)('should keep the chosen %s theme when the system theme changes', (theme, dark) => {
      // Arrange
      const system = mockSystemTheme(!dark)
      const settings = startSettings()

      // Act
      settings.theme.set(theme)
      system.change(dark)

      // Assert
      expect(appliedTheme()).toBe(theme)
   })

   it('should start with the theme chosen last time', () => {
      // Arrange
      mockSystemTheme(true)
      startSettings().theme.set('light')
      TestBed.tick()
      TestBed.resetTestingModule()

      // Act
      const settings = startSettings()

      // Assert
      expect(settings.theme()).toBe('light')
      expect(appliedTheme()).toBe('light')
      // index.html reads this key too.
      expect(localStorage.getItem(THEME_KEY)).toBe('light')
   })

   it('should follow the system theme when the saved one is unknown', () => {
      // Arrange
      mockSystemTheme(true)
      localStorage.setItem(THEME_KEY, 'sepia')

      // Act
      const settings = startSettings()

      // Assert
      expect(settings.theme()).toBe('system')
      expect(appliedTheme()).toBe('dark')
   })

   it('should still apply a theme while the browser blocks storage', () => {
      // Arrange
      vi.spyOn(window, 'localStorage', 'get').mockImplementation(() => {
         throw new DOMException('Access is denied for this document.', 'SecurityError')
      })
      const settings = startSettings()

      // Act
      settings.theme.set('dark')
      TestBed.tick()

      // Assert
      expect(appliedTheme()).toBe('dark')
   })

   it('should have the sound on until the player turns it off, also on the next visit', () => {
      // Arrange
      const settings = startSettings()
      const soundAtFirst = settings.sound()

      // Act
      settings.sound.set(false)
      TestBed.tick()
      TestBed.resetTestingModule()

      // Assert
      expect(soundAtFirst).toBe(true)
      expect(startSettings().sound()).toBe(false)
   })

   it("should give the browser's address bar the background of the chosen theme", () => {
      // Arrange
      const addressBar = document.createElement('meta')
      addressBar.name = 'theme-color'
      const styles = document.createElement('style')
      styles.textContent = '[data-theme="dark"] body { background-color: rgb(1, 2, 3) }'
      document.head.append(addressBar, styles)
      onTestFinished(() => {
         addressBar.remove()
         styles.remove()
      })
      const settings = startSettings()

      // Act
      settings.theme.set('dark')
      TestBed.tick()

      // Assert
      expect(addressBar.content).toBe('rgb(1, 2, 3)')
   })
})
