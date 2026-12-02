import { useContact } from './contact-context'
import type { ReactNode } from 'react'
import { PillButton } from '@/components/site/primitives'

/** Pill button that opens the contact form */
export function ContactButton({
  children,
  arrow = true,
  className,
}: {
  children: ReactNode
  arrow?: boolean
  className?: string
}) {
  const { open } = useContact()
  return (
    <PillButton onClick={open} arrow={arrow} className={className}>
      {children}
    </PillButton>
  )
}
