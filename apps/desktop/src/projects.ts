export type Project = { name: string; path: string }

export function remember(projects: Project[], project: Project) {
  return [project, ...projects.filter((item) => item.path !== project.path)]
}

export function readProjects(): Project[] {
  try {
    const data: unknown = JSON.parse(localStorage.getItem('recentProjects') ?? '[]')
    if (!Array.isArray(data)) return []
    return data.filter((item) => typeof item?.name === 'string' && typeof item.path === 'string')
  } catch {
    return []
  }
}
