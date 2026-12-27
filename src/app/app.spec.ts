import { get, render } from '@test-helpers'
import { App } from './app'

describe('App', () => {
   it('should show the title', async () => {
      // Act
      const fixture = await render(App)

      // Assert
      expect(get(fixture, 'h1').textContent).toBe('Piano')
   })
})
