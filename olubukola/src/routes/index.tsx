import { createFileRoute } from '@tanstack/react-router'
import { useSuspenseQuery } from '@tanstack/react-query'
import type { HomePage as HomePageData } from '@/content/types'
import { HeroGlow, SiteLayout } from '@/components/site/site-layout'
import { Container, PillLink } from '@/components/site/primitives'
import { SkillsTicker } from '@/components/site/skills-ticker'
import {
  AboutSection,
  FlowsSection,
  PracticeSection,
  SelectedWorksSection,
  Stars,
  TestimonialsSection,
} from '@/components/site/sections'
import { AccentText, SmartImage } from '@/components/content/rich'
import { ROUTES } from '@/config/routes'
import { enterDelay } from '@/components/motion/reveal'
import { homeQueryOptions } from '@/content/api'

export const Route = createFileRoute('/')({
  loader: ({ context }) =>
    context.queryClient.ensureQueryData(homeQueryOptions),
  component: HomePage,
})

function HomePage() {
  const {
    data: { homePage, projects, testimonials },
  } = useSuspenseQuery(homeQueryOptions)

  return (
    <SiteLayout>
      <Hero hero={homePage.hero} />
      <SkillsTicker skills={homePage.skills} />
      <SelectedWorksSection
        id="work"
        heading={homePage.works}
        projects={projects}
      />
      <PracticeSection practice={homePage.practice} />
      <AboutSection about={homePage.about} />
      <FlowsSection flows={homePage.flows} />
      <TestimonialsSection
        heading={homePage.testimonialsHeading}
        testimonials={testimonials}
      />
    </SiteLayout>
  )
}

type Hero = HomePageData['hero']

const statCard =
  'w-[208px] rounded-xl border-[0.5px] bg-[linear-gradient(-51deg,#111118_46%,#1e1b2e_97%)] px-4 py-3.5 shadow-xl shadow-black/30'

function SatisfactionCard({
  card,
  className = '',
}: {
  card: Hero['ratingCard']
  className?: string
}) {
  return (
    <div className={`${statCard} border-[#69698b] ${className}`}>
      <p className="text-xs text-accent-soft">{card.label}</p>
      <div className="mt-1 flex items-center gap-1">
        <span className="text-base font-bold">{card.rating}</span>
        <Stars count={card.rating} size={15} />
      </div>
      <p className="mt-3 text-xs font-medium text-[#777586]">{card.note}</p>
    </div>
  )
}

function ResearchCard({
  card,
  className = '',
}: {
  card: Hero['researchCard']
  className?: string
}) {
  return (
    <div className={`${statCard} border-[#30303f] ${className}`}>
      <p className="text-xs text-accent-soft">{card.label}</p>
      <p className="mt-1 text-base font-bold">{card.title}</p>
      <p className="mt-2 text-sm font-bold text-accent-soft">{card.value}</p>
      <p className="mt-2 text-xs text-[#6b6a7a]">{card.note}</p>
    </div>
  )
}

/** Portrait panel: 603×608 in the design; children are placed in % of that box */
function Portrait({ hero }: { hero: Hero }) {
  return (
    <div className="relative mx-auto w-full max-w-[460px]">
      <div className="relative aspect-[603/608] bg-[rgba(52,40,74,0.24)]">
        {/* Corner brackets */}
        <span
          aria-hidden
          style={enterDelay(500)}
          className="enter-draw absolute top-[6.7%] left-[8.6%] h-[45%] w-[45%] border-t-2 border-l-2 border-white"
        />
        <span
          aria-hidden
          style={enterDelay(650)}
          className="enter-draw-rev absolute top-[47.4%] left-[46.3%] h-[45%] w-[45%] border-r-2 border-b-2 border-white"
        />
        <SmartImage
          img={hero.portrait}
          sizes="(min-width: 1024px) 400px, 80vw"
          fetchPriority="high"
          style={enterDelay(200)}
          className="enter-zoom absolute top-[5.1%] left-[9.8%] h-[86.2%] w-[83.4%] object-cover"
        />
        <p
          style={enterDelay(900)}
          className="enter-rise absolute bottom-[1.6%] left-[12.6%] flex gap-6 text-xs font-medium sm:gap-10 sm:text-sm"
        >
          <span>{hero.captionLeft}</span>
          <span>{hero.captionRight}</span>
        </p>
        {/* Floating stat cards (desktop) */}
        <div
          style={enterDelay(800)}
          className="enter-rise absolute top-[6.7%] left-[71.5%] hidden xl:block"
        >
          <ResearchCard card={hero.researchCard} className="float-slow" />
        </div>
        <div
          style={enterDelay(1000)}
          className="enter-rise absolute top-[84%] -left-[30%] hidden xl:block"
        >
          <SatisfactionCard
            card={hero.ratingCard}
            className="float-slow [--float-delay:-3s]"
          />
        </div>
      </div>
      {/* Stat cards (smaller screens) */}
      <div className="mt-6 flex flex-wrap gap-4 xl:hidden">
        <ResearchCard card={hero.researchCard} />
        <SatisfactionCard card={hero.ratingCard} />
      </div>
    </div>
  )
}

function Hero({ hero }: { hero: Hero }) {
  return (
    <section className="relative overflow-hidden bg-ink">
      <HeroGlow />
      <Container className="relative grid grid-cols-1 items-center gap-12 pt-10 pb-16 md:pt-16 md:pb-20 lg:grid-cols-[1fr_400px] xl:grid-cols-[1fr_460px] xl:gap-16">
        <div className="flex flex-col">
          <p
            style={enterDelay(0)}
            className="enter-rise text-sm font-medium text-white/70"
          >
            {hero.location}
          </p>
          <h1
            style={enterDelay(100)}
            className="enter-rise mt-4 max-w-[12.5em] text-display-xl font-medium"
          >
            <AccentText text={hero.title} />
          </h1>
          <p
            style={enterDelay(220)}
            className="enter-rise mt-6 max-w-xl text-base leading-relaxed text-white/80 md:text-lg"
          >
            {hero.intro}
          </p>
          <div
            style={enterDelay(340)}
            className="enter-rise mt-8 flex flex-wrap gap-3"
          >
            <PillLink to={ROUTES.WORK} arrow>
              {hero.primaryLabel}
            </PillLink>
            <PillLink to={ROUTES.HOME} hash="about" variant="ghost">
              {hero.secondaryLabel}
            </PillLink>
          </div>
          <p
            style={enterDelay(460)}
            className="enter-rise mt-8 flex items-center gap-2.5 text-sm font-medium text-white/80"
          >
            <span
              aria-hidden
              className="size-2.5 rounded-full bg-[#4e911e] shadow-[0_0_6px_2px_rgba(78,145,30,0.6)] motion-safe:animate-pulse"
            />
            {hero.status}
          </p>
        </div>
        <Portrait hero={hero} />
      </Container>
    </section>
  )
}
