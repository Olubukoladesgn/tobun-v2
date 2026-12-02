import { Link } from '@tanstack/react-router'
import { ArrowUpRight } from 'lucide-react'
import { Reveal } from '../motion/reveal'
import type { ReactNode } from 'react'
import type { FileRouteTypes } from '@/routeTree.gen'

export type AppPath = FileRouteTypes['to']

/** Horizontal page container: 1592px content at 1920px, as in the design */
export function Container({
  children,
  className = '',
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <div className={`mx-auto w-full max-w-[1264px] px-5 sm:px-8 ${className}`}>
      {children}
    </div>
  )
}

/** Accent italic word used inside display headings */
export function Accent({ children }: { children: ReactNode }) {
  return <em className="font-medium text-accent italic">{children}</em>
}

/** Eyebrow + display title + optional intro, used by most sections */
export function SectionHeading({
  eyebrow,
  title,
  intro,
  className = '',
}: {
  eyebrow: string
  title: ReactNode
  intro?: ReactNode
  className?: string
}) {
  return (
    <div
      className={`flex max-w-2xl flex-col gap-3 font-medium text-white ${className}`}
    >
      <Reveal
        as="p"
        variant="fade"
        className="text-sm tracking-wide text-white/70"
      >
        {eyebrow}
      </Reveal>
      <Reveal as="h2" delay={80} className="text-display">
        {title}
      </Reveal>
      {intro && (
        <Reveal
          as="p"
          delay={180}
          className="max-w-xl text-base leading-relaxed text-white/80 md:text-lg"
        >
          {intro}
        </Reveal>
      )}
    </div>
  )
}

type PillVariant = 'primary' | 'ghost'

const pillClass: Record<PillVariant, string> = {
  primary: 'bg-accent hover:bg-[#6a5cf0]',
  ghost: 'bg-white/20 hover:bg-white/30',
}

interface PillProps {
  children: ReactNode
  variant?: PillVariant
  arrow?: boolean
  className?: string
}

function PillInner({ children, arrow }: Pick<PillProps, 'children' | 'arrow'>) {
  return (
    <>
      <span className="underline underline-offset-2">{children}</span>
      {arrow && <ArrowUpRight size={16} strokeWidth={2.5} aria-hidden />}
    </>
  )
}

const pillBase =
  'inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-base font-semibold text-white transition-[background-color,transform] duration-200 active:scale-[0.97]'

/** Rounded pill button that links to an external URL or mailto */
export function PillAnchor({
  href,
  variant = 'primary',
  arrow,
  className = '',
  children,
}: PillProps & { href: string }) {
  const external = href.startsWith('http')
  return (
    <a
      href={href}
      className={`${pillBase} ${pillClass[variant]} ${className}`}
      {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
    >
      <PillInner arrow={arrow}>{children}</PillInner>
    </a>
  )
}

/** Rounded pill button for in-app navigation */
export function PillLink({
  to,
  hash,
  variant = 'primary',
  arrow,
  className = '',
  children,
}: PillProps & { to: AppPath; hash?: string }) {
  return (
    <Link
      to={to}
      hash={hash}
      className={`${pillBase} ${pillClass[variant]} ${className}`}
    >
      <PillInner arrow={arrow}>{children}</PillInner>
    </Link>
  )
}

/** Rounded pill as a <button>, for actions such as opening the contact form */
export function PillButton({
  onClick,
  variant = 'primary',
  arrow,
  className = '',
  children,
}: PillProps & { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`${pillBase} ${pillClass[variant]} cursor-pointer ${className}`}
    >
      <PillInner arrow={arrow}>{children}</PillInner>
    </button>
  )
}

/** Image that hides itself if the file is missing, leaving its frame visible */
export function FramedImage({
  src,
  alt,
  className = '',
}: {
  src: string
  alt: string
  className?: string
}) {
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      className={className}
      onError={(e) => {
        e.currentTarget.style.visibility = 'hidden'
      }}
    />
  )
}
