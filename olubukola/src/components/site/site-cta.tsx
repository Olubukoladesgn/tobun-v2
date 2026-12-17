import { Reveal } from '../motion/reveal'
import { ContactButton } from '../contact/contact-button'
import { AccentText } from '../content/rich'
import { Container, PillAnchor } from './primitives'
import type { SiteSettings } from '@/content/types'

/** "Let's build something great together" block shared by every page */
export function SiteCTA({ settings }: { settings: SiteSettings }) {
  const { cta } = settings
  return (
    <section className="bg-ink py-20 md:py-28">
      <Container className="flex flex-col items-center gap-8 text-center text-white">
        <div className="flex flex-col items-center gap-5">
          <Reveal
            as="p"
            variant="scale"
            className="rounded-full bg-mint-deep px-5 py-2 text-sm font-medium text-mint"
          >
            {cta.badge}
          </Reveal>
          <div className="flex flex-col items-center gap-6">
            <div className="flex flex-col items-center gap-5">
              <Reveal
                as="h2"
                delay={100}
                className="max-w-[13em] font-platypi text-display tracking-[0.01em] italic"
              >
                <AccentText text={cta.title} colorOnly />
              </Reveal>
              <Reveal
                as="p"
                delay={200}
                className="max-w-2xl text-base leading-relaxed text-white/80 md:text-lg"
              >
                {cta.body}
              </Reveal>
            </div>
            <Reveal
              as="p"
              variant="fade"
              delay={280}
              className="text-xs text-white/60 md:text-sm"
            >
              {cta.note}
            </Reveal>
          </div>
        </div>
        <Reveal delay={340} className="flex flex-wrap justify-center gap-4">
          <ContactButton>{cta.primaryLabel}</ContactButton>
          <PillAnchor href={settings.linkedinUrl} variant="ghost">
            {cta.secondaryLabel}
          </PillAnchor>
        </Reveal>
      </Container>
    </section>
  )
}

export function SiteFooter({ text }: { text: string }) {
  return (
    <footer className="bg-night px-6 py-8 text-center text-xs text-white/70 md:text-sm">
      {text}
    </footer>
  )
}
