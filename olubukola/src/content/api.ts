import { createServerFn } from '@tanstack/react-start'
import { queryOptions } from '@tanstack/react-query'
import { sanityFetch } from './client'
import { fallbackContent as fb } from './fallback'
import {
  artistryQuery,
  certificatesQuery,
  homeQuery,
  projectQuery,
  settingsQuery,
  workQuery,
} from './queries'
import { sanityEnabled } from './sanity-config'
import type {
  ArtistryPage,
  Certificate,
  CertificatesPage,
  HomePage,
  Project,
  ProjectSummary,
  SectionHeading,
  SiteSettings,
  Testimonial,
  WorkPage,
} from './types'

/* ---------- merging Sanity data over the fallback ---------- */

type Loose<T> =
  T extends Array<infer U>
    ? Array<Loose<U>> | null
    : T extends object
      ? { [K in keyof T]?: Loose<T[K]> | null } | null
      : T | null

const isPlainObject = (v: unknown): v is Record<string, unknown> =>
  typeof v === 'object' && v !== null && !Array.isArray(v)

/**
 * Sanity values win; anything missing (null/undefined) falls back to the
 * built-in content, so a half-filled document never breaks a page.
 * Arrays are taken whole from Sanity when present.
 */
export function withFallback<T>(
  fallback: T,
  data: Loose<NoInfer<T>> | undefined
): T {
  const value: unknown = data
  if (value === null || value === undefined) return fallback
  if (Array.isArray(data)) return data as T
  if (isPlainObject(fallback) && isPlainObject(data)) {
    const out: Record<string, unknown> = { ...data }
    for (const key of Object.keys(fallback)) {
      out[key] = withFallback(
        (fallback as Record<string, unknown>)[key],
        (data as Record<string, unknown>)[key] as never
      )
    }
    return out as T
  }
  return data as T
}

/** Use the Sanity list once it has at least one item */
const listOr = <T>(fallback: Array<T>, data: Array<T> | null | undefined) =>
  data && data.length > 0 ? data : fallback

/** Run a query; on any failure log it and use the fallback instead */
async function fromSanity<T>(
  query: string,
  params?: Record<string, string>
): Promise<T | null> {
  if (!sanityEnabled) return null
  try {
    return await sanityFetch<T>(query, params)
  } catch (err) {
    console.error('[content] Sanity unavailable, using built-in content.', err)
    return null
  }
}

/* ---------- projects ---------- */

interface RawSummary {
  name: string
  slug: string
  linkTo?: string | null
  card: ProjectSummary['card']
}

const toSummary = (p: RawSummary | Project): ProjectSummary => ({
  name: p.name,
  slug: p.slug,
  href: p.linkTo || `/work/${p.slug}`,
  card: withFallback(fb.projects[0].card, p.card),
})

function summaries(raw: Array<RawSummary> | null | undefined) {
  return listOr<RawSummary>(fb.projects, raw).map(toSummary)
}

/* ---------- server functions (one request per page) ---------- */

export const getSiteSettings = createServerFn({ method: 'GET' }).handler(
  async (): Promise<SiteSettings> => {
    const data = await fromSanity<Loose<SiteSettings>>(settingsQuery)
    return withFallback(fb.siteSettings, data)
  }
)

export interface HomeData {
  homePage: HomePage
  testimonials: Array<Testimonial>
  projects: Array<ProjectSummary>
}

export const getHomeData = createServerFn({ method: 'GET' }).handler(
  async (): Promise<HomeData> => {
    const data = await fromSanity<{
      homePage: Loose<HomePage>
      testimonials: Array<Testimonial> | null
      projects: Array<RawSummary> | null
    }>(homeQuery)
    return {
      homePage: withFallback(fb.homePage, data?.homePage),
      testimonials: listOr(fb.testimonials, data?.testimonials),
      projects: summaries(data?.projects),
    }
  }
)

export interface WorkData {
  workPage: WorkPage
  works: SectionHeading
  projects: Array<ProjectSummary>
}

export const getWorkData = createServerFn({ method: 'GET' }).handler(
  async (): Promise<WorkData> => {
    const data = await fromSanity<{
      workPage: Loose<WorkPage>
      works: Loose<SectionHeading>
      projects: Array<RawSummary> | null
    }>(workQuery)
    return {
      workPage: withFallback(fb.workPage, data?.workPage),
      works: withFallback(fb.homePage.works, data?.works),
      projects: summaries(data?.projects),
    }
  }
)

export interface CertificatesData {
  certificatesPage: CertificatesPage
  certificates: Array<Certificate>
}

export const getCertificatesData = createServerFn({ method: 'GET' }).handler(
  async (): Promise<CertificatesData> => {
    const data = await fromSanity<{
      certificatesPage: Loose<CertificatesPage>
      certificates: Array<Certificate> | null
    }>(certificatesQuery)
    return {
      certificatesPage: withFallback(
        fb.certificatesPage,
        data?.certificatesPage
      ),
      certificates: listOr(fb.certificates, data?.certificates),
    }
  }
)

export interface ArtistryData {
  artistryPage: ArtistryPage
  projects: Array<ProjectSummary>
}

export const getArtistryData = createServerFn({ method: 'GET' }).handler(
  async (): Promise<ArtistryData> => {
    const data = await fromSanity<{
      artistryPage: Loose<ArtistryPage>
      projects: Array<RawSummary> | null
    }>(artistryQuery)
    return {
      artistryPage: withFallback(fb.artistryPage, data?.artistryPage),
      projects: summaries(data?.projects),
    }
  }
)

/** A project as Sanity may return it: lists can be empty (null) */
type SanityProject = Omit<Project, 'tags' | 'body'> & {
  tags: Project['tags'] | null
  body: Project['body'] | null
}

export interface ProjectData {
  project: Project | null
  projects: Array<ProjectSummary>
}

export const getProjectData = createServerFn({ method: 'GET' })
  .inputValidator((slug: string) => slug)
  .handler(async ({ data: slug }): Promise<ProjectData> => {
    const data = await fromSanity<{
      project: SanityProject | null
      projects: Array<RawSummary> | null
    }>(projectQuery, { slug })

    // Once Sanity has any projects, it is the only source of case studies
    let project: SanityProject | null
    if (data?.projects?.length) project = data.project
    else project = fb.projects.find((p) => p.slug === slug) ?? null

    return {
      project: project && {
        ...project,
        tags: project.tags ?? [],
        body: project.body ?? [],
      },
      projects: summaries(data?.projects),
    }
  })

/* ---------- React Query options (shared by loaders and components) ---------- */

const staleTime = 5 * 60 * 1000

export const settingsQueryOptions = queryOptions({
  queryKey: ['content', 'settings'],
  queryFn: () => getSiteSettings(),
  staleTime,
})

export const homeQueryOptions = queryOptions({
  queryKey: ['content', 'home'],
  queryFn: () => getHomeData(),
  staleTime,
})

export const workQueryOptions = queryOptions({
  queryKey: ['content', 'work'],
  queryFn: () => getWorkData(),
  staleTime,
})

export const certificatesQueryOptions = queryOptions({
  queryKey: ['content', 'certificates'],
  queryFn: () => getCertificatesData(),
  staleTime,
})

export const artistryQueryOptions = queryOptions({
  queryKey: ['content', 'artistry'],
  queryFn: () => getArtistryData(),
  staleTime,
})

export const projectQueryOptions = (slug: string) =>
  queryOptions({
    queryKey: ['content', 'project', slug],
    queryFn: () => getProjectData({ data: slug }),
    staleTime,
  })
