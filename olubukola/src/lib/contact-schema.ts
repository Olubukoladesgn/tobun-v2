import { z } from 'zod'

/** Shared by the contact form (instant feedback) and the server (the real check) */

export const SERVICES = [
  'UI/UX design',
  'Website',
  'Mobile app',
  'Branding',
  'Art & illustration',
  'Something else',
] as const

export const MESSAGE_MAX = 5000

export const contactSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name').max(100),
  email: z.string().trim().email('Please enter a valid email').max(200),
  services: z.array(z.enum(SERVICES)).max(SERVICES.length).default([]),
  message: z
    .string()
    .trim()
    .min(10, 'Tell me a little more (at least 10 characters)')
    .max(MESSAGE_MAX, 'Please keep it under 5,000 characters'),
  // Spam traps: `website` is a hidden field humans never fill in, and
  // `startedAt` lets the server ignore forms submitted faster than a person can type.
  website: z.string().max(500).optional(),
  startedAt: z.number(),
})

export type ContactInput = z.input<typeof contactSchema>
export type ContactData = z.output<typeof contactSchema>

export type ContactResult =
  { ok: true } | { ok: false; error: 'not-configured' | 'send-failed' }
