import { ProductService } from '@/src/service/ProductService'
import { Product } from '@/src/type/productType'
import Link from 'next/link'
import ProductCard from '@/src/components/ProductCart/ProductCard'
import './Products.css'

// ── Props: Next.js passes searchParams to page components ──
interface Props {
  searchParams: Promise<{ category?: string }>
}

export default async function ProductsPage({ searchParams }: Props) {
  const { category } = await searchParams

  const allProducts:  Product[]  = await ProductService.getProducts()
  const categories:   string[]   = await ProductService.getCategories()

  // Filter on the server based on ?category= param
  const products = category
    ? allProducts.filter(
        (p) => p.category.toLowerCase() === decodeURIComponent(category).toLowerCase()
      )
    : allProducts

  return (
    <div className="plp">

      {/* ── Header ── */}
      <div className="plp__header">
        <div className="plp__breadcrumb">
          <Link href="/">Home</Link>
          <span>/</span>
          <span>Products</span>
        </div>
        <h1 className="plp__title">
          Our <em>Collection</em>
        </h1>
        <p className="plp__count">
          <span>{products.length}</span> products found
          {category && (
            <span style={{ fontWeight: 300, opacity: 0.6 }}>
              {' '}in <em>{decodeURIComponent(category)}</em>
            </span>
          )}
        </p>
      </div>

      {/* ── Category Pills ── */}
      <div className="plp__cats-wrap">
        <div className="plp__cats">
          {/* All — active when no category selected */}
          <Link
            href="/products"
            className={`plp__cat-pill${!category ? ' plp__cat-pill--active' : ''}`}
          >
            All
          </Link>

          {categories.map((cat) => (
            <Link
              key={cat}
              href={`/products?category=${encodeURIComponent(cat)}`}
              className={`plp__cat-pill${
                category && decodeURIComponent(category).toLowerCase() === cat.toLowerCase()
                  ? ' plp__cat-pill--active'
                  : ''
              }`}
            >
              {cat}
            </Link>
          ))}
        </div>
      </div>

      {/* ── Grid ── */}
      <div className="plp__grid">
        {products.length > 0 ? (
          products.map((product: Product) => (
            <ProductCard key={product.id} product={product} />
          ))
        ) : (
          <p style={{ gridColumn: '1/-1', textAlign: 'center', opacity: 0.5 }}>
            No products found in this category.
          </p>
        )}
      </div>

    </div>
  )
}