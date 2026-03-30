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

const CATEGORY_LABELS: Record<string, string> = {
  'electronics':      'Electronics',
  'jewelery':         'Jewellery',
  "men's clothing":   "Men's Fashion",
  "women's clothing": "Women's Fashion",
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

// ── Single card — server component ───────────────────
function ProductCard({ product }: { product: Product }) {
  const fullStars     = Math.floor(product.rating.rate)
  const categoryLabel = CATEGORY_LABELS[product.category] ?? product.category
  const isSale        = product.price < 20
  const originalPrice = isSale ? product.price * 1.3 : null
  const badge         = product.rating.rate >= 4.5 ? 'Top Rated' : isSale ? 'Sale' : null

  return (
    <Link href={`/products/${product.id}`} className="product-card">

      {/* ── Image ── */}
      <div className="product-card__image-wrap">
        <Image
          src={product.image}
          alt={product.title}
          fill
          sizes="(max-width: 768px) 50vw, 25vw"
          style={{ objectFit: 'contain', padding: '20px', background: '#1a1a17' }}
          unoptimized
        />

        {/* Badge */}
        {badge && (
          <span className={`product-card__badge${isSale ? ' product-card__badge--sale' : ''}`}>
            {badge}
          </span>
        )}

        {/* Quick Add */}
        <div className="product-card__quick-add">
          + Quick Add
        </div>
      </div>

      {/* ── Info ── */}
      <div className="product-card__info">
        <span className="product-card__brand">{categoryLabel}</span>

        <h3 className="product-card__name">{product.title}</h3>

        {/* Stars */}
        <div className="product-card__rating">
          <div className="product-card__stars">
            {[1, 2, 3, 4, 5].map((star) =>
              star <= fullStars
                ? <StarFilled key={star} />
                : <StarEmpty key={star} />
            )}
          </div>
          <span className="product-card__rate">{product.rating.rate.toFixed(1)}</span>
          <span className="product-card__reviews">({product.rating.count})</span>
        </div>

        {/* Price */}
        <div className="product-card__price-row">
          <span className="product-card__price">{formatPrice(product.price)}</span>
          {originalPrice && (
            <span className="product-card__price-old">{formatPrice(originalPrice)}</span>
          )}
          {isSale && (
            <span className="product-card__discount">23% off</span>
          )}
        </div>
      </div>

    </Link>
  )
}

// ── Main section — server component ──────────────────
export default async function Products() {

  // ✅ Fetch only 8 products for homepage preview
  const products = await ProductService.getLimitedProducts(8)

  return (
    <section className="products" id="products">

      {/* ── Header ── */}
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

      {/* ── Grid ── */}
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