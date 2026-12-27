export const NOTES = ['Do', 'Re', 'Mi', 'Fa', 'Sol', 'La', 'Si'] as const
export type Note = (typeof NOTES)[number]

/** What a key is to the player: its note, or just a black key, because the game does not teach their names. */
export type PianoKey = Note | 'black'

/** Any note but the previous one. */
export function randomNote(previous?: Note): Note {
   const others = NOTES.filter((note) => note !== previous)
   return others[Math.floor(Math.random() * others.length)]
}
