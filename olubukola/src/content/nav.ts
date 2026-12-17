import type { ProjectSummary } from './types'

/** Previous / next projects around the one at `href`, in the Studio's order */
export function neighbours(projects: Array<ProjectSummary>, href: string) {
  const i = projects.findIndex((p) => p.href === href)
  const at = (j: number) =>
    i >= 0 && j >= 0 && j < projects.length
      ? { label: projects[j].name, href: projects[j].href }
      : undefined
  return { prev: at(i - 1), next: at(i + 1) }
}
