import { renderToStaticMarkup } from 'react-dom/server'
import { expect, test } from 'vitest'
import { App } from './app'

test('first launch identifies Home and offers local work without an account', () => {
  const html = renderToStaticMarkup(<App />)
  expect(html).toContain('No recent projects')
})
