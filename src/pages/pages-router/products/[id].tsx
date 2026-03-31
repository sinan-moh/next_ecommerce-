import { GetStaticPaths, GetStaticProps } from 'next'
import Head from 'next/head'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { ProductService } from '@/src/service/ProductService'
import { Product } from '@/src/type/productType'
import AddToCartButton from '@/src/components/AddToCartButton/AddToCartButton'
import '@/src/app/products/[id]/productDetails.css'

// ── Helpers ────────────────────────────────────────────────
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

// ── Data Fetching ───────────────────────────────────────────
export const getStaticPaths: GetStaticPaths = async () => {
  const products: Product[] = await ProductService.getProducts()
  const paths = products.map((p) => ({
    params: { id: String(p.id) },
  }))
  return { paths, fallback: 'blocking' }
}

export const getStaticProps: GetStaticProps = async ({ params }) => {
  const id = parseInt(params?.id as string, 10)
  if (isNaN(id) || id <= 0) return { notFound: true }

  const product = await ProductService.getProductById(id)
  if (!product) return { notFound: true }

  return {
    props: { product },
    revalidate: 60,
  }
}

// ── Page Component ──────────────────────────────────────────
type Props = { product: Product }

export default function ProductDetailPage({ product }: Props) {
  const router = useRouter()

  if (router.isFallback) return <div>Loading...</div>

  // ── dummyjson: rating is a plain number ──
  const fullStars    = Math.floor(product.rating)         // ← was product.rating.rate
  const categoryLabel = product.category                  // ← dummyjson already has clean slug
  const isSale       = product.discountPercentage > 0     // ← use discountPercentage
  const originalPrice = isSale
    ? product.price / (1 - product.discountPercentage / 100)
    : null
  const discountPct  = isSale ? Math.round(product.discountPercentage) : null

  return (
    <>
      <Head>
        <title>{product.title} | Nextecomers</title>
        <meta name="description" content={product.description.slice(0, 150)} />
      </Head>

      <div className="pdp">

        {/* ── Breadcrumb ── */}
        <div className="pdp__breadcrumb">
          <Link href="/pages-router">Home</Link>
          <span>/</span>
          <Link href="/pages-router/products">Products</Link>
          <span>/</span>
          <span>{categoryLabel}</span>
        </div>

        <div className="pdp__body">

          {/* ── Left: Image ── */}
          <div className="pdp__img-wrap">
            <Image
              src={product.thumbnail}                     // ← was product.image
              alt={product.title}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              style={{ objectFit: 'contain', padding: '40px' }}
              unoptimized
            />
            {product.rating >= 4.5 && (                  // ← was product.rating.rate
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

            {/* Brand (dummyjson has brand) */}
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
                {product.rating.toFixed(1)}               {/* ← was product.rating.rate */}
              </span>
              <span className="pdp__count">
                ({product.stock} in stock)                {/* ← was product.rating.count */}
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
                  {product.rating.toFixed(1)} / 5        {/* ← was product.rating.rate */}
                </span>
              </div>
              <div className="pdp__meta-row">
                <span className="pdp__meta-label">Stock</span>
                <span className="pdp__meta-value">
                  {product.stock} units                   {/* ← was product.rating.count */}
                </span>
              </div>
              <div className="pdp__meta-row">
                <span className="pdp__meta-label">Availability</span>
                <span className="pdp__meta-value pdp__meta-value--green">
                  {product.stock > 0 ? 'In Stock' : 'Out of Stock'}
                </span>
              </div>
            </div>

          </div>
        </div>

        <div className="pdp__back">
          <Link href="/pages-router/products" className="pdp__back-link">
            ← Back to Products
          </Link>
        </div>

      </div>
    </>
  )
}