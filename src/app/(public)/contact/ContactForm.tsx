'use client'

import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { useRef, useState } from 'react'
import { track } from '@/lib/analytics'
import { PROJECT_TYPES } from '@/lib/site'

type Fields = { name: string; email: string; projectType: string; description: string; website: string; timing: string; budget: string; company_url: string }
type Errors = Partial<Record<'name' | 'email' | 'projectType' | 'description', string>>

const EMPTY: Fields = { name: '', email: '', projectType: '', description: '', website: '', timing: '', budget: '', company_url: '' }

function validate(f: Fields): Errors {
  const e: Errors = {}
  if (!f.name.trim()) e.name = 'Enter your name.'
  if (!f.email.trim()) e.email = 'Enter your work email.'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) e.email = 'Enter an email address like name@company.com.'
  if (!f.projectType) e.projectType = 'Choose the closest project type.'
  if (f.description.trim().length < 10) e.description = 'Tell us a little about the project (at least a sentence).'
  return e
}

export default function ContactForm() {
  const params = useSearchParams()
  const preset = params.get('service') ?? ''
  const initialType = PROJECT_TYPES.some((t) => t.value === preset) ? preset : ''

  const [fields, setFields] = useState<Fields>({ ...EMPTY, projectType: initialType })
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'failed'>('idle')
  const [serverError, setServerError] = useState('')
  const started = useRef(false)
  const leadSent = useRef(false)
  const formRef = useRef<HTMLFormElement>(null)
  const alertRef = useRef<HTMLDivElement>(null)

  function onStart(e: React.FocusEvent<HTMLFormElement>) {
    // Count a start only when a field gets focus, not the submit button.
    if (started.current || !(e.target instanceof HTMLInputElement || e.target instanceof HTMLSelectElement || e.target instanceof HTMLTextAreaElement)) return
    if (e.target.name === 'company_url') return
    started.current = true
    track({ name: 'form_start', params: { form: 'contact', ...(fields.projectType ? { service: fields.projectType } : {}) } })
  }

  function update(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
    const { name, value } = e.target
    setFields((f) => ({ ...f, [name]: value }))
    if (errors[name as keyof Errors]) setErrors((er) => ({ ...er, [name]: undefined }))
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    if (status === 'sending') return
    const found = validate(fields)
    setErrors(found)
    if (Object.keys(found).length) {
      const first = Object.keys(found)[0]
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus()
      return
    }
    setStatus('sending')
    setServerError('')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: fields.name.trim(),
          email: fields.email.trim(),
          service: fields.projectType,
          message: fields.description.trim(),
          website: fields.website.trim(),
          timing: fields.timing,
          budget: fields.budget,
          company_url: fields.company_url, // honeypot
          inquiry_type: 'website_enquiry',
        }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok || !data?.success) {
        setStatus('failed')
        setServerError(typeof data?.error === 'string' ? data.error : 'We couldn’t send your enquiry.')
        requestAnimationFrame(() => alertRef.current?.focus())
        return
      }
      // Accepted by the server: count one lead, once.
      if (!leadSent.current) {
        leadSent.current = true
        track({ name: 'generate_lead', params: { form: 'contact', service: fields.projectType } })
      }
      setStatus('sent')
      requestAnimationFrame(() => alertRef.current?.focus())
    } catch {
      setStatus('failed')
      setServerError('We couldn’t reach our server. Check your connection.')
      requestAnimationFrame(() => alertRef.current?.focus())
    }
  }

  if (status === 'sent') {
    return (
      <div className="rs-alert rs-alert-success" role="status" tabIndex={-1} ref={alertRef}>
        <h2 style={{ fontSize: '1.4rem' }}>Thanks, {fields.name.trim().split(/\s+/)[0]}. We’ve received your enquiry.</h2>
        <p>We’ll reply to {fields.email.trim()} within one working day.</p>
        <p><Link href="/services" className="rs-link">While you wait, read more about our services</Link></p>
      </div>
    )
  }

  const err = (k: keyof Errors) => (errors[k] ? { 'aria-invalid': true as const, 'aria-describedby': `${k}-error` } : {})

  return (
    <form ref={formRef} className="rs-form" onSubmit={submit} onFocus={onStart} noValidate>
      {status === 'failed' && (
        <div className="rs-alert rs-alert-error" role="alert" tabIndex={-1} ref={alertRef}>
          <p><strong>Your enquiry wasn’t sent.</strong> {serverError}</p>
          <p>Your answers are still here. <button type="submit" className="rs-btn rs-btn-secondary-light rs-btn-sm">Try again</button> or email <a href="mailto:hello@theryters.com">hello@theryters.com</a>.</p>
        </div>
      )}

      <div className="rs-form-row">
        <div className="rs-field">
          <label htmlFor="name">Name</label>
          <input id="name" name="name" className="rs-input" autoComplete="name" value={fields.name} onChange={update} {...err('name')} />
          {errors.name && <p id="name-error" className="rs-field-error">{errors.name}</p>}
        </div>
        <div className="rs-field">
          <label htmlFor="email">Work email</label>
          <input id="email" name="email" type="email" className="rs-input" autoComplete="email" inputMode="email" value={fields.email} onChange={update} {...err('email')} />
          {errors.email && <p id="email-error" className="rs-field-error">{errors.email}</p>}
        </div>
      </div>

      <div className="rs-field">
        <label htmlFor="projectType">Project type</label>
        <select id="projectType" name="projectType" className="rs-select" value={fields.projectType} onChange={update} {...err('projectType')}>
          <option value="">Choose one</option>
          {PROJECT_TYPES.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
        </select>
        {errors.projectType && <p id="projectType-error" className="rs-field-error">{errors.projectType}</p>}
      </div>

      <div className="rs-field">
        <label htmlFor="description">What are you working on?</label>
        <p id="description-hint" className="rs-hint">Where are you now, and what do you want to change?</p>
        <textarea id="description" name="description" className="rs-textarea" value={fields.description} onChange={update} aria-describedby={errors.description ? 'description-hint description-error' : 'description-hint'} aria-invalid={errors.description ? true : undefined} />
        {errors.description && <p id="description-error" className="rs-field-error">{errors.description}</p>}
      </div>

      <div className="rs-field">
        <label htmlFor="website">Current website <span className="rs-optional">(optional)</span></label>
        <input id="website" name="website" className="rs-input" inputMode="url" autoComplete="url" placeholder="yourbusiness.com" value={fields.website} onChange={update} />
      </div>

      <div className="rs-form-row">
        <div className="rs-field">
          <label htmlFor="timing">When do you want to start? <span className="rs-optional">(optional)</span></label>
          <select id="timing" name="timing" className="rs-select" value={fields.timing} onChange={update}>
            <option value="">Not sure yet</option>
            <option value="Within a month">Within a month</option>
            <option value="In 1 to 3 months">In 1 to 3 months</option>
            <option value="Later than 3 months">Later than 3 months</option>
          </select>
        </div>
        <div className="rs-field">
          <label htmlFor="budget">Budget <span className="rs-optional">(optional)</span></label>
          <select id="budget" name="budget" className="rs-select" value={fields.budget} onChange={update}>
            <option value="">Prefer to discuss</option>
            <option value="Under ₦1m">Under ₦1m</option>
            <option value="₦1m to ₦5m">₦1m to ₦5m</option>
            <option value="Over ₦5m">Over ₦5m</option>
          </select>
        </div>
      </div>

      <div className="rs-hp" aria-hidden="true">
        <label htmlFor="company_url">Leave this field empty</label>
        <input id="company_url" name="company_url" tabIndex={-1} autoComplete="off" value={fields.company_url} onChange={update} />
      </div>

      <div className="rs-actions">
        <button type="submit" className="rs-btn rs-btn-primary" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending…' : 'Send enquiry'}
        </button>
      </div>
      <p className="rs-hint">We’ll only use your details to reply to this enquiry. See our <Link href="/privacy" className="rs-link" style={{ minHeight: 0 }}>privacy notice</Link>.</p>
    </form>
  )
}
