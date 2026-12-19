import { useState } from 'react'
import { Editor } from './editor'
import { Home } from './home'
import type { Project } from './projects'

export function App() {
  const [project, setProject] = useState<Project | null>(null)
  if (project) return <Editor name={project.name} onHome={() => setProject(null)} />

  return (
    <main className="h-dvh overflow-auto bg-toolbar p-5 sm:p-10">
      <Home onOpen={setProject} />
    </main>
  )
}
