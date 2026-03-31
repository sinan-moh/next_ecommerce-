// src/components/Home/BestSellers/BestSellers.tsx

import Link from 'next/link'
import Image from 'next/image'
import { ProductService } from '@/src/service/ProductService'
import { Product } from '@/src/type/productType'
import './Bestsellers.css'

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

export default async function BestSellers() {

  const allProducts = await ProductService.getProducts()

  // Sort by highest rating → top 5
  // dummyjson: rating is a plain number, not { rate, count }
  const topProducts: Product[] = [...allProducts]
    .sort((a, b) => b.rating - a.rating)           // ← was b.rating.rate - a.rating.rate
    .slice(0, 5)

  return (
    <section className="bestsellers" id="bestsellers">

      {/* ── Header ── */}
      <div className="bestsellers__header">
        <div>
          <div className="bestsellers__eyebrow">
            <span className="bestsellers__eyebrow-line" />
            <span className="bestsellers__eyebrow-text">Customer Favourites</span>
          </div>
          <h2 className="bestsellers__title">Best Sellers</h2>
        </div>
        <Link href="/products" className="bestsellers__link">
          View All →
        </Link>
      </div>

      {/* ── List ── */}
      <div className="bestsellers__list">
        {topProducts.map((product, index) => {
          const fullStars = Math.floor(product.rating)   // ← was product.rating.rate
          const rank      = String(index + 1).padStart(2, '0')

          return (
            <div key={product.id} className="bs-item">

              <Link href={`/products/${product.id}`} className="bs-item__image">
                <Image
                  src={product.thumbnail}                // ← was product.image
                  alt={product.title}
                  fill
                  sizes="80px"
                  style={{ objectFit: 'contain', padding: '8px' }}
                  unoptimized
                />
              </Link>

              <Link href={`/products/${product.id}`} className="bs-item__info">
                <span className="bs-item__rank">#{rank}</span>
                <h3 className="bs-item__name">{product.title}</h3>
                <div className="bs-item__rating">
                  <div className="bs-item__stars">
                    {[1, 2, 3, 4, 5].map((star) =>
                      star <= fullStars
                        ? <StarFilled key={star} />
                        : <StarEmpty key={star} />
                    )}
                  </div>
                  <span className="bs-item__rate">
                    {product.rating.toFixed(1)}          {/* ← was product.rating.rate.toFixed(1) */}
                  </span>
                  <span className="bs-item__reviews">
                    ({product.stock})                    {/* ← was product.rating.count */}
                  </span>
                </div>
              </Link>

              <div className="bs-item__right">
                <span className="bs-item__price">{formatPrice(product.price)}</span>
                <Link href={`/products/${product.id}`} className="bs-item__add">
                  View Product
                </Link>
              </div>

            </div>
          )
        })}
      </div>

    </section>
  )
}