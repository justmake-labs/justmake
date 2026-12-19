import { renderToStaticMarkup } from 'react-dom/server'
import { expect, test } from 'vitest'
import { remember } from './projects'
import { RecentProjects } from './recent-projects'

test('reopening a project moves its exact path to the top', () => {
  const a = { name: 'Site', path: '/work/Site' }
  const b = { name: 'Site', path: '/personal/Site' }
  expect(remember([a, b], b)).toEqual([b, a])
})

test('the list exposes full paths and handles empty history', () => {
  const path = `/home/${'a'.repeat(240)}/Site`
  const render = (paths: string[]) =>
    renderToStaticMarkup(
      <RecentProjects
        projects={paths.map((path) => ({ name: 'Site', path }))}
        onOpen={() => undefined}
      />,
    )
  expect(render([])).toContain('No recent projects')
  expect(render([path, '/work/Site'])).toContain(path)
  expect(render([path, '/work/Site'])).toContain('/work/Site')
})
