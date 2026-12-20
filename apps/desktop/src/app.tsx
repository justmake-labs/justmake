import { useLayoutEffect, useRef, useState } from 'react'
import { Button } from './button'
import { Editor } from './editor'
import { Home } from './home'
import { Icon } from './icon'
import type { Project } from './projects'
import { Settings } from './settings'

export function App() {
  const [settings, setSettings] = useState(false)
  const [project, setProject] = useState<Project | null>(null)
  const settingsButton = useRef<HTMLButtonElement>(null)
  const main = useRef<HTMLElement>(null)
  const wasInSettings = useRef(false)

  useLayoutEffect(() => {
    if (settings) main.current?.focus()
    else if (wasInSettings.current) settingsButton.current?.focus()
    wasInSettings.current = settings
  }, [settings])

  if (project) return <Editor name={project.name} onHome={() => setProject(null)} />

  return (
    <div className="grid h-dvh grid-rows-[auto_minmax(0,1fr)] bg-toolbar sm:grid-cols-[min(220px,30%)_minmax(0,1fr)] sm:grid-rows-1">
      <nav
        aria-label="Main"
        className="flex flex-wrap items-center gap-2 overflow-auto bg-panel p-3 sm:flex-col sm:flex-nowrap sm:items-stretch sm:p-4"
      >
        <span className="hidden truncate px-3 py-4 text-heading sm:block">JustMake</span>
        <Button
          aria-current={!settings ? 'page' : undefined}
          onClick={() => setSettings(false)}
          className="min-w-0 justify-start border-transparent bg-transparent enabled:hover:bg-field aria-[current=page]:bg-divider"
        >
          <Icon name="spark" className={settings ? '' : 'text-accent'} />
          <span className="truncate">Home</span>
        </Button>
        <Button
          ref={settingsButton}
          aria-current={settings ? 'page' : undefined}
          onClick={() => setSettings(true)}
          className="min-w-0 justify-start border-transparent bg-transparent enabled:hover:bg-field aria-[current=page]:bg-divider sm:mt-auto"
        >
          <Icon name="settings" className={settings ? 'text-accent' : ''} />
          <span className="truncate">Settings</span>
        </Button>
      </nav>
      <main
        ref={main}
        tabIndex={-1}
        aria-label={settings ? 'Settings' : 'Home'}
        className="min-w-0 overflow-auto p-5 outline-none sm:p-10 [overflow-wrap:anywhere]"
      >
        {settings ? <Settings onBack={() => setSettings(false)} /> : <Home onOpen={setProject} />}
      </main>
    </div>
  )
}
