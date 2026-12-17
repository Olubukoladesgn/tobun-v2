import {
  ArrowUpRight,
  Instagram,
  Linkedin,
  Mail,
  MessageSquareQuote,
  Star,
} from 'lucide-react'
import { AccentText, SmartImage } from '../content/rich'
import { ProjectLink } from '../content/project-link'
import { Container, SectionHeading } from './primitives'
import type {
  HomePage,
  ProjectSummary,
  SectionHeading as SectionHeadingData,
  Testimonial,
  TestimonialSource,
} from '@/content/types'
import { Reveal, stagger } from '@/components/motion/reveal'
import { ContactButton } from '@/components/contact/contact-button'

const cardShell =
  'rounded-[28px] border border-panel-border bg-panel-deep p-5 sm:p-7 lg:p-8'

/** Section heading from CMS data (title supports *accent*) */
function Heading({
  data,
  className,
}: {
  data: SectionHeadingData
  className?: string
}) {
  return (
    <SectionHeading
      eyebrow={data.eyebrow}
      title={<AccentText text={data.title} />}
      intro={data.intro}
      className={className}
    />
  )
}

/* ---------- Selected Works ---------- */

function WorkCard({ project }: { project: ProjectSummary }) {
  const { card } = project
  return (
    <ProjectLink
      href={project.href}
      className={`group hover-lift flex h-full flex-col ${cardShell} hover:border-accent`}
    >
      <div
        className="relative aspect-[651/304] overflow-hidden rounded-2xl"
        style={{ backgroundColor: card.frameColor }}
      >
        <SmartImage
          img={card.image}
          sizes="(min-width: 768px) 520px, 90vw"
          loading="lazy"
          className="absolute top-[15.8%] left-[7.7%] h-[70.7%] w-[84.6%] object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex flex-col pt-5">
        <p className="text-xs font-semibold tracking-wider text-accent md:text-sm">
          {card.category}
        </p>
        <h3 className="mt-3 text-xl font-medium text-white md:text-2xl">
          {card.title}
        </h3>
        <p className="mt-3 text-base leading-relaxed text-[#d4d4d8]">
          {card.description}
        </p>
        <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-accent-tint">
          Explore project case study
          <ArrowUpRight
            size={18}
            aria-hidden
            className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </span>
      </div>
    </ProjectLink>
  )
}

