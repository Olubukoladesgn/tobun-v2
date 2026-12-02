import { createFileRoute } from '@tanstack/react-router'
import { SiteLayout } from '@/components/site/site-layout'
import { PageHero } from '@/components/site/page-hero'
import { PillLink } from '@/components/site/primitives'
import { ContactButton } from '@/components/contact/contact-button'
import { SelectedWorksSection } from '@/components/site/sections'
import { ROUTES } from '@/config/routes'

export const Route = createFileRoute('/work/')({
  component: WorkPage,
})

function WorkPage() {
  return (
    <SiteLayout>
      <PageHero
        title="Ready to create something Unique?"
        intro="Explore my area of expertise, in UI/UX, Website, Mobile App, Revamp, Branding, or Art creativity. I am also happy to help"
      >
        <div className="mt-3 flex flex-wrap justify-center gap-3">
          <ContactButton>Work with me</ContactButton>
          <PillLink to={ROUTES.HOME} hash="about" variant="ghost">
            Get to know me
          </PillLink>
        </div>
      </PageHero>
      <SelectedWorksSection />
    </SiteLayout>
  )
}
