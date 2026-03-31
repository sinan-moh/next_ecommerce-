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

  // ── dummyjson shape ──
  const fullStars     = Math.floor(product.rating)                          // ← was product.rating.rate
  const categoryLabel = product.category                                    // ← was CATEGORY_LABELS lookup
  const isSale        = product.discountPercentage > 0                      // ← was product.price < 20
  const originalPrice = isSale
    ? product.price / (1 - product.discountPercentage / 100)                // ← actual original price
    : null
  const discountPct   = isSale ? Math.round(product.discountPercentage) : null // ← was manual calc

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
            src={product.thumbnail}                                          // ← was product.image
            alt={product.title}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
            style={{ objectFit: 'contain', padding: '40px' }}
            unoptimized
          />
          {product.rating >= 4.5 && (                                        // ← was product.rating.rate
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

          {/* Brand — new in dummyjson */}
          {product.brand && (
            <p style={{ opacity: 0.5, fontSize: '13px', marginBottom: '8px' }}>
              by {product.brand}
            </p>
          )}

          {/* Rating */}
          <div className="pdp__rating">
            <div className="pdp__stars">
              {[1, 2, 3, 4, 5].map((star) =>
                star <= fullStars
                  ? <StarFilled key={star} />
                  : <StarEmpty key={star} />
              )}
            </div>
            <span className="pdp__rate">
              {product.rating.toFixed(1)}                                    {/* ← was product.rating.rate */}
            </span>
            <span className="pdp__count">
              ({product.stock} in stock)                                     {/* ← was product.rating.count */}
            </span>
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
            <AddToCartButton product={product} variant="detail" />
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
            {product.brand && (
              <div className="pdp__meta-row">
                <span className="pdp__meta-label">Brand</span>
                <span className="pdp__meta-value">{product.brand}</span>
              </div>
            )}
            <div className="pdp__meta-row">
              <span className="pdp__meta-label">Rating</span>
              <span className="pdp__meta-value">
                {product.rating.toFixed(1)} / 5                              {/* ← was product.rating.rate */}
              </span>
            </div>
            <div className="pdp__meta-row">
              <span className="pdp__meta-label">Stock</span>
              <span className="pdp__meta-value">
                {product.stock} units                                        {/* ← was product.rating.count */}
              </span>
            </div>
            <div className="pdp__meta-row">
              <span className="pdp__meta-label">Availability</span>
              <span className="pdp__meta-value pdp__meta-value--green">
                {product.stock > 0 ? 'In Stock' : 'Out of Stock'}           {/* ← dynamic now */}
              </span>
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