import { useSuspenseQuery } from '@tanstack/react-query'
import { ContactProvider } from '../contact/contact-context'
import { SiteNav } from './site-nav'
import { SiteCTA, SiteFooter } from './site-cta'
import type { ReactNode } from 'react'
import { settingsQueryOptions } from '@/content/api'

/** Shell for the dark redesign: nav, page body, CTA and footer */
export function SiteLayout({ children }: { children: ReactNode }) {
  const { data: settings } = useSuspenseQuery(settingsQueryOptions)
  return (
    <ContactProvider email={settings.contactEmail}>
      <div className="min-h-screen bg-ink font-montserrat text-white">
        <SiteNav navTitle={settings.navTitle} />
        <main>{children}</main>
        <SiteCTA settings={settings} />
        <SiteFooter text={settings.footerText} />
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
