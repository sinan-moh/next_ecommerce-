import './HowItWorks.css'

const STEPS = [
  {
    num: '1',
    title: 'Browse Collection',
    desc: 'Explore our curated range of premium products filtered by style, size, and occasion.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
      </svg>
    ),
  },
  {
    num: '2',
    title: 'Add to Cart',
    desc: 'Select your favourites, choose size and quantity, then add them to your secure cart.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/>
      </svg>
    ),
  },
  {
    num: '3',
    title: 'Secure Checkout',
    desc: 'Pay with UPI, cards, or wallets through our fully encrypted, safe payment gateway.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <rect x="1" y="4" width="22" height="16" rx="2" ry="2"/><line x1="1" y1="10" x2="23" y2="10"/>
      </svg>
    ),
  },
  {
    num: '4',
    title: 'Swift Delivery',
    desc: 'Your order is packed with care and delivered to your door in 2–5 business days.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <rect x="1" y="3" width="15" height="13" rx="1"/><path d="M16 8h4l3 4v4h-7V8z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>
      </svg>
    ),
  },
]

export default function HowItWorks() {
  return (
    <section className="how" id="how-it-works">
      <div className="how__header">
        <div className="how__eyebrow">
          <span className="how__eyebrow-line" />
          <span className="how__eyebrow-text">Simple Process</span>
          <span className="how__eyebrow-line" />
        </div>
        <h2 className="how__title">How It Works</h2>
      </div>

      <div className="how__steps">
        {STEPS.map((step) => (
          <div key={step.num} className="how__step">
            <div className="how__step-icon">
              {step.icon}
              <span className="how__step-num">{step.num}</span>
            </div>
            <h3 className="how__step-title">{step.title}</h3>
            <p className="how__step-desc">{step.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}