import { TestBed } from '@angular/core/testing'
import { Streak } from '@shared/streak'
import { query, render } from '@test-helpers'
import { StreakCounter } from './streak-counter'

/** What the counter shows after streaks of these lengths, of which the last is still going. */
async function show(...lengths: readonly number[]): Promise<readonly string[]> {
   const streak = TestBed.inject(Streak)
   for (const [index, length] of lengths.entries()) {
      if (index > 0) {
         streak.end()
      }
      for (let note = 0; note < length; note++) {
         streak.extend()
      }
   }
   const fixture = await render(StreakCounter)
   const lines: HTMLElement[] = [...fixture.nativeElement.children]
   return lines.map((line) => line.textContent?.trim() ?? '')
}

describe('StreakCounter', () => {
   it.each([
      ['nothing before the first note', [0], []],
      ['the first streak', [3], ['3 in a row', 'Best 3']],
      ['only the best after a wrong key', [3, 0], ['Best 3']],
      ['a streak that is not longer than the best', [3, 3], ['3 in a row', 'Best 3']],
      ['a streak that beats the best', [3, 4], ['4 in a row', 'New best!']],
   ])('should show %s', async (_, lengths, lines) => {
      // Act
      const shown = await show(...lengths)

      // Assert
      expect(shown).toEqual(lines)
   })

   it('should make the count pop each time it grows', async () => {
      // Arrange
      const streak = TestBed.inject(Streak)
      streak.extend()
      const fixture = await render(StreakCounter)
      const count = query(fixture, '.count')

      // Act
      streak.extend()
      await fixture.whenStable()

      // Assert
      // Only a new element starts its animation from the beginning.
      expect(query(fixture, '.count')).not.toBe(count)
   })
})
