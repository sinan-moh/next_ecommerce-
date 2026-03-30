import Link from 'next/link'
import Image from 'next/image'
import './Hero.css'

export default function Hero() {
  return (
    <section className="hero" id="home">
      {/* Background decorative lines */}
      <div className="hero__bg">
        <div className="hero__bg-line" />
        <div className="hero__bg-line" />
        <div className="hero__bg-line" />
        <div className="hero__bg-line" />
      </div>
      <div className="hero__glow" />

      <div className="hero__inner">
        {/* ── Left Content ── */}
        <div className="hero__content">
          <div className="hero__eyebrow">
            <span className="hero__eyebrow-line" />
            <span className="hero__eyebrow-text">New Collection 2025</span>
          </div>

          <h1 className="hero__headline">
            Wear the <em>Art</em><br />
            of Living<br />
            Luxuriously
          </h1>

          <p className="hero__subtext">
            Curated premium pieces crafted for those who refuse to
            compromise. Each item tells a story of impeccable taste
            and timeless elegance.
          </p>

          <div className="hero__actions">
            <Link href="/products" className="hero__cta-primary">
              Shop Collection
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
            <Link href="#about" className="hero__cta-secondary">
              Our Story
            </Link>
          </div>

          <div className="hero__stats">
            <div>
              <div className="hero__stat-value">12K+</div>
              <div className="hero__stat-label">Happy Clients</div>
            </div>
            <div>
              <div className="hero__stat-value">340+</div>
              <div className="hero__stat-label">Premium Products</div>
            </div>
            <div>
              <div className="hero__stat-value">98%</div>
              <div className="hero__stat-label">Satisfaction Rate</div>
            </div>
          </div>
        </div>

        {/* ── Right Visual ── */}
        <div className="hero__visual">
          <div className="hero__img-frame">
            {/* Replace src with your actual hero image */}
            <Image
              src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&q=80"
              alt="Luxe Nova Premium Collection"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              style={{ objectFit: 'cover', objectPosition: 'center top' }}
            />
          </div>

          {/* Corner accents */}
          <span className="hero__corner hero__corner--tl" />
          <span className="hero__corner hero__corner--tr" />
          <span className="hero__corner hero__corner--bl" />
          <span className="hero__corner hero__corner--br" />

          {/* Floating badge */}
          <div className="hero__badge">
            <span className="hero__badge-dot" />
            <div>
              <span className="hero__badge-count">New In</span>
              <span className="hero__badge-text">48 items this week</span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="hero__scroll">
        <span className="hero__scroll-text">Scroll</span>
        <div className="hero__scroll-bar" />
      </div>
    </section>
  )
}