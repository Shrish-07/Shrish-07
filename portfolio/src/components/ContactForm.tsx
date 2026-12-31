'use client'

import { useState, type FormEvent, type ReactNode } from 'react'
import styles from '@/app/projects/folio.module.css'

type Status = 'idle' | 'sending' | 'success' | 'error'

export default function ContactForm({ children }: { children: ReactNode }) {
  const [status, setStatus] = useState<Status>('idle')

  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (status === 'sending') return
    const form = event.currentTarget
    setStatus('sending')
    try {
      const response = await fetch(form.action, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      })
      const result = await response.json()
      if (response.ok && result.success === true) {
        form.reset()
        setStatus('success')
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <form
      className={styles.form}
      action="https://api.web3forms.com/submit"
      method="post"
      aria-label="Contact form"
      onSubmit={send}
    >
      {children}
      <input type="hidden" name="subject" value="New message from the portfolio contact form" />
      <input type="hidden" name="from_name" value="Portfolio visitor" />
      <input type="checkbox" name="botcheck" hidden tabIndex={-1} autoComplete="off" />
      <label>
        Name
        <input name="name" autoComplete="name" required maxLength={120} readOnly={status === 'sending'} />
      </label>
      <label>
        Your email
        <input name="email" type="email" autoComplete="email" required maxLength={200} readOnly={status === 'sending'} />
      </label>
      <label>
        Message
        <textarea name="message" required maxLength={5000} rows={6} readOnly={status === 'sending'} />
      </label>
      <button className="btn btn-primary" type="submit" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending…' : 'Send message'}
      </button>
      <p role="status">
        {status === 'success' && 'Message sent.'}
        {status === 'error' && 'Your message could not be sent. Please try again or contact me on LinkedIn.'}
      </p>
    </form>
  )
}
