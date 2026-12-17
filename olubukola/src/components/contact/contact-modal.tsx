import { Modal } from '@mantine/core'
import { ArrowUpRight, Check, Loader2, X } from 'lucide-react'
import { useEffect, useId, useRef, useState } from 'react'
import type { FormEvent, ReactNode } from 'react'
import type { ContactResult } from '@/lib/contact-schema'
import { MESSAGE_MAX, SERVICES, contactSchema } from '@/lib/contact-schema'
import { sendContactMessage } from '@/server/contact'

type Service = (typeof SERVICES)[number]
type FieldErrors = Partial<Record<'name' | 'email' | 'message', string>>
type Status =
  | { kind: 'idle' }
  | { kind: 'sending' }
  | { kind: 'sent'; name: string; email: string }
  | {
      kind: 'error'
      reason: Exclude<ContactResult, { ok: true }>['error'] | 'network'
    }

const inputClass =
  'w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-base text-white placeholder:text-white/35 outline-none transition-[border-color,background-color,box-shadow] duration-200 focus:border-accent focus:bg-white/[0.07] focus:ring-4 focus:ring-accent/20 aria-[invalid=true]:border-red-400/80'

function Field({
  id,
  label,
  error,
  hint,
  children,
}: {
  id: string
  label: string
  error?: string
  hint?: ReactNode
  children: ReactNode
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-sm font-medium text-white/85">
          {label}
        </label>
        {hint}
      </div>
      {children}
      {error && (
        <p id={`${id}-error`} className="text-xs text-red-300">
          {error}
        </p>
      )}
    </div>
  )
}

