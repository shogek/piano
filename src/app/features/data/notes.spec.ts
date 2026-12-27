import { NOTES, randomNote } from './notes'

/** Every note that can be picked: `count` picks, spread evenly over the range of `Math.random()`. */
function allPicks(count: number, pick: () => string): string[] {
   const random = vi.spyOn(Math, 'random')
   onTestFinished(() => random.mockRestore())
   return Array.from({ length: count }, (_, index) => {
      random.mockReturnValue((index + 0.5) / count)
      return pick()
   })
}

describe('randomNote', () => {
   it('should pick any note at first', () => {
      // Act
      const picks = allPicks(7, () => randomNote())

      // Assert
      expect(picks).toEqual(['Do', 'Re', 'Mi', 'Fa', 'Sol', 'La', 'Si'])
   })

   it.each(NOTES)('should pick any note but %s after it', (previous) => {
      // Act
      const picks = allPicks(6, () => randomNote(previous))

      // Assert
      expect(picks).toEqual(NOTES.filter((note) => note !== previous))
   })
})
