'use client'
// src/components/AddToCartButton/AddToCartButton.tsx

import { useState } from 'react'
import { useCart } from '@/src/context/CartContext'
import { Product } from '@/src/type/productType'
import './AddToCartButton.css'

interface Props {
  product: Product
  variant?: 'card' | 'detail'
}

export default function AddToCartButton({ product, variant = 'card' }: Props) {
  const { addToCart, cart } = useCart()
  const [added, setAdded]   = useState(false)

  // ✅ Derive everything directly from cart — no useEffect, no setState cascade
  const itemInCart = cart.find((i) => i.id === product.id)

  const label = added
    ? '✓ Added!'
    : itemInCart
    ? `In Cart (${itemInCart.quantity})`
    : 'Add to Cart'

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    addToCart({
      id:       product.id,
      title:    product.title,
      price:    product.price,
      image:    product.image,
      category: product.category,
    })
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  return (
    <button
      className={[
        'add-cart-btn',
        `add-cart-btn--${variant}`,
        added            ? 'add-cart-btn--added'   : '',
        itemInCart && !added ? 'add-cart-btn--in-cart' : '',
      ].filter(Boolean).join(' ')}
      onClick={handleAdd}
      aria-label="Add to cart"
      suppressHydrationWarning
    >
      {variant === 'detail' && !added && (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
          stroke="currentColor" strokeWidth="1.5"
          strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
          <line x1="3" y1="6" x2="21" y2="6"/>
          <path d="M16 10a4 4 0 0 1-8 0"/>
        </svg>
      )}
      {label}
    </button>
  )
}