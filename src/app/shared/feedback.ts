import { inject, Service } from '@angular/core'
import { Settings } from './settings'

/** How loud each key is, from 0 to 1. Leaves room for a few keys at once before the sound distorts. */
const VOLUME = 0.4
/** How long a key sounds, in seconds. */
const NOTE_LENGTH = 1.5
/** The loudness of a key's overtones, after nothing and the key's own pitch. They make it sound like a piano. */
const OVERTONES = [0, 1, 0.4, 0.2, 0.1]
/** Which key La is, counted from Do. In the first octave it sounds at 440 Hz, the pitch that pianos are tuned by. */
const LA = 9

/** What the player hears and feels. */
@Service()
export class Feedback {
   private readonly settings = inject(Settings)
   private context?: AudioContext

   /** Plays a key by its index, counted from the Do in the middle of a piano. */
   playKey(index: number): void {
      if (this.settings.sound()) {
         whenAllowed(() => this.play(440 * 2 ** ((index - LA) / 12)))
      }
   }

   /** Vibrates the phone for so many milliseconds, or in a pattern of vibrations and pauses. */
   vibrate(pattern: number | number[]): void {
      // Not every browser has it.
      whenAllowed(() => navigator.vibrate?.(pattern))
   }

   private play(frequency: number): void {
      const context = (this.context ??= new AudioContext())
      // The phone may have paused it, for example during a call.
      void context.resume()

      const string = context.createOscillator()
      string.setPeriodicWave(
         context.createPeriodicWave(
            OVERTONES.map(() => 0),
            OVERTONES,
         ),
      )
      string.frequency.value = frequency

      // Struck, then fading out. A volume that jumps would click.
      const volume = context.createGain()
      const { gain } = volume
      const now = context.currentTime
      gain.setValueAtTime(0, now)
      gain.linearRampToValueAtTime(VOLUME, now + 0.005)
      gain.exponentialRampToValueAtTime(0.001, now + NOTE_LENGTH)

      string.connect(volume).connect(context.destination)
      string.start(now)
      string.stop(now + NOTE_LENGTH)
   }
}

/** Runs it now, or once the first finger lifts: until then browsers block sound and vibration. */
function whenAllowed(run: () => void): void {
   if (navigator.userActivation.hasBeenActive) {
      run()
   } else {
      addEventListener('pointerup', run, { once: true })
   }
}
