import { Link } from '@tanstack/react-router'
import { ArrowUpRight, Instagram, Linkedin, Mail, Star } from 'lucide-react'
import { Accent, Container, FramedImage, SectionHeading } from './primitives'
import type {
  SelectedWork,
  Testimonial,
  TestimonialSource,
} from '@/config/site'
import {
  CONTACT,
  FLOWS,
  PRACTICES,
  SELECTED_WORKS,
  TESTIMONIALS,
} from '@/config/site'
import { Reveal, stagger } from '@/components/motion/reveal'
import { ContactButton } from '@/components/contact/contact-button'

const cardShell =
  'rounded-[28px] border border-panel-border bg-panel-deep p-5 sm:p-7 lg:p-8'

/* ---------- Selected Works ---------- */

function WorkCard({ work }: { work: SelectedWork }) {
  return (
    <Link
      to={work.to}
      className={`group hover-lift flex h-full flex-col ${cardShell} hover:border-accent`}
    >
      <div
        className="relative aspect-[651/304] overflow-hidden rounded-2xl"
        style={{ backgroundColor: work.frameColor }}
      >
        <FramedImage
          src={work.image}
          alt={`${work.title} preview`}
          className="absolute top-[15.8%] left-[7.7%] h-[70.7%] w-[84.6%] object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex flex-col pt-5">
        <p className="text-xs font-semibold tracking-wider text-accent md:text-sm">
          {work.category}
        </p>
        <h3 className="mt-3 text-xl font-medium text-white md:text-2xl">
          {work.title}
        </h3>
        <p className="mt-3 text-base leading-relaxed text-[#d4d4d8]">
          {work.description}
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
    </Link>
  )
}

export function SelectedWorksSection({ id }: { id?: string }) {
  return (
    <section id={id} className="scroll-mt-24 bg-ink py-16 md:py-24">
      <Container>
        <SectionHeading
          eyebrow="A selection of my current practice"
          title={
            <>
              Selected <Accent>Works</Accent>
            </>
          }
          intro="Each Project below defines my progress, from research to final hand-off"
        />
        <div className="mt-10 grid grid-cols-1 gap-6 md:mt-14 md:grid-cols-2">
          {SELECTED_WORKS.map((work, i) => (
            <Reveal key={work.to} delay={stagger(i % 2, 120)}>
              <WorkCard work={work} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}

/* ---------- Creative Practice & expertise ---------- */

export function PracticeSection() {
  return (
    <section className="bg-night py-16 md:py-24">
      <Container>
        <SectionHeading
          eyebrow="How we work"
          title={
            <>
              Creative Practice & <Accent>expertise</Accent>
            </>
          }
          intro="My disciplines is connected by curiosity, thoughtful problem-solving and a commitment to meaningful outcomes"
        />
        <div className="mt-10 grid grid-cols-1 gap-5 md:mt-14 md:grid-cols-3">
          {PRACTICES.map((p, i) => (
            <Reveal key={p.title} delay={stagger(i, 110)}>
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

export function AboutSection() {
  return (
    <section id="about" className="scroll-mt-24 bg-ink py-16 md:py-24">
      <Container>
        <SectionHeading
          eyebrow="A little about me"
          title={
            <>
              Curious by nature
              <br />
              <Accent>Creative by practice</Accent>
            </>
          }
          intro="Design knowledge should be accessible. I enjoy using my social platforms to share ideas, practical lessons and learning opportunities with a growing creative community"
        />
        <div className="mt-10 grid grid-cols-1 items-start gap-10 md:mt-14 lg:grid-cols-2 lg:gap-14">
          <Reveal variant="left">
            <article id="socials" className={`scroll-mt-24 ${cardShell}`}>
              <div className="relative aspect-[651/304] overflow-hidden rounded-2xl bg-panel">
                <FramedImage
                  src="/images/home/sharing-what-i-know.png"
                  alt="Olubukola sharing design lessons"
                  className="absolute inset-0 size-full object-cover"
                />
              </div>
              <p className="mt-6 text-xs font-semibold tracking-wider text-accent md:text-sm">
                LEARN ,CONNECT & GROW
              </p>
              <h3 className="mt-3 text-xl font-medium md:text-2xl">
                Sharing what I Know
              </h3>
              <p className="mt-3 text-base leading-relaxed text-white/80">
                Follow my work, creative process, new projects, artwork and
                learning resources on my social platform
              </p>
              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
                <SocialLink href={CONTACT.TIKTOK} label="Visit my TIKTOK" />
                <SocialLink href={CONTACT.DRIBBBLE} label="Visit my DRIBBBLE" />
              </div>
            </article>
          </Reveal>

          <Reveal
            variant="right"
            delay={120}
            className="flex flex-col gap-4 text-base leading-relaxed text-white/85 md:text-lg lg:pt-10"
          >
            <p>
              I’m a multidisciplinary creative working across UI/UX design,
              branding, visual art and creative entrepreneurship. I enjoy
              exploring how ideas can become clear, useful and memorable
              experiences through digital interface, brand identity or an
              artwork
            </p>
            <p>
              My approach combines curiosity, attention to detail and a belief
              that good design should connect with people while serving a clear
              purpose
            </p>
            <p>Aside work, I enjoy reading, swimming and cooking.</p>
            <div className="mt-4">
              <ContactButton>Get in touch</ContactButton>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}

/* ---------- Flows ---------- */

export function FlowsSection() {
  return (
    <section className="bg-flow py-16 md:py-24">
      <Container>
        <Reveal
          variant="scale"
          className="rounded-[28px] bg-black px-6 py-10 md:p-12"
        >
          <div className="flex flex-col gap-4 font-medium">
            <p className="text-sm tracking-wide text-white/70">Work stages</p>
            <h2 className="text-display">Flows</h2>
          </div>
          <ol className="mt-10 grid grid-cols-1 gap-10 sm:grid-cols-2 md:mt-12 lg:grid-cols-4 lg:gap-8">
            {FLOWS.map((step, i) => (
              <Reveal
                as="li"
                key={step.title}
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
          className={i < count ? on : 'text-star/40'}
        />
      ))}
    </div>
  )
}

function TestimonialCard({ t }: { t: Testimonial }) {
  const { label, Icon } = SOURCE_META[t.source]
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

export function TestimonialsSection() {
  return (
    <section className="bg-night py-16 md:py-24">
      <Container>
        <SectionHeading
          eyebrow="What people are saying"
          title={
            <>
              Trusted by <Accent>Teams & Clients</Accent>
            </>
          }
          intro="I work to satisfy each of my client, regardless of their request."
          className="[&_h2]:max-w-md"
        />
        <div className="mt-10 grid grid-cols-1 gap-5 md:mt-14 lg:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name} delay={stagger(i, 110)}>
              <TestimonialCard t={t} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}

export { Stars }
