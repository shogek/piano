/** A key by its names: one for a white key, two for a black one. */
export type PianoKey = readonly string[]

/** A finger, or the mouse, on a piano key. */
export interface KeyTouch {
   readonly key: PianoKey
   /** Which of the drawn keys it is, counted from the left: each name is there once per octave. */
   readonly index: number
   /** Where on the screen it is, in pixels. */
   readonly x: number
   readonly y: number
}

/** A touch, and whether its key was the one to find. */
export interface CheckedTouch extends KeyTouch {
   readonly isRight: boolean
}

/** The keys of one octave, from left to right. */
export const KEYS: readonly PianoKey[] = [
   ['Do'],
   ['Do♯', 'Re♭'],
   ['Re'],
   ['Re♯', 'Mi♭'],
   ['Mi'],
   ['Fa'],
   ['Fa♯', 'Sol♭'],
   ['Sol'],
   ['Sol♯', 'La♭'],
   ['La'],
   ['La♯', 'Si♭'],
   ['Si'],
]

/** A name of any key but the one that has the previous name. */
export function randomNote(previous = ''): string {
   return pickRandom(pickRandom(KEYS.filter((key) => !key.includes(previous))))
}

function pickRandom<T>(items: readonly T[]): T {
   return items[Math.floor(Math.random() * items.length)]
}
