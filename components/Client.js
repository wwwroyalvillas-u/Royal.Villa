'use client'
import { useEffect, useState } from 'react'
import { PHONE, WA } from '../lib/data'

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
      <a href="#top" className="logo" aria-label="Royal.villa"><Crest /><span>Royal<span className="dot">.</span>villa</span></a>
      <button className="burger" aria-expanded={open} onClick={() => setOpen(!open)}>Menu</button>
      <nav onClick={() => setOpen(false)}>
        <a href="#villas">Villas</a><a href="#amenities">Amenities</a><a href="#location">Location</a><a href="#faq">FAQ</a>
        <a href="#enquire" className="btn">Enquire now</a>
      </nav>
    </header>
  )
}

export function Enquiry() {
  const [status, setStatus] = useState('')
  async function submit(e) {
    e.preventDefault()
    const d = Object.fromEntries(new FormData(e.target))
    const key = process.env.NEXT_PUBLIC_WEB3FORMS_KEY
    if (!key) {
      window.location.assign(WA + encodeURIComponent(` Name: ${d.name}, Mobile: ${d.mobile}, Villa: ${d.villa}`))
      return
    }
    setStatus('Sending…')
    try {
      const r = await fetch('https://api.web3forms.com/submit', { method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ access_key: key, subject: 'New Royal Villa enquiry', ...d }) })
      if (!(await r.json()).success) throw new Error()
      e.target.reset(); setStatus('Thank you. We will call you shortly.')
    } catch { setStatus(`Your enquiry was not sent. Please call ${PHONE}.`) }
  }
  return (
    <form onSubmit={submit}>
      <input name="name" autoComplete="name" placeholder="Full name" aria-label="Full name" required />
      <input name="mobile" type="tel" inputMode="numeric" autoComplete="tel-national" pattern="[0-9]{10}" title="Enter 10 digits" placeholder="10-digit mobile" aria-label="Mobile number" required />
      <input name="email" type="email" autoComplete="email" placeholder="Email (optional)" aria-label="Email" />
      <select name="villa" aria-label="Preferred villa" defaultValue="">
        <option value="" disabled>Preferred villa</option>
        {['The Regent', 'The Marquess', 'The Sovereign', 'The Imperial'].map((v) => <option key={v}>{v}</option>)}
      </select>
      <button className="btn">Request a private visit</button>
      <p role="status">{status}</p>
    </form>
  )
}