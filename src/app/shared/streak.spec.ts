import { TestBed } from '@angular/core/testing'
import { Streak } from './streak'

/** Finds this many notes in a row and returns the lengths at which the streak was celebrated. */
function find(streak: Streak, notes: number): readonly number[] {
   const celebrated: number[] = []
   for (let note = 0; note < notes; note++) {
      if (streak.extend()) {
         celebrated.push(streak.length())
      }
   }
   return celebrated
}

/** The game opened again: only what it saved is left. */
function reopen(): Streak {
   TestBed.resetTestingModule()
   return TestBed.inject(Streak)
}

describe('Streak', () => {
   it('should count the notes in a row and start over after it ends', () => {
      // Arrange
      const streak = TestBed.inject(Streak)

      // Act
      find(streak, 3)
      const beforeItEnds = streak.length()
      streak.end()
      const afterItEnds = streak.length()
      find(streak, 2)

      // Assert
      expect([beforeItEnds, afterItEnds, streak.length()]).toEqual([3, 0, 2])
   })

   it('should keep the best streak, also on the next visit', () => {
      // Arrange
      const streak = TestBed.inject(Streak)

      // Act
      find(streak, 3)
      streak.end()
      find(streak, 2)
      const nextVisit = reopen()

      // Assert
      expect(streak.best()).toBe(3)
      expect(nextVisit.best()).toBe(3)
      expect(nextVisit.length()).toBe(0)
   })

   it('should celebrate 10, 25 and 50 in a row', () => {
      // Act
      const celebrated = find(TestBed.inject(Streak), 60)

      // Assert
      expect(celebrated).toEqual([10, 25, 50])
   })

   it('should celebrate a new best once in each streak that beats the one before', () => {
      // Arrange
      const streak = TestBed.inject(Streak)
      find(streak, 3)
      streak.end()

      // Act
      const second = find(streak, 5)
      streak.end()
      const third = find(streak, 7)

      // Assert
      expect(second).toEqual([4])
      expect(third).toEqual([6])
   })

   it('should call a streak the new best only while it is longer than an earlier one', () => {
      // Arrange
      const streak = TestBed.inject(Streak)
      find(streak, 2)
      const withNothingToBeat = streak.isNewBest()
      streak.end()

      // Act
      find(streak, 2)
      const asLongAsTheBest = streak.isNewBest()
      find(streak, 1)
      const longer = streak.isNewBest()
      streak.end()

      // Assert
      expect(withNothingToBeat).toBe(false)
      expect(asLongAsTheBest).toBe(false)
      expect(longer).toBe(true)
      expect(streak.isNewBest()).toBe(false)
   })

   it('should start without a best when the saved one is not a number', () => {
      // Arrange
      localStorage.setItem('piano.best-streak', 'many')

      // Act
      const streak = TestBed.inject(Streak)

      // Assert
      expect(streak.best()).toBe(0)
   })
})
