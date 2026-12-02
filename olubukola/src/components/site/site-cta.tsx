import { Reveal } from '../motion/reveal'
import { ContactButton } from '../contact/contact-button'
import { Container, PillAnchor } from './primitives'
import { CONTACT } from '@/config/site'

/** "Let's build something great together" block shared by every page */
export function SiteCTA() {
  return (
    <section className="bg-ink py-20 md:py-28">
      <Container className="flex flex-col items-center gap-8 text-center text-white">
        <div className="flex flex-col items-center gap-5">
          <Reveal
            as="p"
            variant="scale"
            className="rounded-full bg-mint-deep px-5 py-2 text-sm font-medium text-mint"
          >
            Available for freelance project
          </Reveal>
          <div className="flex flex-col items-center gap-6">
            <div className="flex flex-col items-center gap-5">
              <Reveal
                as="h2"
                delay={100}
                className="max-w-[13em] font-platypi text-display tracking-[0.01em] italic"
              >
                Let’s build something great{' '}
                <span className="text-accent">together</span>
              </Reveal>
              <Reveal
                as="p"
                delay={200}
                className="max-w-2xl text-base leading-relaxed text-white/80 md:text-lg"
              >
                Do you have an idea, project, exhibition idea in mind? or you
                feel stuck? I’d love to hear. Reach out and receive a rough
                proposal for your team within 72 hours. No commitment needed-
                let’s talk first
              </Reveal>
            </div>
            <Reveal
              as="p"
              variant="fade"
              delay={280}
              className="text-xs text-white/60 md:text-sm"
            >
              Location is never a problem for us, any state, any country,
              anytime
            </Reveal>
          </div>
        </div>
        <Reveal delay={340} className="flex flex-wrap justify-center gap-4">
          <ContactButton>Start a project</ContactButton>
          <PillAnchor href={CONTACT.LINKEDIN} variant="ghost">
            LinkedIn
          </PillAnchor>
        </Reveal>
      </Container>
    </section>
  )
}

export function SiteFooter() {
  return (
    <footer className="bg-night px-6 py-8 text-center text-xs text-white/70 md:text-sm">
      Tobun olubukola portfolio © 2026 Design User Driven Optimization. All
      Rights Reserved.
    </footer>
  )
}
