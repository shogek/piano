/** A key by its names: one for a white key, two for a black one. */
export type PianoKey = readonly string[]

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
