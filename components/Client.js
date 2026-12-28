'use client'
import { useEffect, useState } from 'react'
import { PHONE } from '../lib/data'

// Web3Forms access keys are public by design. The env var wins if set, otherwise this key is used.
const W3F_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY || '90e49f94-6554-4235-b273-edd15bc87b2e'

export function Crest() {
  return (
    <svg className="crest" viewBox="0 0 100 100" fill="currentColor" aria-hidden="true">
      <path d="M24 48 18 16l19 17 13-25 13 25 19-17-6 32Z" />
      <text x="50" y="86" textAnchor="middle" fontSize="34" style={{ fontFamily: 'var(--royal)' }}>RV</text>
    </svg>
  )
}

export function Effects() {
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) }
    }), { threshold: 0.12 })
    document.querySelectorAll('[data-r]').forEach((el) => { el.classList.add('wait'); io.observe(el) })
    const onScroll = () => document.body.classList.toggle('scrolled', window.scrollY > 40)
    onScroll(); window.addEventListener('scroll', onScroll, { passive: true })
    return () => { io.disconnect(); window.removeEventListener('scroll', onScroll) }
  }, [])
  return null
}

export function ScrollTop() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const f = () => setShow(window.scrollY > 700)
    f(); window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])
  return (
    <button className={show ? 'top show' : 'top'} aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7" /></svg>
    </button>
  )
}

export function Nav() {
  const [open, setOpen] = useState(false)
  return (
    <header className={open ? 'nav open' : 'nav'}>
      <a href="/#top" className="logo" aria-label="Royal.villas"><Crest /><span>Royal<span className="dot">.</span>Villas</span></a>
      <button className="burger" aria-expanded={open} onClick={() => setOpen(!open)}>Menu</button>
      <nav onClick={() => setOpen(false)}>
        <a href="/#villas">Villas</a><a href="/#amenities">Amenities</a><a href="/#location">Location</a><a href="/#faq">FAQ</a>
        <a href="/#enquire" className="btn">Enquire now</a>
      </nav>
    </header>
  )
}

export function Enquiry({ project }) {
  const [status, setStatus] = useState('')
  const [sending, setSending] = useState(false)

  async function submit(e) {
    e.preventDefault()
    if (sending) return
    const form = e.target
    const d = Object.fromEntries(new FormData(form))
    if (!d.email) delete d.email

    setSending(true)
    setStatus('Sending…')
    try {
      const r = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: W3F_KEY,
          subject: project ? `New Royal Villa enquiry: ${project}` : 'New Royal Villa enquiry',
          from_name: 'Royal.villas website',
          message: `Mobile: ${d.mobile}${project ? `, Project: ${project}` : ''}${d.villa ? `, Preferred villa: ${d.villa}` : ''}`,
          ...d,
        }),
      })
      const res = await r.json()
      if (!res.success) throw new Error(res.message)
      form.reset()
      setStatus('Thank you. We will call you shortly.')
    } catch {
      setStatus(`Your enquiry was not sent. Please call ${PHONE}.`)
    } finally {
      setSending(false)
    }
  }

  return (
    <form onSubmit={submit}>
      {/* Spam trap: hidden from people, bots tend to tick it */}
      <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" style={{ display: 'none' }} />
      {project && <input type="hidden" name="project" value={project} />}
      <input name="name" autoComplete="name" placeholder="Full name" aria-label="Full name" required />
      <input name="mobile" type="tel" inputMode="numeric" autoComplete="tel-national" pattern="[0-9]{10}" title="Enter 10 digits" placeholder="10-digit mobile" aria-label="Mobile number" required />
      <input name="email" type="email" autoComplete="email" placeholder="Email (optional)" aria-label="Email" />
      <select name="villa" aria-label="Preferred villa" defaultValue="">
        <option value="" disabled>Preferred villa</option>
        {['The Regent', 'The Marquess', 'The Sovereign', 'The Imperial'].map((v) => <option key={v}>{v}</option>)}
      </select>
      <button className="btn" disabled={sending}>{sending ? 'Sending…' : 'Request a private visit'}</button>
      <p role="status">{status}</p>
    </form>
  )
}