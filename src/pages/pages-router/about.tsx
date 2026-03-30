import Head from 'next/head'
import Link from 'next/link'
import { GetStaticProps } from 'next'
import '@/src/app/about/page.css'
import Image from 'next/image'
const VALUES = [
  {
    title: 'Sustainable Sourcing',
    text: 'Every product is ethically sourced from partners who share our commitment to people and planet. We refuse to compromise on where and how our items are made.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
      </svg>
    ),
  },
  {
    title: 'Uncompromising Quality',
    text: "From fabric to finish, every detail is inspected by our team before it reaches you. We hold ourselves to a standard most brands wouldn't dare attempt.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
      </svg>
    ),
  },
  {
    title: 'Timeless Design',
    text: 'We curate pieces that outlast trends and grow more beautiful with time. Our collections are built for the long run — in style and in substance.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/>
        <polyline points="12 6 12 12 16 14"/>
      </svg>
    ),
  },
  {
    title: 'Customer First',
    text: "Every decision we make starts with one question: is this best for our customer? From easy returns to 24/7 support, we've built trust into every touchpoint.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
      </svg>
    ),
  },
  {
    title: 'Transparent Pricing',
    text: 'No hidden fees, no inflated markups. We believe luxury should be attainable — so we price fairly and let the quality speak for itself.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
      </svg>
    ),
  },
  {
    title: 'Fast Delivery',
    text: 'Your order is packed with care and dispatched within 24 hours. We partner with premium couriers to ensure it arrives safely and on time — every time.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <rect x="1" y="3" width="15" height="13" rx="1"/>
        <path d="M16 8h4l3 4v4h-7V8z"/>
        <circle cx="5.5" cy="18.5" r="2.5"/>
        <circle cx="18.5" cy="18.5" r="2.5"/>
      </svg>
    ),
  },
]

const TEAM = [
  { name: 'Arjun Mehta',     role: 'Founder & CEO',        initials: 'AM' },
  { name: 'Priya Nair',      role: 'Head of Design',       initials: 'PN' },
  { name: 'Rohan Sharma',    role: 'Product Curator',      initials: 'RS' },
  { name: 'Ananya Krishnan', role: 'Customer Experience',  initials: 'AK' },
]

// ── SSG — page is fully static, no data needed ──
export const getStaticProps: GetStaticProps = async () => {
  return { props: {} }
}

export default function AboutPage() {
  return (
    <>
      <Head>
        <title>About Us | Luxe Nova</title>
        <meta name="description" content="Learn about Luxe Nova — our story, values, and the team behind the brand." />
      </Head>

      <div className="about-page">

        {/* ── Hero ── */}
        <section className="about-hero">
          <div className="about-hero__watermark">LUXE</div>
          <div className="about-hero__content">
            <div className="about-hero__eyebrow">
              <span className="about-hero__eyebrow-line" />
              <span className="about-hero__eyebrow-text">Est. 2017</span>
            </div>
            <h1 className="about-hero__title">
              We Don&apos;t Just<br />
              Sell — We <em>Curate</em>
            </h1>
            <p className="about-hero__subtitle">
              Luxe Nova was born from a singular belief — that luxury should
              feel personal, not distant. Every piece in our collection is
              handpicked by obsessives who refuse to settle for ordinary.
            </p>
          </div>
          <div className="about-hero__stats">
            <div className="about-stat">
              <span className="about-stat__number">8+</span>
              <span className="about-stat__label">Years of Excellence</span>
            </div>
            <div className="about-stat">
              <span className="about-stat__number">12K</span>
              <span className="about-stat__label">Happy Customers</span>
            </div>
            <div className="about-stat">
              <span className="about-stat__number">340+</span>
              <span className="about-stat__label">Premium Products</span>
            </div>
            <div className="about-stat">
              <span className="about-stat__number">98%</span>
              <span className="about-stat__label">Satisfaction Rate</span>
            </div>
          </div>
        </section>

        {/* ── Story ── */}
        <section className="about-story">
         
          <div className="about-story__img" style={{ position: 'relative', minHeight: '400px' }}>
  <Image
    src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80"
    alt="Luxe Nova Atelier"
    fill
    style={{ objectFit: 'cover' }}
    unoptimized
  />
</div>
        
          <div className="about-story__content">
            <div className="about-story__eyebrow">
              <span className="about-story__eyebrow-line" />
              <span className="about-story__eyebrow-text">Our Story</span>
            </div>
            <h2 className="about-story__title">
              Crafted with <em>Passion</em>,<br />Worn with Pride
            </h2>
            <p className="about-story__text">
              It started in a small studio in Mumbai with three friends who
              were tired of choosing between quality and affordability.
            </p>
            <p className="about-story__text">
              Today, Luxe Nova is a curated destination for premium fashion
              and accessories, trusted by thousands across India.
            </p>
            <p className="about-story__text">
              Every item you see has passed through the hands of someone who
              genuinely cares — and that makes all the difference.
            </p>
          </div>
        </section>

        {/* ── Values ── */}
        <section className="about-values">
          <div className="about-values__header">
            <div className="about-values__eyebrow">
              <span className="about-values__eyebrow-line" />
              <span className="about-values__eyebrow-text">What We Stand For</span>
              <span className="about-values__eyebrow-line" />
            </div>
            <h2 className="about-values__title">Our Values</h2>
          </div>
          <div className="about-values__grid">
            {VALUES.map((v) => (
              <div key={v.title} className="about-value-card">
                <div className="about-value-card__icon">{v.icon}</div>
                <h3 className="about-value-card__title">{v.title}</h3>
                <p className="about-value-card__text">{v.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── Team ── */}
        <section className="about-team">
          <div className="about-team__header">
            <div className="about-team__eyebrow">
              <span className="about-team__eyebrow-line" />
              <span className="about-team__eyebrow-text">The People Behind It</span>
              <span className="about-team__eyebrow-line" />
            </div>
            <h2 className="about-team__title">Meet the Team</h2>
          </div>
          <div className="about-team__grid">
            {TEAM.map((member) => (
              <div key={member.name} className="team-card">
                <div className="team-card__img">
                  <div className="team-card__avatar">{member.initials}</div>
                </div>
                <div className="team-card__info">
                  <div className="team-card__name">{member.name}</div>
                  <div className="team-card__role">{member.role}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── CTA ── */}
        <section className="about-cta">
          <div className="about-cta__watermark">SHOP NOW</div>
          <h2 className="about-cta__title">
            Ready to Experience<br /><em>Luxe Nova</em>?
          </h2>
          <p className="about-cta__text">
            Browse our curated collection and discover pieces that were made
            to last — in quality, in style, and in your wardrobe.
          </p>
          <Link href="/pages-router/products" className="about-cta__btn">
            Shop the Collection →
          </Link>
        </section>

      </div>
    </>
  )
}