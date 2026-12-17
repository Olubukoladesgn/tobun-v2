import { createFileRoute, notFound, redirect } from '@tanstack/react-router'
import { useSuspenseQuery } from '@tanstack/react-query'
import { SiteLayout } from '@/components/site/site-layout'
import { CaseBody, CaseFooterNav, CaseHero } from '@/components/site/case-study'
import { CaseBodyContent } from '@/components/content/case-body'
import { projectQueryOptions, settingsQueryOptions } from '@/content/api'
import { neighbours } from '@/content/nav'

/** Every case study, built from its Sanity "Case study" document */
export const Route = createFileRoute('/work/$slug')({
  loader: async ({ context, params }) => {
    const data = await context.queryClient.ensureQueryData(
      projectQueryOptions(params.slug)
    )
    if (!data.project) throw notFound()
    // Cards that point elsewhere (e.g. Artistry) have no case-study page
    if (data.project.linkTo) throw redirect({ to: data.project.linkTo })
    return { title: data.project.name }
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [{ title: `${loaderData.title} | Olubukola Tobun Portfolio` }]
      : [],
  }),
  component: ProjectPage,
})

function ProjectPage() {
  const { slug } = Route.useParams()
  const {
    data: { project, projects },
  } = useSuspenseQuery(projectQueryOptions(slug))
  const { data: settings } = useSuspenseQuery(settingsQueryOptions)

  if (!project) return null
  const { prev, next } = neighbours(projects, `/work/${project.slug}`)

  return (
    <SiteLayout>
      <CaseHero
        title={project.name}
        tagline={project.tagline}
        tags={project.tags}
      />
      <CaseBody>
        <CaseBodyContent items={project.body} />
        <CaseFooterNav prev={prev} next={next} navTitle={settings.navTitle} />
      </CaseBody>
    </SiteLayout>
  )
}
