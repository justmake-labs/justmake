import { renderToStaticMarkup } from 'react-dom/server'
import { expect, test } from 'vitest'
import { App } from './app'

test('renders the app heading without a native runtime', () => {
  expect(renderToStaticMarkup(<App />)).toMatch(/<h1[^>]*>JustMake<\/h1>/)
})
