import { KEYS, randomNote } from './notes'

/** Every pick from `count` keys, for both halves of the range that a black key's name is picked from. */
function allPicks(count: number, pick: () => string): string[] {
   const random = vi.spyOn(Math, 'random')
   onTestFinished(() => random.mockRestore())
   return Array.from({ length: count }, (_, index) => (index + 0.5) / count).flatMap((keyPick) =>
      [0.25, 0.75].map((namePick) => {
         random.mockReturnValueOnce(keyPick).mockReturnValueOnce(namePick)
         return pick()
      }),
   )
}

describe('randomNote', () => {
   it('should pick every key equally often at first, a black key by either name', () => {
      // Act
      const picks = allPicks(12, () => randomNote())

      // Assert
      expect(picks.join(' ')).toBe(
         'Do Do Do♯ Re♭ Re Re Re♯ Mi♭ Mi Mi Fa Fa Fa♯ Sol♭ Sol Sol Sol♯ La♭ La La La♯ Si♭ Si Si',
      )
   })

   it.each(KEYS.flat())('should pick any key but the one of %s after it', (previous) => {
      // Act
      const picks = allPicks(11, () => randomNote(previous))

      // Assert
      const others = KEYS.filter((names) => !names.includes(previous))
      expect(others).toHaveLength(11)
      expect(new Set(picks)).toEqual(new Set(others.flat()))
   })
})
