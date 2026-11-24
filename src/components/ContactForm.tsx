import { AnimatePresence, motion } from 'framer-motion'
import { AlertCircle, CheckCircle2, Loader2, Mail, Send } from 'lucide-react'
import { useId, useRef, useState, type ChangeEvent, type FormEvent } from 'react'
import { personal } from '../data/personal'
import { isEmailConfigured, sendContactEmail, type ContactPayload } from '../lib/email'
import { buttonClass, cardClass } from '../lib/styles'
import { cn } from '../lib/utils'

type Field = keyof ContactPayload
type Errors = Partial<Record<Field, string>>
type Status = 'idle' | 'sending' | 'success' | 'error' | 'unconfigured'

const EMPTY: ContactPayload = { name: '', email: '', subject: '', message: '' }
const LIMITS = { name: 80, email: 120, subject: 120, message: 2000 } as const
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function validate(v: ContactPayload): Errors {
  const e: Errors = {}
  if (v.name.trim().length < 2) e.name = 'Please enter your full name.'
  if (!v.email.trim()) e.email = 'Please enter your email address.'
  else if (!EMAIL_RE.test(v.email.trim())) e.email = 'Please enter a valid email address, e.g. name@example.com.'
  if (v.subject.trim().length < 3) e.subject = 'Please add a short subject (at least 3 characters).'
  if (v.message.trim().length < 10) e.message = 'Please write a message of at least 10 characters.'
  return e
}

function mailtoFor(v: ContactPayload): string {
  const subject = encodeURIComponent(v.subject || 'Hello from your portfolio')
  const body = encodeURIComponent(v.message ? `${v.message}\n\n— ${v.name}${v.email ? ` (${v.email})` : ''}` : '')
  return `mailto:${personal.email}?subject=${subject}${body ? `&body=${body}` : ''}`
}

