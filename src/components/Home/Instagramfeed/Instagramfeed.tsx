import Image from 'next/image'
import './InstagramFeed.css'

const POSTS = [
  { id: 1, image: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=400&q=80', likes: '2.4k' },
  { id: 2, image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&q=80', likes: '1.8k' },
  { id: 3, image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=400&q=80', likes: '3.1k' },
  { id: 4, image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80', likes: '2.9k' },
  { id: 5, image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&q=80', likes: '1.5k' },
  { id: 6, image: 'https://images.unsplash.com/photo-1523359346063-d879354c0ea5?w=400&q=80', likes: '4.2k' },
]

const InstagramIcon = () => (
  <svg className="ig-tile__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
  </svg>
)

const HeartIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
  </svg>
)

export default function InstagramFeed() {
  return (
    <section className="instagram" id="instagram">
      <div className="instagram__header">
        <div className="instagram__eyebrow">
          <span className="instagram__eyebrow-line" />
          <span className="instagram__eyebrow-text">Follow Our World</span>
          <span className="instagram__eyebrow-line" />
        </div>
        <h2 className="instagram__title">Style in the Wild</h2>
        <p className="instagram__handle">
          Follow us at{' '}
          <a href="https://instagram.com/luxenova" target="_blank" rel="noopener noreferrer">
            @luxenova
          </a>
        </p>
      </div>

      <div className="instagram__grid">
        {POSTS.map((post) => (
          <a
            key={post.id}
            href="https://instagram.com/luxenova"
            target="_blank"
            rel="noopener noreferrer"
            className="ig-tile"
            aria-label={`Instagram post — ${post.likes} likes`}
          >
            <Image
              src={post.image}
              alt="Luxe Nova Instagram"
              fill
              sizes="(max-width: 480px) 50vw, (max-width: 900px) 33vw, 16vw"
              style={{ objectFit: 'cover' }}
            />
            <div className="ig-tile__overlay">
              <InstagramIcon />
              <span className="ig-tile__likes">♥ {post.likes}</span>
            </div>
          </a>
        ))}
      </div>

      <div className="instagram__cta-wrap">
        <a
          href="https://instagram.com/luxenova"
          target="_blank"
          rel="noopener noreferrer"
          className="instagram__cta"
        >
          <InstagramIcon />
          Follow @luxenova
        </a>
      </div>
    </section>
  )
}