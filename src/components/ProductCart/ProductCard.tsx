// src/components/ProductCard/ProductCard.tsx
// ✅ Server Component — no 'use client' needed

import Image from 'next/image'
import Link from 'next/link'
import { Product } from '@/src/type/productType'
import AddToCartButton from '../AddToCartButton/AddToCartButton'
import './ProductCard.css'

// ── Helpers ──────────────────────────────────────────
function formatPrice(price: number): string {
  return `₹${(price * 83).toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, ',')}`
}

// ── Icons ─────────────────────────────────────────────
const StarFilled = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="11" height="11">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
)

const StarEmpty = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"
    width="11" height="11" style={{ color: 'rgba(255,255,255,0.2)' }}>
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
)

// ── Component ─────────────────────────────────────────
export default function ProductCard({ product }: { product: Product }) {
  // ── dummyjson: rating is a plain number ──
  const fullStars     = Math.floor(product.rating)              // ← was product.rating.rate
  const categoryLabel = product.category                        // ← dummyjson slug is fine directly
  const isSale        = product.discountPercentage > 0          // ← was product.price < 20
  const originalPrice = isSale
    ? product.price / (1 - product.discountPercentage / 100)    // ← actual original price
    : null
  const badge         = product.rating >= 4.5                   // ← was product.rating.rate
    ? 'Top Rated'
    : isSale ? 'Sale' : null

  return (
    <div className="pcard">

      {/* ── Image ── */}
      <Link href={`/products/${product.id}`} className="pcard__img-wrap">
        <Image
          src={product.thumbnail}                               // ← was product.image
          alt={product.title}
          fill
          sizes="(max-width:560px) 50vw, (max-width:1024px) 33vw, 25vw"
          style={{ objectFit: 'contain', padding: '24px' }}
          unoptimized
        />
        {badge && (
          <span className={`pcard__badge${isSale ? ' pcard__badge--sale' : ''}`}>
            {badge}
          </span>
        )}
        <div className="pcard__quick-add">+ Quick Add</div>
      </Link>

      {/* ── Info ── */}
      <Link href={`/products/${product.id}`} className="pcard__info">
        <span className="pcard__category">{categoryLabel}</span>

        <h3 className="pcard__name">{product.title}</h3>

        {/* Brand */}
        {product.brand && (
          <span style={{ fontSize: '11px', opacity: 0.4, letterSpacing: '0.06em' }}>
            {product.brand}
          </span>
        )}

        {/* Stars */}
        <div className="pcard__rating">
          <div className="pcard__stars">
            {[1, 2, 3, 4, 5].map((star) =>
              star <= fullStars
                ? <StarFilled key={star} />
                : <StarEmpty key={star} />
            )}
          </div>
          <span className="pcard__rate">
            {product.rating.toFixed(1)}                        
          </span>
          <span className="pcard__count">
            ({product.stock})                                  
          </span>
        </div>

        {/* Price */}
        <div className="pcard__price-row">
          <span className="pcard__price">{formatPrice(product.price)}</span>
          {originalPrice && (
            <span className="pcard__price-old">{formatPrice(originalPrice)}</span>
          )}
          {isSale && (
            <span className="pcard__discount">
              {Math.round(product.discountPercentage)}% off      {/* ← was hardcoded 23% */}
            </span>
          )}
        </div>
      </Link>

      {/* ✅ Client component */}
      <AddToCartButton product={product} />

    </div>
  )
}