export function ContactForm() {
  const uid = useId()
  const formRef = useRef<HTMLFormElement>(null)
  const [values, setValues] = useState<ContactPayload>(EMPTY)
  const [touched, setTouched] = useState<Partial<Record<Field, boolean>>>({})
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<Status>('idle')
  const [honeypot, setHoneypot] = useState('')

  const onChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    const next = { ...values, [name]: value }
    setValues(next)
    if (touched[name as Field]) setErrors(validate(next))
    if (status === 'error' || status === 'unconfigured') setStatus('idle')
  }

  const onBlur = (field: Field) => {
    setTouched((t) => ({ ...t, [field]: true }))
    setErrors(validate(values))
  }

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (status === 'sending') return

    const found = validate(values)
    setErrors(found)
    setTouched({ name: true, email: true, subject: true, message: true })
    if (Object.keys(found).length > 0) {
      const first = (Object.keys(found) as Field[])[0]
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus()
      return
    }

    // Bots fill hidden fields — silently drop the submission.
    if (honeypot) {
      setStatus('success')
      return
    }

    if (!isEmailConfigured) {
      setStatus('unconfigured')
      return
    }

    setStatus('sending')
    try {
      await sendContactEmail({
        name: values.name.trim(),
        email: values.email.trim(),
        subject: values.subject.trim(),
        message: values.message.trim(),
      })
      setStatus('success')
      setValues(EMPTY)
      setTouched({})
      setErrors({})
    } catch (err) {
      console.error('Contact form failed to send:', err)
      setStatus('error')
    }
  }

  const fieldProps = (field: Field) => {
    const showError = touched[field] && errors[field]
    const id = `${uid}-${field}`
    return {
      id,
      name: field,
      value: values[field],
      onChange,
      onBlur: () => onBlur(field),
      maxLength: LIMITS[field],
      'aria-invalid': showError ? true : undefined,
      'aria-describedby': showError ? `${id}-error` : undefined,
      className: cn(
        'w-full rounded-xl border bg-bg/60 px-4 py-3 text-[0.95rem] text-fg placeholder:text-muted/70 transition-[border-color,box-shadow] duration-200',
        'focus:border-lavender-500 focus:ring-4 focus:ring-lavender-500/15 focus:outline-none',
        showError ? 'border-rose-500/70' : 'border-line hover:border-lavender-400/50',
      ),
    }
  }

  const errorText = (field: Field) =>
    touched[field] && errors[field] ? (
      <p id={`${uid}-${field}-error`} className="mt-1.5 flex items-center gap-1.5 text-sm text-rose-600 dark:text-rose-400">
        <AlertCircle className="size-3.5 shrink-0" aria-hidden="true" />
        {errors[field]}
      </p>
    ) : null

  const label = 'mb-1.5 block text-sm font-medium'
  const sending = status === 'sending'

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className={cn(cardClass, 'relative p-6 sm:p-8')} aria-label="Contact form">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={`${uid}-name`} className={label}>
            Full Name <span className="text-rose-500" aria-hidden="true">*</span>
          </label>
          <input type="text" autoComplete="name" placeholder="Your full name" required {...fieldProps('name')} />
          {errorText('name')}
        </div>
        <div>
          <label htmlFor={`${uid}-email`} className={label}>
            Email Address <span className="text-rose-500" aria-hidden="true">*</span>
          </label>
          <input type="email" autoComplete="email" inputMode="email" placeholder="you@example.com" required {...fieldProps('email')} />
          {errorText('email')}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor={`${uid}-subject`} className={label}>
            Subject <span className="text-rose-500" aria-hidden="true">*</span>
          </label>
          <input type="text" placeholder="Internship opportunity, collaboration…" required {...fieldProps('subject')} />
          {errorText('subject')}
        </div>
        <div className="sm:col-span-2">
          <div className="flex items-baseline justify-between">
            <label htmlFor={`${uid}-message`} className={label}>
              Message <span className="text-rose-500" aria-hidden="true">*</span>
            </label>
            <span className="text-xs text-muted" aria-hidden="true">
              {values.message.length}/{LIMITS.message}
            </span>
          </div>
          {(() => {
            const props = fieldProps('message')
            return (
              <textarea rows={5} placeholder="Tell me a little about what you have in mind…" required {...props} className={cn(props.className, 'min-h-36 resize-y')} />
            )
          })()}
          {errorText('message')}
        </div>

        {/* Honeypot (hidden from people and assistive tech) */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
          <label htmlFor={`${uid}-company`}>Company</label>
          <input id={`${uid}-company`} type="text" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-muted">
          <span className="text-rose-500" aria-hidden="true">*</span> Required fields
        </p>
        <button type="submit" disabled={sending} aria-disabled={sending} className={buttonClass('primary', 'lg', 'w-full sm:w-auto')}>
          {sending ? (
            <>
              <Loader2 className="size-4 animate-spin" aria-hidden="true" />
              Sending…
            </>
          ) : (
            <>
              Send Message
              <Send className="size-4 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" aria-hidden="true" />
            </>
          )}
        </button>
      </div>

      {/* Status messages */}
      <div aria-live="polite" role="status" className="mt-0">
        <AnimatePresence mode="wait">
          {status === 'success' && (
            <motion.div
              key="success"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mt-5 flex items-start gap-3 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm"
            >
              <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
              <div>
                <p className="font-semibold">Message sent — thank you!</p>
                <p className="mt-0.5 text-fg/75">I have received your message and will get back to you as soon as I can.</p>
              </div>
            </motion.div>
          )}
          {status === 'error' && (
            <motion.div
              key="error"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mt-5 flex items-start gap-3 rounded-2xl border border-rose-500/30 bg-rose-500/10 p-4 text-sm"
            >
              <AlertCircle className="mt-0.5 size-5 shrink-0 text-rose-600 dark:text-rose-400" aria-hidden="true" />
              <div>
                <p className="font-semibold">Something went wrong and your message was not sent.</p>
                <p className="mt-0.5 text-fg/75">
                  Please try again in a moment, or{' '}
                  <a href={mailtoFor(values)} className="font-medium text-accent underline underline-offset-4">
                    email me directly
                  </a>
                  .
                </p>
              </div>
            </motion.div>
          )}
          {status === 'unconfigured' && (
            <motion.div
              key="unconfigured"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mt-5 flex items-start gap-3 rounded-2xl border border-amber-500/30 bg-amber-500/10 p-4 text-sm"
            >
              <Mail className="mt-0.5 size-5 shrink-0 text-amber-600 dark:text-amber-400" aria-hidden="true" />
              <div>
                <p className="font-semibold">Your message has not been sent.</p>
                <p className="mt-0.5 text-fg/75">
                  The online form isn't connected yet. Please send your message through your email app instead — your text will be filled in
                  for you.
                </p>
                <a href={mailtoFor(values)} className={buttonClass('secondary', 'sm', 'mt-3')}>
                  <Mail className="size-4" aria-hidden="true" />
                  Open in email app
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </form>
  )
}
