import { enterDelay } from '../motion/reveal'
import { HeroGlow } from './site-layout'
import { Container } from './primitives'
import type { ReactNode } from 'react'

/** Centered hero used at the top of inner pages (Work, Certificates, case studies) */
export function PageHero({
  title,
  intro,
  children,
}: {
  title: ReactNode
  intro?: ReactNode
  children?: ReactNode
}) {
  return (
    <section className="relative overflow-hidden bg-ink">
      <HeroGlow />
      <Container className="relative flex flex-col items-center gap-5 py-20 text-center md:py-32">
        <h1
          style={enterDelay(0)}
          className="enter-rise max-w-[16em] text-display-xl font-medium"
        >
          {title}
        </h1>
        {intro && (
          <p
            style={enterDelay(120)}
            className="enter-rise max-w-2xl text-base leading-relaxed text-white/75 md:text-lg"
          >
            {intro}
          </p>
        )}
        {children && (
          <div style={enterDelay(240)} className="enter-rise">
            {children}
          </div>
        )}
      </Container>
    </section>
  )
}
