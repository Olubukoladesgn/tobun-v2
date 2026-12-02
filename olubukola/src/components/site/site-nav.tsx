import { Link } from '@tanstack/react-router'
import { Drawer } from '@mantine/core'
import { useDisclosure } from '@mantine/hooks'
import { Menu } from 'lucide-react'
import { useContact } from '../contact/contact-context'
import { Container } from './primitives'
import { NAV_LINKS } from '@/config/site'
import { ROUTES } from '@/config/routes'

export function SiteNav() {
  const [opened, { open, close }] = useDisclosure(false)
  const contact = useContact()

  const links = NAV_LINKS.map((link) => (
    <Link
      key={link.label}
      to={link.to}
      hash={'hash' in link ? link.hash : undefined}
      onClick={close}
      className="text-sm font-medium text-white/80 transition-colors hover:text-white"
      activeOptions={{ exact: true, includeHash: true }}
      activeProps={{ className: 'text-accent-soft' }}
    >
      {link.label}
    </Link>
  ))

  return (
    <header className="site-nav sticky top-0 z-40 bg-night">
      <Container className="flex h-16 items-center justify-between gap-6 md:h-[72px]">
        <Link to={ROUTES.HOME} className="flex items-center gap-3 text-white">
          <span
            aria-hidden
            className="font-logo text-[26px] leading-none tracking-[-5px] md:text-[30px] md:tracking-[-6px]"
          >
            TOR
          </span>
          <span className="hidden text-sm font-medium sm:inline md:text-base">
            Welcome to- Tobun Olubukola portfolio
          </span>
          <span className="sr-only sm:hidden">Tobun Olubukola portfolio</span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main">
          {links}
          <button
            type="button"
            onClick={contact.open}
            className="inline-flex cursor-pointer items-center justify-center rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-white transition-[background-color,transform] hover:bg-[#6a5cf0] active:scale-[0.97]"
          >
            Let’s collaborate
          </button>
        </nav>

        <button
          type="button"
          onClick={open}
          className="rounded-full p-2 text-white hover:bg-white/10 lg:hidden"
          aria-label="Open menu"
        >
          <Menu size={26} />
        </button>
      </Container>

      <Drawer
        opened={opened}
        onClose={close}
        position="right"
        size="xs"
        title="Menu"
        styles={{
          content: { background: '#0a0a0f', color: 'white' },
          header: { background: '#0a0a0f', color: 'white' },
          close: { color: 'white' },
        }}
      >
        <nav
          className="flex flex-col gap-6 pt-4 font-montserrat"
          aria-label="Mobile"
        >
          {links}
          <button
            type="button"
            onClick={() => {
              close()
              contact.open()
            }}
            className="inline-flex items-center justify-center rounded-full bg-accent py-3 text-base font-semibold text-white"
          >
            Let’s collaborate
          </button>
        </nav>
      </Drawer>
    </header>
  )
}
