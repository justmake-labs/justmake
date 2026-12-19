import { renderToStaticMarkup } from 'react-dom/server'
import { expect, test } from 'vitest'
import { Editor } from './editor'

test('renders the current section and three named editor landmarks', () => {
  const html = renderToStaticMarkup(<Editor name="Editor" onHome={() => undefined} />)

  expect(html).toMatch(/<header[^>]*>.*<h1[^>]*>Editor<\/h1>.*<\/header>/)
  expect(html).toMatch(/<nav[^>]*aria-label="Navigator"/)
  expect(html).toMatch(/<main[^>]*aria-label="Canvas"/)
  expect(html).toMatch(/<aside[^>]*aria-label="Inspector"/)
})
