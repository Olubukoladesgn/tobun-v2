/**
 * Site structure that stays in code. All editable text, images and
 * projects live in Sanity (see src/content/).
 */
import { ROUTES } from './routes'

export const NAV_LINKS = [
  { label: 'About', to: ROUTES.HOME, hash: 'about' },
  { label: 'Work', to: ROUTES.WORK },
  { label: 'Socials', to: ROUTES.HOME, hash: 'socials' },
  { label: 'Certificates', to: ROUTES.CERTIFICATES },
] as const
