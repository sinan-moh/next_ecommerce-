'use client'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import './Promo.css'

const TARGET = new Date(Date.now() + 3 * 24 * 60 * 60 * 1000) // 3 days from now

function useCountdown() {
  const [time, setTime] = useState({ h: '00', m: '00', s: '00', d: '03' })

  useEffect(() => {
    const tick = () => {
      const diff = TARGET.getTime() - Date.now()
      if (diff <= 0) return
      const d = Math.floor(diff / 86400000)
      const h = Math.floor((diff % 86400000) / 3600000)
      const m = Math.floor((diff % 3600000) / 60000)
      const s = Math.floor((diff % 60000) / 1000)
      setTime({
        d: String(d).padStart(2, '0'),
        h: String(h).padStart(2, '0'),
        m: String(m).padStart(2, '0'),
        s: String(s).padStart(2, '0'),
      })
    }
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])

  return time
}

export default function Promo() {
  const { d, h, m, s } = useCountdown()

  return (
    <section className="promo" id="promo">
      <div className="promo__bg-text">SALE</div>

      <div className="promo__content">
        <div className="promo__tag">
          <span className="promo__tag-dot" />
          <span className="promo__tag-text">Limited Time Offer</span>
        </div>
        <h2 className="promo__headline">
          Up to <strong>40% Off</strong><br />
          Premium Collection
        </h2>
        <p className="promo__subtext">
          Exclusive seasonal sale on our most coveted pieces.
          Handpicked luxury, now at extraordinary value.
        </p>
      </div>

      <div className="promo__right">
        <div className="promo__countdown" aria-label="Sale countdown">
          <div className="promo__time-block">
            <span className="promo__time-value">{d}</span>
            <span className="promo__time-label">Days</span>
          </div>
          <span className="promo__time-sep">:</span>
          <div className="promo__time-block">
            <span className="promo__time-value">{h}</span>
            <span className="promo__time-label">Hours</span>
          </div>
          <span className="promo__time-sep">:</span>
          <div className="promo__time-block">
            <span className="promo__time-value">{m}</span>
            <span className="promo__time-label">Mins</span>
          </div>
          <span className="promo__time-sep">:</span>
          <div className="promo__time-block">
            <span className="promo__time-value">{s}</span>
            <span className="promo__time-label">Secs</span>
          </div>
        </div>

        <Link href="/products?sale=true" className="promo__cta">
          Shop the Sale →
        </Link>

        <p className="promo__code">
          Use code <span>LUXE40</span> at checkout
        </p>
      </div>
    </section>
  )
}