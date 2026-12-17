import { Link } from '@tanstack/react-router'
import type { ReactNode } from 'react'
import type { AppPath } from '../site/primitives'

/** Link to a project: its /work/<slug> case study or the page it points to */
export function ProjectLink({
  href,
  className,
  children,
}: {
  href: string
  className?: string
  children: ReactNode
}) {
  const slug = /^\/work\/([^/]+)$/.exec(href)?.[1]
  if (slug) {
    return (
      <Link to="/work/$slug" params={{ slug }} className={className}>
        {children}
      </Link>
    )
  }
  return (
    <Link to={href as AppPath} className={className}>
      {children}
    </Link>
  )
}
