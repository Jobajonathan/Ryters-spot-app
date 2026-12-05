'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'

export type Slide = { title: string; text: string; visual: ReactNode; kicker?: string; extra?: ReactNode }

/**
 * Accessible slideshow. No autoplay: people move between slides with the
 * buttons, the dots, a swipe or the arrow keys. Each slide is a real
 * element in the page, so all text stays readable to search engines and
 * screen readers.
 */
export default function Slides({ label, slides, tone = 'light' }: { label: string; slides: Slide[]; tone?: 'light' | 'dark' }) {
  const track = useRef<HTMLDivElement>(null)
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const el = track.current
    if (!el) return
    const items = Array.from(el.children) as HTMLElement[]
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setCurrent(items.indexOf(e.target as HTMLElement))
      },
      { root: el, threshold: 0.6 },
    )
    items.forEach((i) => io.observe(i))
    return () => io.disconnect()
  }, [])

  function go(i: number) {
    const el = track.current
    if (!el) return
    const n = Math.max(0, Math.min(slides.length - 1, i))
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollTo({ left: (el.children[n] as HTMLElement).offsetLeft - el.offsetLeft, behavior: reduce ? 'auto' : 'smooth' })
    setCurrent(n)
  }

  return (
    <div
      className={`rs-slides rs-slides-${tone}`}
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') { e.preventDefault(); go(current + 1) }
        if (e.key === 'ArrowLeft') { e.preventDefault(); go(current - 1) }
      }}
    >
      <div className="rs-slides-track" ref={track}>
        {slides.map((s, i) => (
          <div
            key={s.title}
            className={`rs-slide${i === current ? ' is-current' : ''}`}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${slides.length}: ${s.title}`}
          >
            <div className="rs-slide-visual">{s.visual}</div>
            <div className="rs-slide-copy">
              {s.kicker && <span className="rs-tag">{s.kicker}</span>}
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              {s.extra}
            </div>
          </div>
        ))}
      </div>

      <div className="rs-slides-controls">
        <button type="button" className="rs-slides-btn" onClick={() => go(current - 1)} disabled={current === 0} aria-label="Previous slide">
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M15 6l-6 6 6 6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </button>
        <div className="rs-slides-dots">
          {slides.map((s, i) => (
            <button
              key={s.title}
              type="button"
              className="rs-slides-dot"
              aria-label={`Show slide ${i + 1}: ${s.title}`}
              aria-current={i === current ? 'true' : undefined}
              onClick={() => go(i)}
            />
          ))}
        </div>
        <button type="button" className="rs-slides-btn" onClick={() => go(current + 1)} disabled={current === slides.length - 1} aria-label="Next slide">
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </button>
      </div>
    </div>
  )
}
