'use client' // ← remove this line, not needed in Pages Router

import { useState } from 'react'
import Head from 'next/head'
import Image from 'next/image'
import Link from 'next/link'
import { useCart } from '@/src/context/CartContext'
import '@/src/app/cart/cart.css'  

// ── Helpers ──────────────────────────────────────────
function formatPrice(price: number): string {
  return `₹${(price * 83).toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, ',')}`
}

const SHIPPING_THRESHOLD = 999
const SHIPPING_COST      = 99

// ── Icons ─────────────────────────────────────────────
const TrashIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="3 6 5 6 21 6"/>
    <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
    <path d="M10 11v6"/><path d="M14 11v6"/>
    <path d="M9 6V4h6v2"/>
  </svg>
)

const ShieldIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
  </svg>
)

const ArrowIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14M12 5l7 7-7 7"/>
  </svg>
)

const CartEmptyIcon = () => (
  <svg width="64" height="64" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="0.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
    <line x1="3" y1="6" x2="21" y2="6"/>
    <path d="M16 10a4 4 0 0 1-8 0"/>
  </svg>
)

// ── Main component ────────────────────────────────────
export default function CartPage() {
  const { cart, removeFromCart, updateQty, clearCart, cartCount, cartTotal } = useCart()
  const [promoCode, setPromoCode]       = useState('')
  const [promoApplied, setPromoApplied] = useState(false)
  const [promoError, setPromoError]     = useState('')

  const subtotal     = cartTotal * 83
  const shippingFree = subtotal >= SHIPPING_THRESHOLD
  const shipping     = shippingFree ? 0 : SHIPPING_COST
  const discount     = promoApplied ? Math.round(subtotal * 0.1) : 0
  const total        = subtotal + shipping - discount

  const handlePromo = () => {
    if (promoCode.toUpperCase() === 'LUXE10') {
      setPromoApplied(true)
      setPromoError('')
    } else {
      setPromoError('Invalid promo code')
      setPromoApplied(false)
    }
  }

  // ── Empty cart ──
  if (cart.length === 0) {
    return (
      <>
        <Head><title>My Cart | Nextecomers</title></Head>
        <div className="cart-page">
          <div className="cart-page__header">
            <div className="cart-page__breadcrumb">
              <Link href="/pages-router">Home</Link>
              <span>/</span>
              <span>Cart</span>
            </div>
            <h1 className="cart-page__title">My <em>Cart</em></h1>
          </div>
          <div className="cart-page__body">
            <div className="cart-empty">
              <div className="cart-empty__icon"><CartEmptyIcon /></div>
              <h2 className="cart-empty__title">Your cart is empty</h2>
              <p className="cart-empty__text">
                Looks like you haven&apos;t added anything yet.
              </p>
              <Link href="/pages-router/products" className="cart-empty__cta">
                Start Shopping
              </Link>
            </div>
          </div>
        </div>
      </>
    )
  }

  return (
    <>
      <Head>
        <title>My Cart ({cartCount}) | Nextecomers</title>
      </Head>

      <div className="cart-page">

        {/* ── Header ── */}
        <div className="cart-page__header">
          <div className="cart-page__breadcrumb">
            <Link href="/pages-router">Home</Link>
            <span>/</span>
            <span>Cart</span>
          </div>
          <h1 className="cart-page__title">My <em>Cart</em></h1>
          <p className="cart-page__count">
            <span>{cartCount}</span> {cartCount === 1 ? 'item' : 'items'}
          </p>
        </div>

        <div className="cart-page__body">

          {/* ── Left: Cart Items ── */}
          <div className="cart-items">
            <div className="cart-items__header">
              <span className="cart-items__header-label">Product</span>
              <span className="cart-items__header-label">Quantity</span>
              <span className="cart-items__header-label">Total</span>
            </div>

            {cart.map((item) => (
              <div key={item.id} className="cart-item"
                style={{ animationDelay: `${cart.indexOf(item) * 0.05}s` }}>

                <Link href={`/pages-router/products/${item.id}`} className="cart-item__img">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="100px"
                    style={{ objectFit: 'contain', padding: '10px' }}
                    unoptimized
                  />
                </Link>

                <div className="cart-item__info">
                  <span className="cart-item__category">{item.category}</span>
                  <Link href={`/pages-router/products/${item.id}`}
                    style={{ textDecoration: 'none', color: 'inherit' }}>
                    <h3 className="cart-item__name">{item.title}</h3>
                  </Link>
                  <span className="cart-item__price-unit">
                    {formatPrice(item.price)} each
                  </span>
                  <button
                    className="cart-item__remove"
                    onClick={() => removeFromCart(item.id)}
                    aria-label="Remove item"
                    style={{ marginTop: '8px', alignSelf: 'flex-start' }}
                  >
                    <TrashIcon />
                  </button>
                </div>

                <div className="cart-item__qty">
                  <button
                    className="cart-item__qty-btn"
                    onClick={() => updateQty(item.id, item.quantity - 1)}
                    aria-label="Decrease quantity"
                    disabled={item.quantity <= 1}
                  >
                    −
                  </button>
                  <span className="cart-item__qty-num">{item.quantity}</span>
                  <button
                    className="cart-item__qty-btn"
                    onClick={() => updateQty(item.id, item.quantity + 1)}
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>

                <span className="cart-item__total">
                  {formatPrice(item.price * item.quantity)}
                </span>
              </div>
            ))}

            <div style={{ paddingTop: '20px' }}>
              <button
                onClick={clearCart}
                style={{
                  background: 'transparent', border: 'none',
                  color: 'var(--text-subtle)', fontSize: '12px',
                  letterSpacing: '0.1em', textTransform: 'uppercase',
                  cursor: 'pointer', textDecoration: 'underline',
                  textUnderlineOffset: '3px', transition: 'color 0.2s',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#e24b4b')}
                onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-subtle)')}
              >
                Clear Cart
              </button>
            </div>
          </div>

          {/* ── Right: Summary ── */}
          <div className="cart-summary">
            <h2 className="cart-summary__title">Order Summary</h2>

            <div className="cart-summary__rows">
              <div className="cart-summary__row">
                <span>Subtotal ({cartCount} items)</span>
                <span className="cart-summary__row-value">{formatPrice(cartTotal)}</span>
              </div>
              <div className="cart-summary__row">
                <span>Shipping</span>
                <span className="cart-summary__row-value"
                  style={{ color: shippingFree ? '#6fcf97' : 'inherit' }}>
                  {shippingFree ? 'Free' : formatPrice(SHIPPING_COST / 83)}
                </span>
              </div>
              {promoApplied && (
                <div className="cart-summary__row" style={{ color: '#6fcf97' }}>
                  <span>Promo (LUXE10)</span>
                  <span className="cart-summary__row-value" style={{ color: '#6fcf97' }}>
                    −{formatPrice(discount / 83)}
                  </span>
                </div>
              )}
              <div className="cart-summary__row cart-summary__row--total">
                <span>Total</span>
                <span className="cart-summary__row-value">
                  ₹{total.toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                </span>
              </div>
            </div>

            {!shippingFree && (
              <p style={{
                fontSize: '12px', fontWeight: 300,
                color: 'var(--text-muted)', letterSpacing: '0.04em',
                lineHeight: 1.6, borderLeft: '2px solid var(--accent)',
                paddingLeft: '12px',
              }}>
                Add{' '}
                <strong style={{ color: 'var(--accent)' }}>
                  ₹{(SHIPPING_THRESHOLD - subtotal).toFixed(0)}
                </strong>{' '}
                more for free shipping
              </p>
            )}

            <div>
              <div className="cart-summary__promo">
                <input
                  type="text"
                  placeholder="Promo code (try LUXE10)"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value.toUpperCase())}
                  onKeyDown={(e) => e.key === 'Enter' && handlePromo()}
                />
                <button className="cart-summary__promo-btn" onClick={handlePromo}>
                  Apply
                </button>
              </div>
              {promoError && (
                <p style={{ fontSize: '11px', color: '#e24b4b', marginTop: '6px', letterSpacing: '0.06em' }}>
                  {promoError}
                </p>
              )}
              {promoApplied && (
                <p style={{ fontSize: '11px', color: '#6fcf97', marginTop: '6px', letterSpacing: '0.06em' }}>
                  ✓ 10% discount applied!
                </p>
              )}
            </div>

            {/* ← no /checkout page in pages-router yet, keep same or create one */}
            <Link href="/pages-router/checkout" className="cart-summary__checkout">
              Proceed to Checkout <ArrowIcon />
            </Link>

            <Link href="/pages-router/products" className="cart-summary__continue">
              ← Continue Shopping
            </Link>

            <div className="cart-summary__secure">
              <ShieldIcon />
              Secure checkout — SSL encrypted
            </div>
          </div>
        </div>
      </div>
    </>
  )
}