import Image from 'next/image'
import './Testimonials.css'

const REVIEWS = [
  {
    id: 1,
    quote: 'The Ivory Organza Gown was absolutely breathtaking. The quality exceeded every expectation — I felt like royalty at my sister\'s wedding.',
    name: 'Priya Menon',
    meta: 'Mumbai · Verified Buyer',
    tag: 'Top Review',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80',
    rating: 5,
    featured: true,
  },
  {
    id: 2,
    quote: 'Fast delivery, stunning packaging, and the cashmere coat is even more beautiful in person. Luxe Nova has a customer for life.',
    name: 'Arjun Sharma',
    meta: 'Delhi · Verified Buyer',
    tag: 'Verified',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80',
    rating: 5,
    featured: false,
  },
  {
    id: 3,
    quote: 'I\'ve shopped luxury online for years. Luxe Nova is the first brand that truly delivers on the promise of premium — every single time.',
    name: 'Ananya Krishnan',
    meta: 'Bangalore · Verified Buyer',
    tag: 'Loyal Customer',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80',
    rating: 5,
    featured: false,
  },
]

const StarIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
)

export default function Testimonials() {
  return (
    <section className="testimonials" id="testimonials">
      <div className="testimonials__header">
        <div className="testimonials__eyebrow">
          <span className="testimonials__eyebrow-line" />
          <span className="testimonials__eyebrow-text">What Clients Say</span>
          <span className="testimonials__eyebrow-line" />
        </div>
        <h2 className="testimonials__title">Loved by Thousands</h2>
      </div>

      <div className="testimonials__grid">
        {REVIEWS.map((review) => (
          <div
            key={review.id}
            className={`tcard${review.featured ? ' tcard--featured' : ''}`}
          >
            <div className="tcard__stars">
              {[...Array(review.rating)].map((_, i) => (
                <StarIcon key={i} />
              ))}
            </div>

            <p className="tcard__quote">{review.quote}</p>

            <div className="tcard__divider" />

            <div className="tcard__author">
              <div className="tcard__avatar">
                <Image
                  src={review.avatar}
                  alt={review.name}
                  fill
                  sizes="44px"
                  style={{ objectFit: 'cover' }}
                />
              </div>
              <div className="tcard__info">
                <div className="tcard__name">{review.name}</div>
                <div className="tcard__meta">{review.meta}</div>
              </div>
              <span className="tcard__tag">{review.tag}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}