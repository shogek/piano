import { effect, Service, signal } from '@angular/core'
import { readStorage, writeStorage } from './storage'

export const THEMES = ['light', 'dark', 'system'] as const
export type Theme = (typeof THEMES)[number]

/** `index.html` reads this key too, to show the right theme before the app has loaded. */
const THEME_KEY = 'piano.theme'
const SOUND_KEY = 'piano.sound'

/** The player's choices, saved for the next visit. Keeps the page in the chosen theme. */
@Service()
export class Settings {
   readonly theme = signal(loadTheme())
   /** Whether the keys sound: on until the player turns it off. */
   readonly sound = signal(readStorage(SOUND_KEY) !== 'false')

   constructor() {
      effect(() => writeStorage(SOUND_KEY, String(this.sound())))

      const systemDark = matchMedia('(prefers-color-scheme: dark)')
      const isSystemDark = signal(systemDark.matches)
      systemDark.addEventListener('change', () => isSystemDark.set(systemDark.matches))

      effect(() => {
         const theme = this.theme()
         const isDark = theme === 'system' ? isSystemDark() : theme === 'dark'
         writeStorage(THEME_KEY, theme)
         document.documentElement.dataset['theme'] = isDark ? 'dark' : 'light'
         // Phone browsers tint their address bar with this.
         document
            .querySelector('meta[name="theme-color"]')
            ?.setAttribute('content', getComputedStyle(document.body).backgroundColor)
      })
   }
}

function loadTheme(): Theme {
   const saved = readStorage(THEME_KEY)
   return THEMES.find((theme) => theme === saved) ?? 'system'
}
