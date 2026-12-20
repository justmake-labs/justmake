import { invoke } from '@tauri-apps/api/core'
import { useRef, useState } from 'react'
import { Button } from './button'
import { Icon } from './icon'
import { type Project, readProjects, remember } from './projects'
import { RecentProjects } from './recent-projects'

export function Home({ onOpen }: { onOpen: (project: Project) => void }) {
  const [projects] = useState(readProjects)
  const picker = useRef<HTMLButtonElement>(null)
  const [picking, setPicking] = useState(false)
  const [failed, setFailed] = useState(false)

  function open(project: Project) {
    try {
      localStorage.setItem('recentProjects', JSON.stringify(remember(projects, project)))
    } catch {
      // Project access does not require persistent history.
    }
    onOpen(project)
  }

  async function pickFolder() {
    setPicking(true)
    setFailed(false)
    try {
      const path = await invoke<string | null>('plugin:dialog|open', {
        options: {
          title: 'Open project folder',
          directory: true,
          canCreateDirectories: true,
        },
      })
      if (path) open({ path, name: path.split(/[\\/]/).filter(Boolean).pop() ?? path })
    } catch {
      setFailed(true)
    } finally {
      setPicking(false)
      requestAnimationFrame(() => picker.current?.focus())
    }
  }

  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="text-2xl font-semibold">Home</h1>
      <section className="my-7 rounded-xl border border-divider bg-panel p-5 sm:p-8">
        <h2 className="text-lg font-semibold">Work locally</h2>
        <p className="mt-1 mb-5 text-muted">
          Choose a folder for your project. No account required.
        </p>
        <Button
          className="h-auto min-h-9 bg-accent text-black enabled:hover:bg-accent/85 enabled:active:bg-accent/75"
          ref={picker}
          loading={picking}
          onClick={pickFolder}
        >
          <Icon name="folder" className="text-black" />
          Open project folder
        </Button>
        {failed && (
          <p role="alert" className="mt-3">
            Could not open the folder picker. Try again in the desktop app.
          </p>
        )}
      </section>
      <h2 className="text-heading">Recent projects</h2>
      <RecentProjects projects={projects} onOpen={open} />
    </div>
  )
}
