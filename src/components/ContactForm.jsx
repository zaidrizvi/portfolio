import { useReducedMotion } from '../hooks/useMediaQuery.js'
import { m as motion } from 'framer-motion'
import { useRef, useState } from 'react'
import { resume } from '../data/resume.js'

export function ContactForm() {
  const [status, setStatus] = useState('idle')
  const [error, setError] = useState('')
  const busy = useRef(false)
  const reduced = useReducedMotion()
  async function submit(event) {
    event.preventDefault()
    if (busy.current) return
    const form = event.currentTarget
    if (!form.reportValidity()) return
    const data = new FormData(form)
    if (!String(data.get('name')).trim() || !String(data.get('message')).trim()) {
      setError('Please enter your name and a message.'); setStatus('error'); return
    }
    busy.current = true
    setStatus('sending'); setError('')
    try {
      const response = await fetch(resume.contact.endpoint, {
        method: 'POST', body: data, headers: { Accept: 'application/json' }, signal: AbortSignal.timeout(15000),
      })
      if (!response.ok) throw new Error('Submission failed')
      form.reset()
      setStatus('success')
    } catch {
      setError('Your message could not be sent. Please try again or use the email link.')
      setStatus('error')
    } finally { busy.current = false }
  }
  return <form action={resume.contact.endpoint} method="POST" onSubmit={submit} className="contact-form mt-10 rounded-xl border border-paper/20 bg-ink/85 p-5 text-left sm:p-8" aria-label="Contact form" aria-busy={status === 'sending'}>
    <div className="grid gap-5 sm:grid-cols-2">
      <label className="grid gap-2 text-sm" htmlFor="contact-name">Name<input id="contact-name" name="name" autoComplete="name" required maxLength={100} /></label>
      <label className="grid gap-2 text-sm" htmlFor="contact-email">Email<input id="contact-email" type="email" name="email" autoComplete="email" required maxLength={254} /></label>
    </div>
    <label className="mt-5 grid gap-2 text-sm" htmlFor="contact-message">Message<textarea id="contact-message" name="message" rows={5} required minLength={10} maxLength={5000} /></label>
    <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
    <div className="mt-5 flex flex-wrap items-center gap-5">
      <motion.button type="submit" disabled={status === 'sending'} whileTap={reduced ? undefined : { scale: 0.97 }} transition={{ duration: 0.2 }} className="min-h-12 rounded-full bg-acid px-6 py-3 font-mono text-sm uppercase tracking-wider text-ink disabled:opacity-60">{status === 'sending' ? 'Sending…' : 'Send message'}</motion.button>
      <div role="status" aria-live="polite" aria-atomic="true" className="min-h-6 flex-1 text-sm">
        {status === 'success' && <motion.p initial={{ opacity: 0, y: reduced ? 0 : 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }} className="text-acid">Message sent. Thank you for reaching out.</motion.p>}
        {status === 'error' && <p className="text-paper">{error}</p>}
      </div>
    </div>
  </form>
}
