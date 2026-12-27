import { TestBed } from '@angular/core/testing'
import { Feedback } from './feedback'
import { Settings } from './settings'

/** Stands in for the browser's sound and vibration, and keeps what they were asked for. */
function mockPhone(hasBeenActive = true) {
   const played: number[] = []
   const vibrated: VibratePattern[] = []
   const param = {
      setValueAtTime: vi.fn(),
      linearRampToValueAtTime: vi.fn(),
      exponentialRampToValueAtTime: vi.fn(),
   }
   class FakeAudioContext {
      currentTime = 0
      destination = {}
      resume = vi.fn()
      createPeriodicWave = vi.fn()
      createGain = () => ({ gain: param, connect: vi.fn() })
      createOscillator = () => ({
         frequency: { value: 0 },
         setPeriodicWave: vi.fn(),
         connect: (target: unknown) => target,
         start(this: { frequency: { value: number } }) {
            played.push(Math.round(this.frequency.value))
         },
         stop: vi.fn(),
      })
   }
   vi.stubGlobal('AudioContext', FakeAudioContext)
   vi.stubGlobal('navigator', {
      userActivation: { hasBeenActive },
      vibrate: (pattern: VibratePattern) => vibrated.push(pattern),
   })
   return { played, vibrated }
}

describe('Feedback', () => {
   afterEach(() => vi.unstubAllGlobals())

   it('should play each key at its own pitch, an octave higher in the second octave', () => {
      // Arrange
      const { played } = mockPhone()
      const feedback = TestBed.inject(Feedback)

      // Act
      for (const doOrLa of [0, 9, 12, 21]) {
         feedback.playKey(doOrLa)
      }

      // Assert
      expect(played).toEqual([262, 440, 523, 880])
   })

   it('should play nothing while the sound is off', () => {
      // Arrange
      const { played } = mockPhone()
      TestBed.inject(Settings).sound.set(false)

      // Act
      TestBed.inject(Feedback).playKey(0)

      // Assert
      expect(played).toEqual([])
   })

   it('should wait for the first finger to lift, before which browsers block both', () => {
      // Arrange
      const { played, vibrated } = mockPhone(false)
      const feedback = TestBed.inject(Feedback)

      // Act
      feedback.playKey(9)
      feedback.vibrate(20)
      const whileTouching = [...played, ...vibrated]
      window.dispatchEvent(new PointerEvent('pointerup'))
      window.dispatchEvent(new PointerEvent('pointerup'))

      // Assert
      expect(whileTouching).toEqual([])
      expect(played).toEqual([440])
      expect(vibrated).toEqual([20])
   })

   it('should do without vibration in a browser that has none', () => {
      // Arrange
      vi.stubGlobal('navigator', { userActivation: { hasBeenActive: true } })
      const feedback = TestBed.inject(Feedback)

      // Act
      const vibrate = () => feedback.vibrate(20)

      // Assert
      expect(vibrate).not.toThrow()
   })
})
