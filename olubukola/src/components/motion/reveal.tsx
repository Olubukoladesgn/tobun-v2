import { useCallback } from 'react'
import type { CSSProperties, ReactNode } from 'react'

/**
 * Scroll-reveal without a library.
 *
 * Every <Reveal> registers with ONE shared IntersectionObserver. When the
 * element scrolls into view we set `data-revealed` on the DOM node directly
 * (no React state, no re-render) and stop watching it. The actual motion is
 * pure CSS in styles.css, keyed off `data-reveal` / `data-revealed`, and is
 * skipped for users who prefer reduced motion or have JS disabled.
 */

export type RevealVariant = 'up' | 'fade' | 'scale' | 'left' | 'right'

type RevealTag =
  'div' | 'section' | 'article' | 'li' | 'figure' | 'p' | 'h2' | 'h3' | 'span'

let observer: IntersectionObserver | null = null

function getObserver() {
  if (!observer) {
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          ;(entry.target as HTMLElement).dataset.revealed = ''
          observer?.unobserve(entry.target)
        }
      },
      // Trigger a little before the element is fully on screen
      { rootMargin: '0px 0px -8% 0px', threshold: 0 }
    )
  }
  return observer
}

/** Delay for the i-th item of a list, capped so long lists don't drag */
export function stagger(index: number, step = 90, maxSteps = 5) {
  return Math.min(index, maxSteps) * step
}

interface RevealProps {
  as?: RevealTag
  variant?: RevealVariant
  /** Delay in ms before this element animates in */
  delay?: number
  className?: string
  style?: CSSProperties
  id?: string
  children?: ReactNode
}

export function Reveal({
  as: Tag = 'div',
  variant = 'up',
  delay = 0,
  className,
  style,
  id,
  children,
}: RevealProps) {
  const ref = useCallback((el: HTMLElement | null) => {
    if (!el) return
    if (typeof IntersectionObserver === 'undefined') {
      el.dataset.revealed = ''
      return
    }
    const io = getObserver()
    io.observe(el)
    return () => io.unobserve(el)
  }, [])

  return (
    <Tag
      ref={ref}
      id={id}
      data-reveal={variant}
      className={className}
      style={
        delay
          ? ({ ...style, '--reveal-delay': `${delay}ms` } as CSSProperties)
          : style
      }
    >
      {children}
    </Tag>
  )
}

/** Inline style that sets the delay for `.enter-*` classes in styles.css */
export function enterDelay(ms: number): CSSProperties {
  return { '--enter-delay': `${ms}ms` } as CSSProperties
}
