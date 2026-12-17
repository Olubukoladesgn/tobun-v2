import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Reveal, enterDelay, stagger } from '../motion/reveal'
import { ProjectLink } from '../content/project-link'
import { HeroGlow } from './site-layout'
import { Accent, Container } from './primitives'
import type { ReactNode } from 'react'

/** Dark hero at the top of each case study: title, tagline, bullet tags */
export function CaseHero({
  title,
  tagline,
  tags,
}: {
  title: string
  tagline: string
  tags: Array<string>
}) {
  return (
    <section className="relative overflow-hidden bg-ink">
      {/* Thin accent bar that fills as you read (where supported) */}
      <div
        aria-hidden
        className="reading-progress fixed inset-x-0 top-0 z-50 h-[3px] bg-accent"
      />
      <HeroGlow />
      <Container className="relative flex flex-col items-center py-20 text-center md:py-28">
        <h1
          style={enterDelay(0)}
          className="enter-rise text-display-xl font-medium"
        >
          {title}
        </h1>
        <p
          style={enterDelay(120)}
          className="enter-rise mt-4 text-base font-medium text-white/85 md:text-lg"
        >
          {tagline}
        </p>
        <ul
          style={enterDelay(240)}
          className="enter-rise mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm text-white/70"
        >
          {tags.map((tag, i) => (
            <li key={tag} className="flex items-center gap-4">
              {i > 0 && (
                <span className="size-1.5 rounded-full bg-white" aria-hidden />
              )}
              {tag}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}

/** White body that holds case-study content */
export function CaseBody({ children }: { children: ReactNode }) {
  return (
    <div className="bg-white text-black">
      <Container className="py-12 md:py-16">{children}</Container>
    </div>
  )
}

/** Two-line display heading: "Project" / *Overview* */
export function CaseHeading({
  title,
  accent,
  className = '',
}: {
  title: string
  accent: string
  className?: string
}) {
  return (
    <Reveal as="h2" className={`text-display font-medium ${className}`}>
      {title && (
        <>
          {title}
          <br />
        </>
      )}
      <Reveal as="span" variant="right" delay={150} className="inline-block">
        <Accent>{accent}</Accent>
      </Reveal>
    </Reveal>
  )
}

/** Body copy block for case studies */
export function Prose({
  children,
  className = '',
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <div
      className={`flex max-w-3xl flex-col gap-5 text-base leading-relaxed text-neutral-800 md:text-lg ${className}`}
    >
      {children}
    </div>
  )
}

export function Bullets({
  items,
  loose = false,
}: {
  items: ReadonlyArray<string>
  loose?: boolean
}) {
  return (
    <ul
      className={`flex list-disc flex-col pl-6 marker:text-sm ${loose ? 'gap-3' : 'gap-1'}`}
    >
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  )
}

/** Dark numbered cards, 3 per row */
export function ProcessCards({
  steps,
}: {
  steps: ReadonlyArray<{ title: string; description: string }>
}) {
  return (
    <ol className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {steps.map((step, i) => (
        <Reveal
          as="li"
          key={step.title}
          delay={stagger(i % 3, 110)}
          className="flex flex-col items-center rounded-2xl bg-night px-6 py-7 text-center text-white"
        >
          <span className="text-sm font-semibold text-accent-soft">
            {String(i + 1).padStart(2, '0')}
          </span>
          <h3 className="mt-2 text-lg font-semibold md:text-xl">
            {step.title}
          </h3>
          <p className="mt-3 max-w-[340px] text-sm leading-relaxed text-white/75">
            {step.description}
          </p>
        </Reveal>
      ))}
    </ol>
  )
}

interface NavTarget {
  label: string
  href: string
}

/** Thin bar at the end of a case study with previous / next links */
export function CaseFooterNav({
  prev,
  next,
  navTitle,
}: {
  prev?: NavTarget
  next?: NavTarget
  navTitle: string
}) {
  return (
    <nav
      aria-label="Case studies"
      className="mt-10 flex flex-wrap items-center gap-x-16 gap-y-3 border-t border-[#c4c4c4] pt-4 pb-2 text-sm"
    >
      <span className="flex items-center gap-2 text-[#555]">
        <span
          aria-hidden
          className="font-logo text-xl tracking-[-4px] text-[#555]"
        >
          TOR
        </span>
        {navTitle}
      </span>
      {prev && (
        <ProjectLink
          href={prev.href}
          className="inline-flex items-center gap-1 font-medium hover:text-accent"
        >
          Previous: {prev.label} <ArrowLeft size={16} aria-hidden />
        </ProjectLink>
      )}
      {next && (
        <ProjectLink
          href={next.href}
          className="ml-auto inline-flex items-center gap-1 font-medium hover:text-accent"
        >
          Next: {next.label} <ArrowRight size={16} aria-hidden />
        </ProjectLink>
      )}
    </nav>
  )
}

/** Closing "Thank you" note */
export function ThankYou({ children }: { children?: ReactNode }) {
  return (
    <div className="mt-16 flex flex-col gap-3">
      <p className="text-xl font-semibold">Thank you</p>
      {children && <div className="text-base">{children}</div>}
    </div>
  )
}
