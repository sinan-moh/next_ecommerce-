// src/pages/pages-router/products/index.tsx

import { GetServerSideProps } from 'next'
import Head from 'next/head'
import Link from 'next/link'
import { ProductService, Category } from '@/src/service/ProductService'
import { Product } from '@/src/type/productType'
import ProductCard from '@/src/components/ProductCart/ProductCard'

type Props = {
  products:   Product[]
  categories: Category[]       // ← object[], not string[]
  category:   string | null
}

export const getServerSideProps: GetServerSideProps<Props> = async ({ query }) => {
  const category = (query.category as string) || null

  const [allProducts, categories] = await Promise.all([
    ProductService.getProducts(),
    ProductService.getCategories(),
  ])

  // Filter by category slug
  const products = category
    ? allProducts.filter(
        (p) => p.category.toLowerCase() === decodeURIComponent(category).toLowerCase()
      )
    : allProducts

  return { props: { products, categories, category } }
}

export default function ProductsPage({ products, categories, category }: Props) {
  return (
    <>
      <Head>
        <title>
          {category ? `${decodeURIComponent(category)} | Nextecomers` : 'Products | Nextecomers'}
        </title>
      </Head>

      <div className="plp">

        {/* ── Header ── */}
        <div className="plp__header">
          <div className="plp__breadcrumb">
            <Link href="/pages-router">Home</Link>
            <span>/</span>
            <span>Products</span>
          </div>
          <h1 className="plp__title">Our <em>Collection</em></h1>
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

            <Link
              href="/pages-router/products"
              className={`plp__cat-pill${!category ? ' plp__cat-pill--active' : ''}`}
            >
              All
            </Link>

            {categories.map(({ slug, name }) => (   // ← destructure slug & name
              <Link
                key={slug}                           // ← string key
                href={`/pages-router/products?category=${encodeURIComponent(slug)}`}
                className={`plp__cat-pill${
                  category && decodeURIComponent(category).toLowerCase() === slug.toLowerCase()
                    ? ' plp__cat-pill--active'
                    : ''
                }`}
              >
                {name}       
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
    </>
  )
}