export function ContactModal({
  contactEmail,
  opened,
  onClose,
}: {
  contactEmail: string
  opened: boolean
  onClose: () => void
}) {
  const uid = useId()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [services, setServices] = useState<Array<Service>>([])
  const [website, setWebsite] = useState('') // honeypot
  const [errors, setErrors] = useState<FieldErrors>({})
  const [status, setStatus] = useState<Status>({ kind: 'idle' })
  const startedAt = useRef(0)

  // Start the "time to fill" clock each time the modal opens
  useEffect(() => {
    if (opened) startedAt.current = Date.now()
  }, [opened])

  function reset() {
    setName('')
    setEmail('')
    setMessage('')
    setServices([])
    setWebsite('')
    setErrors({})
    setStatus({ kind: 'idle' })
  }

  function handleClose() {
    onClose()
    // Clear a finished form after the close animation, keep a draft otherwise
    if (status.kind === 'sent') setTimeout(reset, 250)
  }

  function toggleService(service: Service) {
    setServices((cur) =>
      cur.includes(service)
        ? cur.filter((s) => s !== service)
        : [...cur, service]
    )
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    const input = {
      name,
      email,
      message,
      services,
      website,
      startedAt: startedAt.current,
    }

    const parsed = contactSchema.safeParse(input)
    if (!parsed.success) {
      const fieldErrors: FieldErrors = {}
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof FieldErrors
        if (!fieldErrors[key]) fieldErrors[key] = issue.message
      }
      setErrors(fieldErrors)
      // Move focus to the first invalid field
      const first = (['name', 'email', 'message'] as const).find(
        (k) => fieldErrors[k]
      )
      if (first) document.getElementById(`${uid}-${first}`)?.focus()
      return
    }

    setErrors({})
    setStatus({ kind: 'sending' })
    try {
      const result = await sendContactMessage({ data: input })
      setStatus(
        result.ok
          ? {
              kind: 'sent',
              name: parsed.data.name.split(' ')[0],
              email: parsed.data.email,
            }
          : { kind: 'error', reason: result.error }
      )
    } catch {
      setStatus({ kind: 'error', reason: 'network' })
    }
  }

  const sending = status.kind === 'sending'

  return (
    <Modal
      opened={opened}
      onClose={handleClose}
      centered
      size={600}
      radius={24}
      padding={0}
      withCloseButton={false}
      overlayProps={{ backgroundOpacity: 0.65, blur: 6 }}
      transitionProps={{ transition: 'pop', duration: 220 }}
      aria-labelledby={`${uid}-title`}
      styles={{
        content: {
          background:
            'radial-gradient(120% 80% at 100% 0%, rgba(124,111,247,0.18), transparent 55%), #140d16',
          border: '1px solid #604b84',
          color: '#fff',
        },
      }}
    >
      <div className="relative px-6 pt-7 pb-6 font-montserrat sm:px-9 sm:pt-9 sm:pb-8">
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close"
          className="absolute top-4 right-4 grid size-9 place-items-center rounded-full text-white/60 transition-colors hover:bg-white/10 hover:text-white"
        >
          <X size={18} />
        </button>

        {status.kind === 'sent' ? (
          <div className="flex flex-col items-center py-8 text-center">
            <span className="grid size-16 animate-[zoom-in_0.5s_var(--ease-out-expo)_both] place-items-center rounded-full bg-mint/15 text-mint ring-8 ring-mint/5">
              <Check size={30} strokeWidth={2.5} />
            </span>
            <h2
              id={`${uid}-title`}
              className="mt-6 font-platypi text-3xl italic"
            >
              Message sent
            </h2>
            <p className="mt-3 max-w-sm text-base leading-relaxed text-white/75">
              Thanks, {status.name}! I’ll get back to you at{' '}
              <span className="text-white">{status.email}</span> within 72
              hours.
            </p>
            <button
              type="button"
              onClick={handleClose}
              className="mt-8 rounded-full bg-white/10 px-6 py-3 text-sm font-semibold transition-colors hover:bg-white/20"
            >
              Back to the site
            </button>
          </div>
        ) : (
          <>
            <span className="inline-flex items-center gap-2 rounded-full bg-mint-deep px-3 py-1 text-xs font-medium text-mint">
              <span className="size-1.5 rounded-full bg-mint motion-safe:animate-pulse" />
              Available for freelance projects
            </span>
            <h2
              id={`${uid}-title`}
              className="mt-4 font-platypi text-3xl leading-tight italic sm:text-[34px]"
            >
              Let’s build something great{' '}
              <span className="text-accent">together</span>
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-white/70 sm:text-base">
              Tell me a little about your project. I’ll reply within 72 hours,
              no commitment needed.
            </p>

            <form
              onSubmit={handleSubmit}
              noValidate
              className="mt-7 flex flex-col gap-5"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <Field id={`${uid}-name`} label="Your name" error={errors.name}>
                  <input
                    id={`${uid}-name`}
                    data-autofocus
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    aria-invalid={!!errors.name}
                    aria-describedby={
                      errors.name ? `${uid}-name-error` : undefined
                    }
                    placeholder="Ada Lovelace"
                    className={inputClass}
                  />
                </Field>
                <Field id={`${uid}-email`} label="Email" error={errors.email}>
                  <input
                    id={`${uid}-email`}
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    aria-invalid={!!errors.email}
                    aria-describedby={
                      errors.email ? `${uid}-email-error` : undefined
                    }
                    placeholder="you@company.com"
                    className={inputClass}
                  />
                </Field>
              </div>

              <fieldset className="flex flex-col gap-2">
                <legend className="mb-2 text-sm font-medium text-white/85">
                  What can I help with?{' '}
                  <span className="font-normal text-white/45">(optional)</span>
                </legend>
                <div className="flex flex-wrap gap-2">
                  {SERVICES.map((service) => {
                    const on = services.includes(service)
                    return (
                      <button
                        key={service}
                        type="button"
                        aria-pressed={on}
                        onClick={() => toggleService(service)}
                        className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-sm transition-colors ${
                          on
                            ? 'border-accent bg-accent/20 text-white'
                            : 'border-white/15 text-white/70 hover:border-white/30 hover:text-white'
                        }`}
                      >
                        {on && <Check size={14} strokeWidth={3} />}
                        {service}
                      </button>
                    )
                  })}
                </div>
              </fieldset>

              <Field
                id={`${uid}-message`}
                label="Project details"
                error={errors.message}
                hint={
                  <span
                    className={`text-xs tabular-nums ${message.length > MESSAGE_MAX ? 'text-red-300' : 'text-white/40'}`}
                  >
                    {message.length.toLocaleString()} /{' '}
                    {MESSAGE_MAX.toLocaleString()}
                  </span>
                }
              >
                <textarea
                  id={`${uid}-message`}
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  aria-invalid={!!errors.message}
                  aria-describedby={
                    errors.message ? `${uid}-message-error` : undefined
                  }
                  placeholder="What are you building, who is it for, and when do you need it?"
                  className={`${inputClass} min-h-32 resize-y leading-relaxed`}
                />
              </Field>

              {/* Honeypot: hidden from people and screen readers */}
              <div
                aria-hidden
                className="absolute -left-[9999px] h-0 overflow-hidden"
              >
                <label>
                  Website
                  <input
                    tabIndex={-1}
                    autoComplete="off"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                  />
                </label>
              </div>

              {status.kind === 'error' && (
                <div
                  role="alert"
                  className="rounded-xl border border-red-400/30 bg-red-400/10 px-4 py-3 text-sm leading-relaxed text-red-100"
                >
                  {status.reason === 'network'
                    ? 'Couldn’t reach the server. Check your connection and try again'
                    : 'Something went wrong sending your message'}
                  , or email me directly at{' '}
                  <a
                    href={`mailto:${contactEmail}`}
                    className="font-semibold underline"
                  >
                    {contactEmail}
                  </a>
                  .
                </div>
              )}

              <div className="mt-1 flex flex-col-reverse items-stretch gap-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-center text-xs text-white/50 sm:text-left">
                  Prefer email?{' '}
                  <a
                    href={`mailto:${contactEmail}`}
                    className="text-white/80 underline-offset-4 hover:underline"
                  >
                    {contactEmail}
                  </a>
                </p>
                <button
                  type="submit"
                  disabled={sending}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3 text-base font-semibold text-white transition-[background-color,transform,opacity] duration-200 hover:bg-[#6a5cf0] active:scale-[0.97] disabled:cursor-wait disabled:opacity-70"
                >
                  {sending ? (
                    <>
                      <Loader2 size={18} className="animate-spin" />
                      Sending…
                    </>
                  ) : (
                    <>
                      Send message
                      <ArrowUpRight size={18} strokeWidth={2.5} />
                    </>
                  )}
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </Modal>
  )
}
