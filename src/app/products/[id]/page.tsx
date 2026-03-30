// src/app/products/[id]/page.tsx

import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ProductService } from '@/src/service/ProductService'
import { Product } from '@/src/type/productType'
import AddToCartButton from '@/src/components/AddToCartButton/AddToCartButton'
import './productDetails.css'

export async function generateStaticParams() {
  const products: Product[] = await ProductService.getProducts()
  return products.map((p) => ({ id: String(p.id) }))
}

interface Props {
  params: Promise<{ id: string }>
}

const CATEGORY_LABELS: Record<string, string> = {
  'electronics':      'Electronics',
  'jewelery':         'Jewellery',
  "men's clothing":   "Men's Fashion",
  "women's clothing": "Women's Fashion",
}

function formatPrice(price: number): string {
  return `₹${(price * 83).toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, ',')}`
}

const StarFilled = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
)

const StarEmpty = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"
    width="16" height="16" style={{ color: 'rgba(255,255,255,0.15)' }}>
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
)

export default async function ProductDetailPage({ params }: Props) {
  const resolvedParams = await params
  const id = parseInt(resolvedParams.id, 10)

  if (isNaN(id) || id <= 0) notFound()

  const product = await ProductService.getProductById(id)
  if (!product) notFound()

  const fullStars     = Math.floor(product.rating.rate)
  const categoryLabel = CATEGORY_LABELS[product.category] ?? product.category
  const isSale        = product.price < 20
  const originalPrice = isSale ? product.price * 1.3 : null
  const discountPct   = isSale ? Math.round((0.3 / 1.3) * 100) : null

  return (
    <div className="pdp">

      {/* ── Breadcrumb ── */}
      <div className="pdp__breadcrumb">
        <Link href="/">Home</Link>
        <span>/</span>
        <Link href="/products">Products</Link>
        <span>/</span>
        <span>{categoryLabel}</span>
      </div>

      <div className="pdp__body">

        {/* ── Left: Image ── */}
        <div className="pdp__img-wrap">
          <Image
            src={product.image}
            alt={product.title}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
            style={{ objectFit: 'contain', padding: '40px' }}
            unoptimized
          />
          {product.rating.rate >= 4.5 && (
            <span className="pdp__badge">Top Rated</span>
          )}
          {isSale && (
            <span className="pdp__badge pdp__badge--sale">Sale</span>
          )}
        </div>

        {/* ── Right: Info ── */}
        <div className="pdp__info">

          <span className="pdp__category">{categoryLabel}</span>
          <h1 className="pdp__title">{product.title}</h1>

          {/* Rating */}
          <div className="pdp__rating">
            <div className="pdp__stars">
              {[1, 2, 3, 4, 5].map((star) =>
                star <= fullStars
                  ? <StarFilled key={star} />
                  : <StarEmpty key={star} />
              )}
            </div>
            <span className="pdp__rate">{product.rating.rate.toFixed(1)}</span>
            <span className="pdp__count">({product.rating.count} reviews)</span>
          </div>

          {/* Price */}
          <div className="pdp__price-row">
            <span className="pdp__price">{formatPrice(product.price)}</span>
            {originalPrice && (
              <span className="pdp__price-old">{formatPrice(originalPrice)}</span>
            )}
            {discountPct && (
              <span className="pdp__discount">{discountPct}% off</span>
            )}
          </div>

          <div className="pdp__divider" />

          <p className="pdp__description">{product.description}</p>

          <div className="pdp__divider" />

          {/* ── Actions ── */}
          <div className="pdp__actions">

            {/* ✅ Client component — handles useCart() + onClick */}
            <AddToCartButton product={product} variant="detail" />

            {/* Wishlist button */}
            <button className="pdp__btn-wish" aria-label="Add to wishlist">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="1.5"
                strokeLinecap="round" strokeLinejoin="round">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
              </svg>
            </button>
          </div>

          {/* Meta */}
          <div className="pdp__meta">
            <div className="pdp__meta-row">
              <span className="pdp__meta-label">Category</span>
              <span className="pdp__meta-value">{categoryLabel}</span>
            </div>
            <div className="pdp__meta-row">
              <span className="pdp__meta-label">Rating</span>
              <span className="pdp__meta-value">{product.rating.rate} / 5</span>
            </div>
            <div className="pdp__meta-row">
              <span className="pdp__meta-label">Reviews</span>
              <span className="pdp__meta-value">{product.rating.count} customers</span>
            </div>
            <div className="pdp__meta-row">
              <span className="pdp__meta-label">Availability</span>
              <span className="pdp__meta-value pdp__meta-value--green">In Stock</span>
            </div>
          </div>

        </div>
      </div>

      <div className="pdp__back">
        <Link href="/products" className="pdp__back-link">← Back to Products</Link>
      </div>

    </div>
  )
}