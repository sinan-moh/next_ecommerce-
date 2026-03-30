'use client'
import { useState } from 'react'
import './Newsletter.css'

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return
    setLoading(true)
    // Simulate API call — replace with your actual newsletter API
    setTimeout(() => {
      setSubmitted(true)
      setLoading(false)
    }, 1000)
  }

  return (
    <section className="newsletter" id="newsletter">
      <div className="newsletter__watermark">LUXE NOVA</div>

      <div className="newsletter__inner">
        <div className="newsletter__eyebrow">
          <span className="newsletter__eyebrow-line" />
          <span className="newsletter__eyebrow-text">Stay in the Loop</span>
          <span className="newsletter__eyebrow-line" />
        </div>

        <h2 className="newsletter__title">
          Exclusive Offers,<br />
          <em>Delivered</em> to You
        </h2>

        <p className="newsletter__subtitle">
          Subscribe to our newsletter and be the first to know about new
          arrivals, private sales, and style inspiration from Luxe Nova.
        </p>

        <div className="newsletter__offer">
          <span className="newsletter__offer-dot" />
          <span className="newsletter__offer-text">Get 10% off your first order</span>
        </div>

        {submitted ? (
          <div className="newsletter__success">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>
            </svg>
            Welcome to Luxe Nova — check your inbox for your discount!
          </div>
        ) : (
          <form className="newsletter__form" onSubmit={handleSubmit}>
            <input
              type="email"
              className="newsletter__input"
              placeholder="Your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              aria-label="Email address"
            />
            <button
              type="submit"
              className="newsletter__btn"
              disabled={loading}
            >
              {loading ? 'Subscribing…' : 'Subscribe'}
            </button>
          </form>
        )}

        <p className="newsletter__privacy">
          No spam, ever. Unsubscribe anytime. By subscribing you agree to our Privacy Policy.
        </p>
      </div>
    </section>
  )
}