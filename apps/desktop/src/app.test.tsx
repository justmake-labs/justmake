import { renderToStaticMarkup } from 'react-dom/server'
import { expect, test } from 'vitest'
import { App } from './app'
import { Settings } from './settings'

test('first launch identifies Home and offers local work without an account', () => {
  const html = renderToStaticMarkup(<App />)
  expect(html).toMatch(/aria-current="page"[^>]*>.*?Home<\/span>/)
  expect(html).toContain('aria-hidden="true"')
  expect(html).toContain('Settings')
  expect(html).toContain('No recent projects')
})

test('settings expose a way back and the selected subsection', () => {
  const html = renderToStaticMarkup(<Settings onBack={() => undefined} />)
  expect(html).toContain('Back')
  expect(html).toMatch(/aria-current="page"[^>]*>Application/)
  expect(html).toContain('Account')
})
