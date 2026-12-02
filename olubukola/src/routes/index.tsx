import { createFileRoute } from '@tanstack/react-router'
import { HeroGlow, SiteLayout } from '@/components/site/site-layout'
import { Accent, Container, PillLink } from '@/components/site/primitives'
import { SkillsTicker } from '@/components/site/skills-ticker'
import {
  AboutSection,
  FlowsSection,
  PracticeSection,
  SelectedWorksSection,
  Stars,
  TestimonialsSection,
} from '@/components/site/sections'
import { ROUTES } from '@/config/routes'
import { enterDelay } from '@/components/motion/reveal'

export const Route = createFileRoute('/')({
  component: HomePage,
})

function HomePage() {
  return (
    <SiteLayout>
      <Hero />
      <SkillsTicker />
      <SelectedWorksSection id="work" />
      <PracticeSection />
      <AboutSection />
      <FlowsSection />
      <TestimonialsSection />
    </SiteLayout>
  )
}

const statCard =
  'w-[208px] rounded-xl border-[0.5px] bg-[linear-gradient(-51deg,#111118_46%,#1e1b2e_97%)] px-4 py-3.5 shadow-xl shadow-black/30'

function SatisfactionCard({ className = '' }: { className?: string }) {
  return (
    <div className={`${statCard} border-[#69698b] ${className}`}>
      <p className="text-xs text-accent-soft">Satisfaction</p>
      <div className="mt-1 flex items-center gap-1">
        <span className="text-base font-bold">4.3</span>
        <Stars count={4} size={15} />
      </div>
      <p className="mt-3 text-xs font-medium text-[#777586]">
        Average client rating
      </p>
    </div>
  )
}

function ResearchCard({ className = '' }: { className?: string }) {
  return (
    <div className={`${statCard} border-[#30303f] ${className}`}>
      <p className="text-xs text-accent-soft">User Research Finding</p>
      <p className="mt-1 text-base font-bold">Drop-off reduced by</p>
      <p className="mt-2 text-sm font-bold text-accent-soft">38%</p>
      <p className="mt-2 text-xs text-[#6b6a7a]">after checkout redesign</p>
    </div>
  )
}

/** Portrait panel: 603×608 in the design; children are placed in % of that box */
function Portrait() {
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
        <img
          src="/images/home/hero-portrait.png"
          alt="Olubukola Tobun"
          style={enterDelay(200)}
          className="enter-zoom absolute top-[5.1%] left-[9.8%] h-[86.2%] w-[83.4%] object-cover"
        />
        <p
          style={enterDelay(900)}
          className="enter-rise absolute bottom-[1.6%] left-[12.6%] flex gap-6 text-xs font-medium sm:gap-10 sm:text-sm"
        >
          <span>Artistry meets strategy</span>
          <span>PORTFOLIO</span>
        </p>
        {/* Floating stat cards (desktop) */}
        <div
          style={enterDelay(800)}
          className="enter-rise absolute top-[6.7%] left-[71.5%] hidden xl:block"
        >
          <ResearchCard className="float-slow" />
        </div>
        <div
          style={enterDelay(1000)}
          className="enter-rise absolute top-[84%] -left-[30%] hidden xl:block"
        >
          <SatisfactionCard className="float-slow [--float-delay:-3s]" />
        </div>
      </div>
      {/* Stat cards (smaller screens) */}
      <div className="mt-6 flex flex-wrap gap-4 xl:hidden">
        <ResearchCard />
        <SatisfactionCard />
      </div>
    </div>
  )
}

function Hero() {
  return (
    <section className="relative overflow-hidden bg-ink">
      <HeroGlow />
      <Container className="relative grid grid-cols-1 items-center gap-12 pt-10 pb-16 md:pt-16 md:pb-20 lg:grid-cols-[1fr_400px] xl:grid-cols-[1fr_460px] xl:gap-16">
        <div className="flex flex-col">
          <p
            style={enterDelay(0)}
            className="enter-rise text-sm font-medium text-white/70"
          >
            Abuja, Nigeria.
          </p>
          <h1
            style={enterDelay(100)}
            className="enter-rise mt-4 max-w-[12.5em] text-display-xl font-medium"
          >
            Allow me to handle all your <Accent>design</Accent> problems
          </h1>
          <p
            style={enterDelay(220)}
            className="enter-rise mt-6 max-w-xl text-base leading-relaxed text-white/80 md:text-lg"
          >
            I’m Olubukola. A certified UI/UX Designer, Visual Artist and
            Creative Entrepreneur. I bring ideas to life through thoughtful
            digital experiences, distinctive visual identities and art-led
            creative work. Explore my magic abilities.
          </p>
          <div
            style={enterDelay(340)}
            className="enter-rise mt-8 flex flex-wrap gap-3"
          >
            <PillLink to={ROUTES.WORK} arrow>
              Explore my work
            </PillLink>
            <PillLink to={ROUTES.HOME} hash="about" variant="ghost">
              Get to know me
            </PillLink>
          </div>
          <p
            style={enterDelay(460)}
            className="enter-rise mt-8 flex items-center gap-2.5 text-sm font-medium text-white/80"
          >
            <span
              aria-hidden
              className="size-2.5 rounded-full motion-safe:animate-pulse bg-[#4e911e] shadow-[0_0_6px_2px_rgba(78,145,30,0.6)]"
            />
            Open to collaborations and creative opportunities
          </p>
        </div>
        <Portrait />
      </Container>
    </section>
  )
}