export function SelectedWorksSection({
  id,
  heading,
  projects,
}: {
  id?: string
  heading: SectionHeadingData
  projects: Array<ProjectSummary>
}) {
  return (
    <section id={id} className="scroll-mt-24 bg-ink py-16 md:py-24">
      <Container>
        <Heading data={heading} />
        <div className="mt-10 grid grid-cols-1 gap-6 md:mt-14 md:grid-cols-2">
          {projects.map((project, i) => (
            <Reveal key={project.slug} delay={stagger(i % 2, 120)}>
              <WorkCard project={project} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}

/* ---------- Creative Practice & expertise ---------- */

export function PracticeSection({
  practice,
}: {
  practice: HomePage['practice']
}) {
  return (
    <section className="bg-night py-16 md:py-24">
      <Container>
        <Heading data={practice.heading} />
        <div className="mt-10 grid grid-cols-1 gap-5 md:mt-14 md:grid-cols-3">
          {practice.items.map((p, i) => (
            <Reveal key={p._key ?? p.title} delay={stagger(i, 110)}>
              <article className="hover-lift flex h-full flex-col rounded-3xl bg-panel p-7">
                <p className="text-xs font-semibold tracking-wider text-accent md:text-sm">
                  {p.label}
                </p>
                <h3 className="mt-5 text-xl font-medium md:text-2xl">
                  {p.title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-white/80">
                  {p.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}

/* ---------- Curious by nature (About + Socials) ---------- */

function SocialLink({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent-tint underline underline-offset-4 md:text-base"
    >
      {label}
      <ArrowUpRight size={18} aria-hidden />
    </a>
  )
}

export function AboutSection({ about }: { about: HomePage['about'] }) {
  const { card } = about
  return (
    <section id="about" className="scroll-mt-24 bg-ink py-16 md:py-24">
      <Container>
        <Heading data={about.heading} />
        <div className="mt-10 grid grid-cols-1 items-start gap-10 md:mt-14 lg:grid-cols-2 lg:gap-14">
          <Reveal variant="left">
            <article id="socials" className={`scroll-mt-24 ${cardShell}`}>
              <div className="relative aspect-[651/304] overflow-hidden rounded-2xl bg-panel">
                <SmartImage
                  img={card.image}
                  sizes="(min-width: 1024px) 560px, 90vw"
                  loading="lazy"
                  className="absolute inset-0 size-full object-cover"
                />
              </div>
              <p className="mt-6 text-xs font-semibold tracking-wider text-accent md:text-sm">
                {card.label}
              </p>
              <h3 className="mt-3 text-xl font-medium md:text-2xl">
                {card.title}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-white/80">
                {card.body}
              </p>
              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
                {card.links.map((link) => (
                  <SocialLink
                    key={link._key ?? link.url}
                    href={link.url}
                    label={link.label}
                  />
                ))}
              </div>
            </article>
          </Reveal>

          <Reveal
            variant="right"
            delay={120}
            className="flex flex-col gap-4 text-base leading-relaxed text-white/85 md:text-lg lg:pt-10"
          >
            {about.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
            <div className="mt-4">
              <ContactButton>{about.buttonLabel}</ContactButton>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}

/* ---------- Flows ---------- */

export function FlowsSection({ flows }: { flows: HomePage['flows'] }) {
  return (
    <section className="bg-flow py-16 md:py-24">
      <Container>
        <Reveal
          variant="scale"
          className="rounded-[28px] bg-black px-6 py-10 md:p-12"
        >
          <div className="flex flex-col gap-4 font-medium">
            <p className="text-sm tracking-wide text-white/70">
              {flows.eyebrow}
            </p>
            <h2 className="text-display">
              <AccentText text={flows.title} />
            </h2>
          </div>
          <ol className="mt-10 grid grid-cols-1 gap-10 sm:grid-cols-2 md:mt-12 lg:grid-cols-4 lg:gap-8">
            {flows.steps.map((step, i) => (
              <Reveal
                as="li"
                key={step._key ?? step.title}
                delay={250 + stagger(i, 120)}
                className="flex flex-col gap-4 md:gap-6"
              >
                <span className="text-3xl font-semibold text-accent md:text-4xl">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div className="flex flex-col gap-3 font-medium">
                  <h3 className="text-xl leading-snug md:text-2xl">
                    {step.title}
                  </h3>
                  <p className="text-base leading-relaxed text-muted">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </ol>
        </Reveal>
      </Container>
    </section>
  )
}

/* ---------- Testimonials ---------- */

const SOURCE_META: Record<
  TestimonialSource,
  { label: string; Icon: typeof Mail }
> = {
  gmail: { label: 'Gmail', Icon: Mail },
  linkedin: { label: 'LinkedIn', Icon: Linkedin },
  instagram: { label: 'Instagram', Icon: Instagram },
  other: { label: 'Review', Icon: MessageSquareQuote },
}

function Stars({
  size = 18,
  count = 5,
  tone = 'star',
}: {
  size?: number
  count?: number
  tone?: 'star' | 'review'
}) {
  const on =
    tone === 'review'
      ? 'fill-star-review text-star-review'
      : 'fill-star text-star'
  return (
    <div className="flex gap-1.5" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          size={size}
          aria-hidden
          className={i < Math.round(count) ? on : 'text-star/40'}
        />
      ))}
    </div>
  )
}

function TestimonialCard({ t }: { t: Testimonial }) {
  // Sanity may hold a source this list doesn't know yet
  const { label, Icon } = Object.hasOwn(SOURCE_META, t.source)
    ? SOURCE_META[t.source]
    : SOURCE_META.other
  const badge = (
    <>
      <span className={t.href ? 'underline' : undefined}>{label}</span>
      <Icon size={16} aria-hidden />
    </>
  )
  const badgeClass =
    'inline-flex items-center gap-1.5 rounded-[14px] bg-[rgba(208,187,238,0.23)] px-3 py-1.5 text-xs text-white'

  return (
    <figure className="hover-lift flex h-full flex-col rounded-3xl bg-panel p-7 pb-5">
      <Stars tone="review" />
      <blockquote className="mt-5 text-base leading-relaxed italic">
        {t.quote}
      </blockquote>
      <figcaption className="mt-auto flex items-center gap-3 pt-6">
        <span
          aria-hidden
          className="grid size-11 shrink-0 place-items-center rounded-full bg-avatar text-base font-semibold"
        >
          {t.name.charAt(0)}
        </span>
        <div className="flex min-w-0 flex-col gap-[7px] font-semibold">
          <div className="flex flex-col gap-[5px]">
            <span className="text-base">{t.name}</span>
            <span className="text-xs text-white/80">{t.role}</span>
          </div>
          <span className="flex items-center gap-1 text-xs font-normal italic">
            <span className="size-1.5 rounded-full bg-mint" aria-hidden />
            {t.location}
          </span>
        </div>
      </figcaption>
      <div className="mt-3 flex justify-end">
        {t.href ? (
          <a href={t.href} className={badgeClass}>
            {badge}
          </a>
        ) : (
          <span className={badgeClass}>{badge}</span>
        )}
      </div>
    </figure>
  )
}

export function TestimonialsSection({
  heading,
  testimonials,
}: {
  heading: SectionHeadingData
  testimonials: Array<Testimonial>
}) {
  return (
    <section className="bg-night py-16 md:py-24">
      <Container>
        <Heading data={heading} className="[&_h2]:max-w-md" />
        <div className="mt-10 grid grid-cols-1 gap-5 md:mt-14 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={`${t.name}-${i}`} delay={stagger(i, 110)}>
              <TestimonialCard t={t} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}

export { Stars }
