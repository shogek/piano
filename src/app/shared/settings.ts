import { effect, Service, signal } from '@angular/core'

export const THEMES = ['light', 'dark', 'system'] as const
export type Theme = (typeof THEMES)[number]

/** `index.html` reads this key too, to show the right theme before the app has loaded. */
const THEME_KEY = 'piano.theme'

/** The player's choices, saved for the next visit. Keeps the page in the chosen theme. */
@Service()
export class Settings {
   readonly theme = signal(loadTheme())

   constructor() {
      const systemDark = matchMedia('(prefers-color-scheme: dark)')
      const isSystemDark = signal(systemDark.matches)
      systemDark.addEventListener('change', () => isSystemDark.set(systemDark.matches))

      effect(() => {
         const theme = this.theme()
         const isDark = theme === 'system' ? isSystemDark() : theme === 'dark'
         saveTheme(theme)
         document.documentElement.dataset['theme'] = isDark ? 'dark' : 'light'
         // Phone browsers tint their address bar with this.
         document
            .querySelector('meta[name="theme-color"]')
            ?.setAttribute('content', getComputedStyle(document.body).backgroundColor)
      })
   }
}

function loadTheme(): Theme {
   try {
      const saved = localStorage.getItem(THEME_KEY)
      return THEMES.find((theme) => theme === saved) ?? 'system'
   } catch {
      // The browser blocks site data: even reading `localStorage` throws then.
      return 'system'
   }
}

function saveTheme(theme: Theme): void {
   try {
      localStorage.setItem(THEME_KEY, theme)
   } catch {
      // It still applies until the page is closed.
   }
}
