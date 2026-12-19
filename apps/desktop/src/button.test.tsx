import { renderToStaticMarkup } from 'react-dom/server'
import { expect, test } from 'vitest'
import { Button, IconButton } from './button'

test('buttons default to non-submitting actions and allow explicit submission', () => {
  const action = renderToStaticMarkup(<Button>Open</Button>)
  const submit = renderToStaticMarkup(<Button type="submit">Sign in</Button>)

  expect(action).toContain('type="button"')
  expect(action).not.toContain('disabled')
  expect(submit).toContain('type="submit"')
})

test('loading blocks activation and preserves the label', () => {
  const html = renderToStaticMarkup(<Button loading>Sign in</Button>)

  expect(html).toContain('disabled=""')
  expect(html).toContain('aria-busy="true"')
  expect(html).toContain('Sign in')
})

test('disabled buttons are not busy', () => {
  const html = renderToStaticMarkup(<Button disabled>Open</Button>)

  expect(html).toContain('disabled=""')
  expect(html).not.toContain('aria-busy')
})

test('icon buttons keep their accessible name while loading', () => {
  const html = renderToStaticMarkup(
    <IconButton aria-label="Create project" loading>
      <svg />
    </IconButton>,
  )

  expect(html).toMatch(/<button[^>]*aria-label="Create project"[^>]*disabled/)
  expect(html).toMatch(/<span[^>]*aria-hidden="true"[^>]*><svg/)
})
