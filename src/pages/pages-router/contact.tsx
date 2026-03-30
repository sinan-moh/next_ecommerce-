import { useState } from 'react'
import Head from 'next/head'
import Link from 'next/link'
import { GetStaticProps } from 'next'
import '@/src/app/contact/page.css' // Scoped CSS for Contact page

const FAQS = [
  { q: 'How long does delivery take?',      a: 'Standard delivery takes 3–5 business days. Express delivery (1–2 days) is available at checkout for most pin codes.' },
  { q: 'What is your return policy?',       a: 'We offer hassle-free returns within 30 days of delivery. Items must be unused and in original packaging.' },
  { q: 'Is online payment secure?',         a: 'Absolutely. We use 256-bit SSL encryption and partner with trusted payment gateways. Your data is never stored.' },
  { q: 'Do you ship internationally?',      a: 'Currently we ship across all major cities in India. International shipping is coming soon — join our newsletter for updates.' },
  { q: 'How do I track my order?',          a: "Once your order is shipped, you'll receive a tracking link via email and SMS." },
  { q: 'Can I change or cancel my order?',  a: "Orders can be modified or cancelled within 2 hours of placement. After that, please contact support and we'll do our best." },
]

const FacebookIcon  = () => (<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>)
const InstagramIcon = () => (<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>)
const TwitterIcon   = () => (<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>)

// ── SSG — static page, form handled client-side ──
export const getStaticProps: GetStaticProps = async () => {
  return { props: {} }
}

export default function ContactPage() {
  const [form, setForm]         = useState({ name: '', email: '', subject: '', message: '' })
  const [loading, setLoading]   = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  // Pages Router: calls /api/contact route handler
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      setSubmitted(true)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <Head>
        <title>Contact Us | Luxe Nova</title>
        <meta name="description" content="Get in touch with the Luxe Nova team." />
      </Head>

      <div className="contact-page">

        {/* ── Header ── */}
        <div className="contact-page__header">
          <div className="contact-page__watermark">CONTACT</div>
          <div className="contact-page__breadcrumb">
            <Link href="/pages-router">Home</Link>
            <span>/</span>
            <span>Contact Us</span>
          </div>
          <div className="contact-page__eyebrow">
            <span className="contact-page__eyebrow-line" />
            <span className="contact-page__eyebrow-text">Get in Touch</span>
          </div>
          <h1 className="contact-page__title">
            We&apos;d Love to<br /><em>Hear from You</em>
          </h1>
          <p className="contact-page__subtitle">
            Have a question, feedback, or just want to say hello? Our team
            is here and ready to help — usually within a few hours.
          </p>
        </div>

        {/* ── Body ── */}
        <div className="contact-page__body">

          {/* ── Left: Info ── */}
          <div className="contact-info">
            <div>
              <h2 className="contact-info__title">Contact Information</h2>
              <p className="contact-info__text">
                Reach us through any of the channels below. For order-related
                queries, please have your order ID ready for faster assistance.
              </p>
            </div>
            <div className="contact-cards">
              <div className="contact-card">
                <div className="contact-card__icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.86 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.77 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 17z"/>
                  </svg>
                </div>
                <div className="contact-card__content">
                  <div className="contact-card__label">Phone</div>
                  <div className="contact-card__value">+91 98765 43210</div>
                  <div className="contact-card__sub">Mon–Sat, 9am – 7pm IST</div>
                </div>
              </div>
              <div className="contact-card">
                <div className="contact-card__icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                    <polyline points="22,6 12,13 2,6"/>
                  </svg>
                </div>
                <div className="contact-card__content">
                  <div className="contact-card__label">Email</div>
                  <div className="contact-card__value">support@luxenova.com</div>
                  <div className="contact-card__sub">We reply within 4 hours</div>
                </div>
              </div>
              <div className="contact-card">
                <div className="contact-card__icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                    <circle cx="12" cy="10" r="3"/>
                  </svg>
                </div>
                <div className="contact-card__content">
                  <div className="contact-card__label">Office</div>
                  <div className="contact-card__value">Mumbai, Maharashtra</div>
                  <div className="contact-card__sub">India — 400 001</div>
                </div>
              </div>
            </div>
            <div className="contact-social">
              <div className="contact-social__title">Follow Us</div>
              <div className="contact-social__links">
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="contact-social__link" aria-label="Instagram"><InstagramIcon /></a>
                <a href="https://facebook.com"  target="_blank" rel="noopener noreferrer" className="contact-social__link" aria-label="Facebook"><FacebookIcon /></a>
                <a href="https://twitter.com"   target="_blank" rel="noopener noreferrer" className="contact-social__link" aria-label="Twitter"><TwitterIcon /></a>
              </div>
            </div>
          </div>

          {/* ── Right: Form ── */}
          <div className="contact-form-wrap">
            <h2 className="contact-form__title">Send a Message</h2>

            {submitted ? (
              <div className="contact-form__success">
                <svg className="contact-form__success-icon" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                  <polyline points="22 4 12 14.01 9 11.01"/>
                </svg>
                <h3 className="contact-form__success-title">Message Sent!</h3>
                <p className="contact-form__success-text">
                  Thank you for reaching out. We&apos;ll get back to you at{' '}
                  <strong>{form.email}</strong> within a few hours.
                </p>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="contact-form__row">
                  <div className="contact-form__field">
                    <label className="contact-form__label">Full Name</label>
                    <input className="contact-form__input" type="text" name="name"
                      placeholder="Your name" value={form.name} onChange={handleChange} required />
                  </div>
                  <div className="contact-form__field">
                    <label className="contact-form__label">Email Address</label>
                    <input className="contact-form__input" type="email" name="email"
                      placeholder="your@email.com" value={form.email} onChange={handleChange} required />
                  </div>
                </div>
                <div className="contact-form__field">
                  <label className="contact-form__label">Subject</label>
                  <select className="contact-form__select" name="subject"
                    value={form.subject} onChange={handleChange} required>
                    <option value="">Select a topic</option>
                    <option value="order">Order Inquiry</option>
                    <option value="return">Return / Refund</option>
                    <option value="product">Product Question</option>
                    <option value="shipping">Shipping & Delivery</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div className="contact-form__field">
                  <label className="contact-form__label">Message</label>
                  <textarea className="contact-form__textarea" name="message"
                    placeholder="Tell us how we can help…" value={form.message}
                    onChange={handleChange} required />
                </div>
                <button type="submit" className="contact-form__submit" disabled={loading}>
                  {loading ? 'Sending…' : 'Send Message →'}
                </button>
              </form>
            )}
          </div>
        </div>

        {/* ── FAQ ── */}
        <section className="contact-faq">
          <div className="contact-faq__header">
            <div className="contact-faq__eyebrow">
              <span className="contact-faq__eyebrow-line" />
              <span className="contact-faq__eyebrow-text">Quick Answers</span>
              <span className="contact-faq__eyebrow-line" />
            </div>
            <h2 className="contact-faq__title">Frequently Asked Questions</h2>
          </div>
          <div className="contact-faq__grid">
            {FAQS.map((faq) => (
              <div key={faq.q} className="faq-item">
                <div className="faq-item__q">{faq.q}</div>
                <div className="faq-item__a">{faq.a}</div>
              </div>
            ))}
          </div>
        </section>

      </div>
    </>
  )
}