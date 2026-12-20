import { Icon } from './icon'
import type { Project } from './projects'

export function RecentProjects({
  projects,
  onOpen,
}: {
  projects: Project[]
  onOpen: (project: Project) => void
}) {
  if (!projects.length) return <p className="py-6 text-muted">No recent projects</p>

  return (
    <ul className="divide-y divide-divider">
      {projects.map((project) => (
        <li key={project.path}>
          <button
            type="button"
            onClick={() => onOpen(project)}
            className="flex items-center gap-3 w-full rounded-lg px-3 py-4 text-left hover:bg-field [overflow-wrap:anywhere]"
          >
            <Icon name="folder" className="text-muted" />
            <span className="min-w-0">
              <span className="block font-semibold">{project.name}</span>
              <span className="text-caption text-muted">{project.path}</span>
            </span>
          </button>
        </li>
      ))}
    </ul>
  )
}
