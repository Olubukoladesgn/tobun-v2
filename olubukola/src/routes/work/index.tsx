import { createFileRoute } from '@tanstack/react-router'
import { useSuspenseQuery } from '@tanstack/react-query'
import { SiteLayout } from '@/components/site/site-layout'
import { PageHero } from '@/components/site/page-hero'
import { PillLink } from '@/components/site/primitives'
import { ContactButton } from '@/components/contact/contact-button'
import { SelectedWorksSection } from '@/components/site/sections'
import { ROUTES } from '@/config/routes'
import { workQueryOptions } from '@/content/api'

export const Route = createFileRoute('/work/')({
  loader: ({ context }) =>
    context.queryClient.ensureQueryData(workQueryOptions),
  component: WorkPage,
})

function WorkPage() {
  const {
    data: { workPage, works, projects },
  } = useSuspenseQuery(workQueryOptions)

  return (
    <SiteLayout>
      <PageHero title={workPage.title} intro={workPage.intro}>
        <div className="mt-3 flex flex-wrap justify-center gap-3">
          <ContactButton>{workPage.primaryLabel}</ContactButton>
          <PillLink to={ROUTES.HOME} hash="about" variant="ghost">
            {workPage.secondaryLabel}
          </PillLink>
        </div>
      </PageHero>
      <SelectedWorksSection heading={works} projects={projects} />
    </SiteLayout>
  )
}
