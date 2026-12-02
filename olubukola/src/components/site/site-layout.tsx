import { ContactProvider } from '../contact/contact-context'
import { SiteNav } from './site-nav'
import { SiteCTA, SiteFooter } from './site-cta'
import type { ReactNode } from 'react'

/** Shell for the dark redesign: nav, page body, CTA and footer */
export function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <ContactProvider>
      <div className="min-h-screen bg-ink font-montserrat text-white">
        <SiteNav />
        <main>{children}</main>
        <SiteCTA />
        <SiteFooter />
      </div>
    </ContactProvider>
  )
}

/** Soft purple glow used in the top-right of page heroes */
export function HeroGlow() {
  return (
    <div
      aria-hidden
      className="glow-drift pointer-events-none absolute -top-20 -right-40 size-[380px] rounded-full bg-accent/25 blur-[120px] md:size-[520px]"
    />
  )
}
