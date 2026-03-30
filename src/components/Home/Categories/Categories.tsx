// src/components/Home/Categories/Categories.tsx

import Link from 'next/link'
import Image from 'next/image'
import { ProductService } from '@/src/service/ProductService'
import './Categories.css'

// ── Real category images from Unsplash matching each category ──
const CATEGORY_CONFIG: Record<string, {
  label: string
  tag: string
  image: string
}> = {
  'electronics': {
    label: 'Electronics',
    tag: 'New In',
    image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=800&q=80',
  },
  'jewelery': {
    label: 'Jewellery',
    tag: 'Luxury',
    image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&q=80',
  },
  "men's clothing": {
    label: "Men's Fashion",
    tag: 'Classic',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80',
  },
  "women's clothing": {
    label: "Women's Fashion",
    tag: 'Trending',
    image: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=800&q=80',
  },
}

const ArrowIcon = () => (
  <svg
    width="16" height="16" viewBox="0 0 24 24"
    fill="none" stroke="currentColor"
    strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"
  >
    <path d="M7 17L17 7M7 7h10v10" />
  </svg>
)

export default async function Categories() {

  // ✅ Fetch all products once — derive categories + counts from real data
  const products = await ProductService.getProducts()

  // Build category data dynamically from API response
  const categoryMap = products.reduce<Record<string, number>>((acc, product) => {
    acc[product.category] = (acc[product.category] ?? 0) + 1
    return acc
  }, {})

  // Convert to array with config merged in
  const categories = Object.entries(categoryMap).map(([category, count]) => {
    const config = CATEGORY_CONFIG[category]
    return {
      category,                                          // exact API value e.g. "men's clothing"
      label:  config?.label ?? category,                // display name
      tag:    config?.tag   ?? 'Shop Now',              // pill tag
      image:  config?.image ?? 'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=800&q=80',
      count,                                            // real count from API
      href:  `/products?category=${encodeURIComponent(category)}`, // ✅ correct URL
    }
  })

  return (
    <section className="categories" id="categories">

      {/* ── Header ── */}
      <div className="categories__header">
        <div>
          <div className="categories__eyebrow">
            <span className="categories__eyebrow-line" />
            <span className="categories__eyebrow-text">Shop By Category</span>
          </div>
          <h2 className="categories__title">
            Find Your<br />Perfect Style
          </h2>
        </div>
        <Link href="/products" className="categories__link">
          View All Categories →
        </Link>
      </div>

      {/* ── Dynamic Grid ── */}
      <div className="categories__grid">
        {categories.map((cat) => (
          <Link key={cat.category} href={cat.href} className="categories__card">
            <Image
              src={cat.image}
              alt={cat.label}
              fill
              sizes="(max-width: 900px) 100vw, 40vw"
              style={{ objectFit: 'cover' }}
            />
            <div className="categories__card-overlay">
              <span className="categories__card-tag">{cat.tag}</span>
              <h3 className="categories__card-name">{cat.label}</h3>
              <p className="categories__card-count">{cat.count} Products</p>
            </div>
            <div className="categories__card-arrow">
              <ArrowIcon />
            </div>
          </Link>
        ))}
      </div>

    </section>
  )
}