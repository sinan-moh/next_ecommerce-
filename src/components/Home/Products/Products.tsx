// src/components/Home/Products/Products.tsx

import Link from 'next/link'
import Image from 'next/image'
import { ProductService } from '@/src/service/ProductService'
import { Product } from '@/src/type/productType'
import './Products.css'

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
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="11" height="11"
    style={{ color: 'rgba(255,255,255,0.2)' }}>
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
)

// ── Single card ───────────────────────────────────────
function ProductCard({ product }: { product: Product }) {
  const fullStars     = Math.floor(product.rating)              // ← was product.rating.rate
  const categoryLabel = product.category                        // ← removed CATEGORY_LABELS
  const isSale        = product.discountPercentage > 0          // ← was product.price < 20
  const originalPrice = isSale
    ? product.price / (1 - product.discountPercentage / 100)    // ← actual original price
    : null
  const badge         = product.rating >= 4.5                   // ← was product.rating.rate
    ? 'Top Rated'
    : isSale ? 'Sale' : null

  return (
    <Link href={`/products/${product.id}`} className="product-card">

      {/* ── Image ── */}
      <div className="product-card__image-wrap">
        <Image
          src={product.thumbnail}                               // ← was product.image
          alt={product.title}
          fill
          sizes="(max-width: 768px) 50vw, 25vw"
          style={{ objectFit: 'contain', padding: '20px', background: '#1a1a17' }}
          unoptimized
        />
        {badge && (
          <span className={`product-card__badge${isSale ? ' product-card__badge--sale' : ''}`}>
            {badge}
          </span>
        )}
        <div className="product-card__quick-add">+ Quick Add</div>
      </div>

      {/* ── Info ── */}
      <div className="product-card__info">
        <span className="product-card__brand">{categoryLabel}</span>

        <h3 className="product-card__name">{product.title}</h3>

        {/* Brand — new in dummyjson */}
        {product.brand && (
          <span style={{ fontSize: '11px', opacity: 0.4, letterSpacing: '0.06em' }}>
            {product.brand}
          </span>
        )}

        {/* Stars */}
        <div className="product-card__rating">
          <div className="product-card__stars">
            {[1, 2, 3, 4, 5].map((star) =>
              star <= fullStars
                ? <StarFilled key={star} />
                : <StarEmpty key={star} />
            )}
          </div>
          <span className="product-card__rate">
            {product.rating.toFixed(1)}                         {/* ← was product.rating.rate */}
          </span>
          <span className="product-card__reviews">
            ({product.stock})                                   {/* ← was product.rating.count */}
          </span>
        </div>

        {/* Price */}
        <div className="product-card__price-row">
          <span className="product-card__price">{formatPrice(product.price)}</span>
          {originalPrice && (
            <span className="product-card__price-old">{formatPrice(originalPrice)}</span>
          )}
          {isSale && (
            <span className="product-card__discount">
              {Math.round(product.discountPercentage)}% off      {/* ← was hardcoded 23% */}
            </span>
          )}
        </div>
      </div>

    </Link>
  )
}

// ── Main section ──────────────────────────────────────
export default async function Products() {
  const products = await ProductService.getLimitedProducts(8)

  return (
    <section className="products" id="products">

      <div className="products__header">
        <div>
          <div className="products__eyebrow">
            <span className="products__eyebrow-line" />
            <span className="products__eyebrow-text">Just Arrived</span>
          </div>
          <h2 className="products__title">New Arrivals</h2>
        </div>
        <Link href="/products" className="products__view-all">
          View All Products →
        </Link>
      </div>

      {products.length === 0 ? (
        <div className="products__error">
          Could not load products. Please try again later.
        </div>
      ) : (
        <div className="products__grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}

    </section>
  )
}