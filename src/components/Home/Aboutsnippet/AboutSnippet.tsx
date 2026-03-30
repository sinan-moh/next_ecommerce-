import Link from 'next/link'
import Image from 'next/image'
import './AboutSnippet.css'

export default function AboutSnippet() {
  return (
    <section className="about" id="about">
      {/* ── Left: Image collage ── */}
      <div className="about__visuals">
        <div className="about__img-main">
          <Image
            src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=700&q=80"
            alt="Luxe Nova craftsmanship"
            fill
            sizes="(max-width: 1024px) 100vw, 40vw"
            style={{ objectFit: 'cover' }}
          />
        </div>

        <div className="about__img-accent">
          <Image
            src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=500&q=80"
            alt="Luxe Nova atelier"
            fill
            sizes="(max-width: 1024px) 50vw, 25vw"
            style={{ objectFit: 'cover' }}
          />
        </div>

        <div className="about__stat-card">
          <div className="about__stat-number">8+</div>
          <div className="about__stat-label">Years of Excellence</div>
        </div>
      </div>

      {/* ── Right: Content ── */}
      <div className="about__content">
        <div className="about__eyebrow">
          <span className="about__eyebrow-line" />
          <span className="about__eyebrow-text">Our Story</span>
        </div>

        <h2 className="about__title">
          Crafted with<br />
          <em>Passion</em>, Worn<br />
          with Pride
        </h2>

        <div className="about__body">
          <p>
            Luxe Nova was born from a singular belief — that luxury should feel
            personal, not distant. Since 2017, we have curated a world where
            premium craftsmanship meets modern sensibility.
          </p>
          <p>
            Every piece in our collection is handpicked by our team of style
            experts, sourced from artisans who share our obsession with quality
            and detail.
          </p>
        </div>

        <div className="about__values">
          <div className="about__value">
            <span className="about__value-dot" />
            <p className="about__value-text">
              <strong>Sustainable Sourcing</strong> — We partner only with ethical
              suppliers who respect people and the planet.
            </p>
          </div>
          <div className="about__value">
            <span className="about__value-dot" />
            <p className="about__value-text">
              <strong>Uncompromising Quality</strong> — Every stitch, every finish
              is inspected before it reaches you.
            </p>
          </div>
          <div className="about__value">
            <span className="about__value-dot" />
            <p className="about__value-text">
              <strong>Timeless Design</strong> — We celebrate pieces that outlast
              trends and grow more beautiful with time.
            </p>
          </div>
        </div>

        <Link href="/about" className="about__cta">
          Discover Our Story →
        </Link>
      </div>
    </section>
  )
}