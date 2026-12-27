import { render } from '@test-helpers'
import { Sparks } from './sparks'

describe('Sparks', () => {
   it('should fly in every direction from where the finger is', async () => {
      // Act
      const sparks: HTMLElement = (await render(Sparks, { x: 12, y: 34 })).nativeElement

      // Assert
      expect([sparks.style.left, sparks.style.top]).toEqual(['12px', '34px'])
      const directions = [...sparks.children].map((spark) => (spark as HTMLElement).style.rotate)
      expect(directions).toHaveLength(12)
      expect(directions.slice(0, 3)).toEqual(['0deg', '30deg', '60deg'])
   })
})
