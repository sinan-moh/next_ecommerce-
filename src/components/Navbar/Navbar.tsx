'use client'

import React, { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"  // ← App Router hook, works perfectly
import { useCart } from "@/src/context/CartContext"  // ← keep your original path
import "./Navbar.css"

const CartIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
    <line x1="3" y1="6" x2="21" y2="6" />
    <path d="M16 10a4 4 0 0 1-8 0" />
  </svg>
)

const LoginIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
    <polyline points="10 17 15 12 10 7" />
    <line x1="15" y1="12" x2="3" y2="12" />
  </svg>
)

const LogoutIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
    <polyline points="16 17 21 12 16 7" />
    <line x1="21" y1="12" x2="9" y2="12" />
  </svg>
)

export default function Navbar() {
  const { cartCount }               = useCart()
  const [scrolled, setScrolled]     = useState(false)
  const [menuOpen, setMenuOpen]     = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  // ✅ No useEffect needed — derive prefix directly from pathname
  const pathname = usePathname() ?? ''
  const isPagesRouter = pathname.startsWith('/pages-router')
  const prefix = isPagesRouter ? '/pages-router' : ''

  const NAV_LINKS = [
    { label: "Products",   href: `${prefix}/products` },
    { label: "About Us",   href: `${prefix}/about`    },
    { label: "Contact Us", href: `${prefix}/contact`  },
  ]

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : ""
    return () => { document.body.style.overflow = "" }
  }, [menuOpen])

  return (
    <>
      <nav className={`navbar${scrolled ? " scrolled" : ""}`}>
        <div className="navbar__inner">

          <Link href={prefix || "/"} className="navbar__logo" aria-label="LUXE NOVA Home">
            <span className="navbar__logo-main">Luxe Nova</span>
            <span className="navbar__logo-sub">
              {isPagesRouter ? 'Pages Router' : 'App Router'}
            </span>
          </Link>

          <ul className="navbar__links" role="list">
            {NAV_LINKS.map(({ label, href }) => (
              <li key={label}>
                <Link href={href} className="navbar__link">{label}</Link>
              </li>
            ))}
          </ul>

          <div className="navbar__actions">

            {/* Router switcher */}
            <Link
              href={isPagesRouter ? '/' : '/pages-router'}
              className="navbar__auth-btn"
              style={{ fontSize: '11px', letterSpacing: '0.08em' }}
            >
              {isPagesRouter ? '← App Router' : 'Pages Router →'}
            </Link>

            <Link href={`${prefix}/cart`} className="navbar__cart" aria-label="Cart">
              <CartIcon />
              <span className="navbar__cart-badge" suppressHydrationWarning>
                {cartCount > 0 ? cartCount : ''}
              </span>
            </Link>

            <button
              className="navbar__auth-btn"
              onClick={() => setIsLoggedIn(v => !v)}
              aria-label={isLoggedIn ? "Logout" : "Login"}
            >
              {isLoggedIn ? <LogoutIcon /> : <LoginIcon />}
              {isLoggedIn ? "Logout" : "Login"}
            </button>

            <button
              className={`navbar__hamburger${menuOpen ? " open" : ""}`}
              onClick={() => setMenuOpen(v => !v)}
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
            >
              <span /><span /><span />
            </button>
          </div>
        </div>
      </nav>

      <div className={`navbar__mobile-menu${menuOpen ? " open" : ""}`} role="dialog" aria-modal="true">
        {NAV_LINKS.map(({ label, href }) => (
          <Link
            key={label}
            href={href}
            className="navbar__mobile-link"
            onClick={() => setMenuOpen(false)}
          >
            {label}
          </Link>
        ))}
        <div className="navbar__mobile-actions">
          <Link href={`${prefix}/cart`} className="navbar__cart" onClick={() => setMenuOpen(false)}>
            <CartIcon />
            <span className="navbar__cart-badge" suppressHydrationWarning>
              {cartCount > 0 ? cartCount : ''}
            </span>
          </Link>
          <button
            className="navbar__auth-btn"
            onClick={() => { setIsLoggedIn(v => !v); setMenuOpen(false) }}
          >
            {isLoggedIn ? <LogoutIcon /> : <LoginIcon />}
            {isLoggedIn ? "Logout" : "Login"}
          </button>
        </div>
      </div>
    </>
  )
}