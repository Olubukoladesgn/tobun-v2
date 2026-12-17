import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from 'react'
import { ContactModal } from './contact-modal'
import type { ReactNode } from 'react'

interface ContactContextValue {
  open: () => void
}

const ContactContext = createContext<ContactContextValue | null>(null)

/** Holds the single contact modal; any button inside can open it */
export function ContactProvider({
  email,
  children,
}: {
  email: string
  children: ReactNode
}) {
  const [opened, setOpened] = useState(false)
  const open = useCallback(() => setOpened(true), [])
  const value = useMemo(() => ({ open }), [open])

  return (
    <ContactContext.Provider value={value}>
      {children}
      <ContactModal
        contactEmail={email}
        opened={opened}
        onClose={() => setOpened(false)}
      />
    </ContactContext.Provider>
  )
}

export function useContact() {
  const ctx = useContext(ContactContext)
  if (!ctx) throw new Error('useContact must be used inside <ContactProvider>')
  return ctx
}
