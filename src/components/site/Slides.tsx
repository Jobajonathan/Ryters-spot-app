'use client'

import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from 'react'

export type Slide = { title: string; text: string; visual: ReactNode; kicker?: string; extra?: ReactNode }

const REDUCED = '(prefers-reduced-motion: reduce)'
function subscribeReduced(cb: () => void) {
  const mq = window.matchMedia(REDUCED)
  mq.addEventListener('change', cb)
  return () => mq.removeEventListener('change', cb)
}

function scrollToSlide(el: HTMLDivElement | null, n: number) {
  if (!el) return
  const reduce = window.matchMedia(REDUCED).matches
  el.scrollTo({ left: (el.children[n] as HTMLElement).offsetLeft - el.offsetLeft, behavior: reduce ? 'auto' : 'smooth' })
}

/**
 * Accessible slideshow. People can move between slides with the buttons,
 * the dots, a swipe or the arrow keys. Each slide is a real element in the
 * page, so all text stays readable to search engines and screen readers.
 *
 * With `autoplay`, slides advance every `interval` ms and loop. Autoplay
 * pauses while the pointer is over the slides, while anything in them has
 * keyboard focus, while they are off screen or the tab is hidden, and never
 * runs for people who prefer reduced motion. A Pause/Play button lets anyone
 * stop it (WCAG 2.2.2).
 */
export default function Slides({ label, slides, tone = 'light', autoplay = false, interval = 6000 }: { label: string; slides: Slide[]; tone?: 'light' | 'dark'; autoplay?: boolean; interval?: number }) {
  const track = useRef<HTMLDivElement>(null)
  const root = useRef<HTMLDivElement>(null)
  const [current, setCurrent] = useState(0)
  const currentRef = useRef(0)
  // While we scroll the track ourselves, ignore the observer's in-between readings.
  const settlingUntil = useRef(0)
  const [playing, setPlaying] = useState(true)
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const [onScreen, setOnScreen] = useState(false)
  const reduced = useSyncExternalStore(subscribeReduced, () => window.matchMedia(REDUCED).matches, () => false)
  const running = autoplay && playing && !reduced && !hovered && !focused && onScreen

  useEffect(() => {
    if (!autoplay || !root.current) return
    const io = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting), { threshold: 0.4 })
    io.observe(root.current)
    return () => io.disconnect()
  }, [autoplay])

  useEffect(() => {
    if (!running) return
    const id = window.setInterval(() => {
      if (document.hidden) return
      const next = (currentRef.current + 1) % slides.length
      settlingUntil.current = Date.now() + 1000
      currentRef.current = next
      scrollToSlide(track.current, next)
      setCurrent(next)
    }, interval)
    return () => window.clearInterval(id)
  }, [running, interval, slides.length])

  useEffect(() => {
    const el = track.current
    if (!el) return
    const items = Array.from(el.children) as HTMLElement[]
    const io = new IntersectionObserver(
      (entries) => {
        if (Date.now() < settlingUntil.current) return
        for (const e of entries) if (e.isIntersecting) setCurrent(items.indexOf(e.target as HTMLElement))
      },
      { root: el, threshold: 0.6 },
    )
    items.forEach((i) => io.observe(i))
    return () => io.disconnect()
  }, [])

  useEffect(() => { currentRef.current = current }, [current])

  function go(i: number) {
    const n = Math.max(0, Math.min(slides.length - 1, i))
    settlingUntil.current = Date.now() + 1000
    currentRef.current = n
    scrollToSlide(track.current, n)
    setCurrent(n)
  }

  return (
    <div
      ref={root}
      className={`rs-slides rs-slides-${tone}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setFocused(false) }}
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') { e.preventDefault(); go(current + 1) }
        if (e.key === 'ArrowLeft') { e.preventDefault(); go(current - 1) }
      }}
    >
      <div className="rs-slides-track" ref={track} aria-live={running ? 'off' : 'polite'}>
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
        {autoplay && !reduced && (
          <button type="button" className="rs-slides-btn rs-slides-toggle" onClick={() => setPlaying((p) => !p)} aria-label={playing ? 'Pause slideshow' : 'Play slideshow'}>
            {playing ? (
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M8 5v14M16 5v14" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" /></svg>
            ) : (
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z" fill="currentColor" /></svg>
            )}
          </button>
        )}
      </div>
    </div>
  )
}
