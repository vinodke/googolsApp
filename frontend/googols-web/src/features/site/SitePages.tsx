import { useMutation } from '@tanstack/react-query'
import { useEffect, useRef, useState, type CSSProperties, type FormEvent, type ReactNode } from 'react'
import { Link } from 'react-router'
import { Icon, type IconName } from '../../app/Icons'
import { api, errorMessage, fieldErrors } from '../../core/api/client'

// ---------- shared pieces

export { HomePage } from './HomePage'

function Section({ id, eyebrow, title, intro, children, tone, scene, className }: { id?: string; eyebrow?: string; title: string; intro?: ReactNode; children: ReactNode; tone?: 'soft' | 'space'; scene?: ReactNode; className?: string }) {
  return (
    <section id={id} className={`site-section${className ? ` ${className}` : ''}${scene ? ' with-scene' : ''}${tone ? ` ${tone}` : ''}`}>
      {scene}
      <div className="site-container">
        <header className="section-head">
          {eyebrow && <span className="eyebrow">{eyebrow}</span>}
          <h2>{title}</h2>
          {intro && <p className="muted">{intro}</p>}
        </header>
        {children}
      </div>
    </section>
  )
}

function useInView<T extends Element>() {
  const ref = useRef<T | null>(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    let done = false
    let observer: IntersectionObserver | undefined
    const reveal = () => {
      if (done) return
      done = true
      setInView(true)
      observer?.disconnect()
      window.removeEventListener('scroll', check)
      window.removeEventListener('resize', check)
    }
    const check = () => {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.94) reveal()
    }
    if (typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        entries => { if (entries.some(entry => entry.isIntersecting)) reveal() },
        { threshold: 0.16, rootMargin: '0px 0px -8% 0px' },
      )
      observer.observe(el)
    }
    window.addEventListener('scroll', check, { passive: true })
    window.addEventListener('resize', check)
    check()
    return () => {
      observer?.disconnect()
      window.removeEventListener('scroll', check)
      window.removeEventListener('resize', check)
    }
  }, [])
  return { ref, inView }
}

function HiwSection(props: Parameters<typeof Section>[0]) {
  const { ref, inView } = useInView<HTMLDivElement>()
  return (
    <div ref={ref} className={`hiw-observe${inView ? ' is-visible' : ''}`}>
      <Section {...props} />
    </div>
  )
}

function HiwStepScene({ variant, index }: { variant: 'students' | 'parents' | 'teachers'; index: number }) {
  const uid = `hiw-${variant}-${index}`
  if (variant === 'students') {
    if (index === 0) {
      return (
        <svg viewBox="0 0 160 120" fill="none" aria-hidden="true">
          <defs><linearGradient id={`${uid}-a`} x1="52" y1="30" x2="112" y2="102" gradientUnits="userSpaceOnUse"><stop stopColor="#c7d2fe"/><stop offset="1" stopColor="#6366f1"/></linearGradient></defs>
          <ellipse cx="80" cy="104" rx="46" ry="9" fill="#6366f1" opacity=".12"/>
          <rect x="42" y="20" width="76" height="80" rx="14" fill="white" stroke="#e0e7ff" strokeWidth="2"/>
          <circle cx="80" cy="46" r="15" fill={`url(#${uid}-a)`}/>
          <circle cx="80" cy="42" r="5" fill="white" opacity=".7"/>
          <path d="M68 58c3-7 21-7 24 0" stroke="white" strokeWidth="2.4" strokeLinecap="round"/>
          <rect x="58" y="72" width="44" height="6" rx="3" fill="#e0e7ff"/>
          <rect x="64" y="83" width="32" height="5" rx="2.5" fill="#eef2ff"/>
          <circle cx="118" cy="26" r="11" fill="#eef2ff" stroke="#a5b4fc" strokeWidth="2"/>
          <path d="M114 26l3 3 5-6" stroke="#4f46e5" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M32 44l2 4 4 2-4 2-2 4-2-4-4-2 4-2 2-4Z" fill="#a5b4fc" opacity=".7"/>
        </svg>
      )
    }
    if (index === 1) {
      return (
        <svg viewBox="0 0 160 120" fill="none" aria-hidden="true">
          <defs><linearGradient id={`${uid}-a`} x1="40" y1="30" x2="120" y2="100" gradientUnits="userSpaceOnUse"><stop stopColor="#5eead4"/><stop offset="1" stopColor="#0d9488"/></linearGradient></defs>
          <ellipse cx="80" cy="106" rx="50" ry="9" fill="#0d9488" opacity=".12"/>
          <rect x="34" y="76" width="64" height="14" rx="4" fill="#2dd4bf"/>
          <rect x="30" y="62" width="72" height="14" rx="4" fill="#14b8a6"/>
          <rect x="38" y="48" width="58" height="14" rx="4" fill="#99f6e4"/>
          <path d="M80 24l34 12-34 12-34-12 34-12Z" fill={`url(#${uid}-a)`}/>
          <path d="M80 24l34 12-34 12V24Z" fill="white" opacity=".16"/>
          <path d="M114 36v16" stroke="#fbbf24" strokeWidth="3" strokeLinecap="round"/><circle cx="114" cy="54" r="4" fill="#fbbf24"/>
          <circle cx="126" cy="74" r="10" fill="#ecfdf5" stroke="#5eead4" strokeWidth="2"/>
          <path d="M122 74l3 3 5-6" stroke="#0d9488" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M36 30l2 4 4 2-4 2-2 4-2-4-4-2 4-2 2-4Z" fill="#5eead4" opacity=".7"/>
        </svg>
      )
    }
    if (index === 2) {
      return (
        <svg viewBox="0 0 160 120" fill="none" aria-hidden="true">
          <defs><linearGradient id={`${uid}-a`} x1="40" y1="34" x2="120" y2="92" gradientUnits="userSpaceOnUse"><stop stopColor="#7dd3fc"/><stop offset="1" stopColor="#0284c7"/></linearGradient></defs>
          <ellipse cx="80" cy="106" rx="46" ry="9" fill="#0ea5e9" opacity=".12"/>
          <rect x="28" y="28" width="78" height="54" rx="16" fill="white" stroke="#bae6fd" strokeWidth="2"/>
          <path d="M48 82l-2 12 16-10" fill="white" stroke="#bae6fd" strokeWidth="2"/>
          <circle cx="56" cy="54" r="4" fill={`url(#${uid}-a)`}/><circle cx="70" cy="54" r="4" fill={`url(#${uid}-a)`}/><circle cx="84" cy="54" r="4" fill={`url(#${uid}-a)`}/>
          <path d="M118 26l4 8 8 4-8 4-4 8-4-8-8-4 8-4 4-8Z" fill="#38bdf8"/>
          <circle cx="122" cy="80" r="12" fill="#e0f2fe" stroke="#7dd3fc" strokeWidth="2"/>
          <path d="M117 80l3 3 6-6" stroke="#0284c7" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"/>
          <circle cx="30" cy="98" r="3" fill="#7dd3fc" opacity=".7"/>
        </svg>
      )
    }
    return (
      <svg viewBox="0 0 160 120" fill="none" aria-hidden="true">
        <defs><linearGradient id={`${uid}-a`} x1="58" y1="30" x2="102" y2="96" gradientUnits="userSpaceOnUse"><stop stopColor="#fde68a"/><stop offset=".55" stopColor="#fbbf24"/><stop offset="1" stopColor="#d97706"/></linearGradient></defs>
        <ellipse cx="80" cy="106" rx="46" ry="9" fill="#f59e0b" opacity=".12"/>
        <path d="M60 28h40v18c0 16-9 26-20 26s-20-10-20-26V28Z" fill={`url(#${uid}-a)`}/>
        <path d="M60 34H48c-6 0-10 4-10 9s4 9 10 9h12" stroke="#f59e0b" strokeWidth="4" strokeLinecap="round"/>
        <path d="M100 34h12c6 0 10 4 10 9s-4 9-10 9h-12" stroke="#f59e0b" strokeWidth="4" strokeLinecap="round"/>
        <rect x="74" y="72" width="12" height="12" rx="2" fill="#f59e0b"/>
        <rect x="64" y="84" width="32" height="7" rx="3.5" fill="#fbbf24"/>
        <rect x="56" y="92" width="48" height="9" rx="4.5" fill="#f59e0b"/>
        <path d="M80 40l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1 3-6Z" fill="#fff7ed"/>
        <path d="M128 34l3 6 6 3-6 3-3 6-3-6-6-3 6-3 3-6Z" fill="#fde68a"/>
        <circle cx="34" cy="66" r="3.5" fill="#fbbf24" opacity=".8"/>
      </svg>
    )
  }
  if (variant === 'parents') {
    if (index === 0) {
      return (
        <svg viewBox="0 0 160 120" fill="none" aria-hidden="true">
          <defs><linearGradient id={`${uid}-a`} x1="52" y1="24" x2="110" y2="100" gradientUnits="userSpaceOnUse"><stop stopColor="#7dd3fc"/><stop offset="1" stopColor="#0284c7"/></linearGradient></defs>
          <ellipse cx="80" cy="108" rx="40" ry="8" fill="#0ea5e9" opacity=".12"/>
          <rect x="52" y="16" width="56" height="88" rx="14" fill={`url(#${uid}-a)`}/>
          <rect x="58" y="26" width="44" height="64" rx="7" fill="white"/>
          <rect x="66" y="36" width="28" height="16" rx="4" fill="#e0f2fe"/>
          <circle cx="72" cy="44" r="2.5" fill="#0284c7"/><circle cx="80" cy="44" r="2.5" fill="#0284c7"/><circle cx="88" cy="44" r="2.5" fill="#0284c7"/>
          <rect x="66" y="58" width="28" height="5" rx="2.5" fill="#bae6fd"/>
          <rect x="66" y="68" width="20" height="5" rx="2.5" fill="#e0f2fe"/>
          <circle cx="80" cy="84" r="3" fill="#94a3b8"/>
          <path d="M126 30l3 6 6 3-6 3-3 6-3-6-6-3 6-3 3-6Z" fill="#7dd3fc"/>
          <circle cx="34" cy="80" r="10" fill="#e0f2fe" stroke="#7dd3fc" strokeWidth="2"/><path d="M30 80l3 3 5-6" stroke="#0284c7" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      )
    }
    if (index === 1) {
      return (
        <svg viewBox="0 0 160 120" fill="none" aria-hidden="true">
          <defs><linearGradient id={`${uid}-a`} x1="50" y1="40" x2="110" y2="80" gradientUnits="userSpaceOnUse"><stop stopColor="#38bdf8"/><stop offset="1" stopColor="#0369a1"/></linearGradient></defs>
          <ellipse cx="80" cy="106" rx="46" ry="9" fill="#0ea5e9" opacity=".12"/>
          <circle cx="60" cy="60" r="22" stroke={`url(#${uid}-a)`} strokeWidth="8" fill="none"/>
          <circle cx="100" cy="60" r="22" stroke="#7dd3fc" strokeWidth="8" fill="none"/>
          <path d="M74 60h12" stroke="#0284c7" strokeWidth="6" strokeLinecap="round"/>
          <path d="M120 30l3 6 6 3-6 3-3 6-3-6-6-3 6-3 3-6Z" fill="#7dd3fc"/>
          <circle cx="36" cy="40" r="3.5" fill="#38bdf8" opacity=".7"/>
          <circle cx="128" cy="84" r="4" fill="#bae6fd"/>
        </svg>
      )
    }
    if (index === 2) {
      return (
        <svg viewBox="0 0 160 120" fill="none" aria-hidden="true">
          <defs><linearGradient id={`${uid}-a`} x1="52" y1="24" x2="108" y2="104" gradientUnits="userSpaceOnUse"><stop stopColor="#7dd3fc"/><stop offset="1" stopColor="#0284c7"/></linearGradient></defs>
          <ellipse cx="80" cy="108" rx="42" ry="8" fill="#0ea5e9" opacity=".12"/>
          <path d="M80 18l38 14v30c0 24-16 42-38 50-22-8-38-26-38-50V32l38-14Z" fill={`url(#${uid}-a)`}/>
          <path d="M80 28l29 11v23c0 19-12 33-29 40-17-7-29-21-29-40V39l29-11Z" fill="#e0f2fe"/>
          <path d="M66 66l10 10 20-22" stroke="#0284c7" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M80 28l29 11v23c0 19-12 33-29 40V28Z" fill="white" opacity=".14"/>
          <circle cx="30" cy="46" r="3.5" fill="#7dd3fc"/><circle cx="130" cy="58" r="3" fill="#38bdf8" opacity=".7"/>
        </svg>
      )
    }
    return (
      <svg viewBox="0 0 160 120" fill="none" aria-hidden="true">
        <defs><linearGradient id={`${uid}-a`} x1="44" y1="30" x2="116" y2="96" gradientUnits="userSpaceOnUse"><stop stopColor="#67e8f9"/><stop offset="1" stopColor="#0891b2"/></linearGradient></defs>
        <ellipse cx="80" cy="106" rx="48" ry="9" fill="#0891b2" opacity=".12"/>
        <rect x="34" y="24" width="92" height="72" rx="12" fill="white" stroke="#bae6fd" strokeWidth="2"/>
        <rect x="46" y="68" width="12" height="18" rx="3" fill="#bae6fd"/>
        <rect x="64" y="56" width="12" height="30" rx="3" fill="#7dd3fc"/>
        <rect x="82" y="44" width="12" height="42" rx="3" fill={`url(#${uid}-a)`}/>
        <rect x="100" y="60" width="12" height="26" rx="3" fill="#38bdf8"/>
        <path d="M46 56l18-10 18 6 20-14" stroke="#0284c7" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="102" cy="38" r="4" fill="#0284c7"/>
        <path d="M126 84l3 6 6 3-6 3-3 6-3-6-6-3 6-3 3-6Z" fill="#67e8f9"/>
      </svg>
    )
  }
  if (index === 0) {
    return (
      <svg viewBox="0 0 160 120" fill="none" aria-hidden="true">
        <defs><linearGradient id={`${uid}-a`} x1="44" y1="30" x2="116" y2="100" gradientUnits="userSpaceOnUse"><stop stopColor="#86efac"/><stop offset="1" stopColor="#15803d"/></linearGradient></defs>
        <ellipse cx="80" cy="106" rx="46" ry="9" fill="#16a34a" opacity=".12"/>
        <rect x="38" y="22" width="84" height="76" rx="12" fill="white" stroke="#bbf7d0" strokeWidth="2"/>
        <rect x="46" y="30" width="26" height="32" rx="6" fill={`url(#${uid}-a)`}/>
        <circle cx="59" cy="43" r="6" fill="white" opacity=".8"/>
        <path d="M51 58c2-5 14-5 16 0" stroke="white" strokeWidth="2" strokeLinecap="round"/>
        <rect x="80" y="34" width="34" height="6" rx="3" fill="#dcfce7"/>
        <rect x="80" y="46" width="24" height="5" rx="2.5" fill="#ecfdf5"/>
        <rect x="46" y="74" width="68" height="6" rx="3" fill="#dcfce7"/>
        <rect x="46" y="84" width="48" height="5" rx="2.5" fill="#f0fdf4"/>
        <circle cx="114" cy="26" r="10" fill="#ecfdf5" stroke="#86efac" strokeWidth="2"/>
        <path d="M110 26l3 3 5-6" stroke="#15803d" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    )
  }
  if (index === 1) {
    return (
      <svg viewBox="0 0 160 120" fill="none" aria-hidden="true">
        <defs><linearGradient id={`${uid}-a`} x1="40" y1="30" x2="120" y2="100" gradientUnits="userSpaceOnUse"><stop stopColor="#5eead4"/><stop offset="1" stopColor="#0f766e"/></linearGradient></defs>
        <ellipse cx="80" cy="106" rx="52" ry="9" fill="#0f766e" opacity=".12"/>
        <rect x="24" y="24" width="112" height="60" rx="9" fill={`url(#${uid}-a)`}/>
        <rect x="31" y="31" width="98" height="46" rx="5" fill="#ecfdf5"/>
        <path d="M40 42h34M40 52h48M40 62h28" stroke="#86efac" strokeWidth="3" strokeLinecap="round"/>
        <rect x="100" y="44" width="20" height="24" rx="3" fill="#a7f3d0" opacity=".8"/>
        <rect x="36" y="92" width="34" height="8" rx="3" fill="#99f6e4"/>
        <rect x="90" y="92" width="34" height="8" rx="3" fill="#99f6e4"/>
        <circle cx="126" cy="34" r="9" fill="#d1fae5" stroke="#5eead4" strokeWidth="2"/><path d="M122 34l3 3 5-6" stroke="#0f766e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M28 96l2 4 4 2-4 2-2 4-2-4-4-2 4-2 2-4Z" fill="#5eead4" opacity=".7"/>
      </svg>
    )
  }
  if (index === 2) {
    return (
      <svg viewBox="0 0 160 120" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id={`${uid}-a`} x1="52" y1="26" x2="108" y2="104" gradientUnits="userSpaceOnUse"><stop stopColor="#86efac"/><stop offset="1" stopColor="#15803d"/></linearGradient>
          <linearGradient id={`${uid}-b`} x1="24" y1="40" x2="72" y2="100" gradientUnits="userSpaceOnUse"><stop stopColor="#bbf7d0"/><stop offset="1" stopColor="#4ade80"/></linearGradient>
          <linearGradient id={`${uid}-c`} x1="88" y1="40" x2="136" y2="100" gradientUnits="userSpaceOnUse"><stop stopColor="#d9f99d"/><stop offset="1" stopColor="#65a30d"/></linearGradient>
        </defs>
        <ellipse cx="80" cy="108" rx="52" ry="8" fill="#16a34a" opacity=".12"/>
        <circle cx="80" cy="42" r="17" fill={`url(#${uid}-a)`}/><circle cx="80" cy="37" r="6" fill="white" opacity=".7"/>
        <path d="M64 72c4-11 28-11 32 0" stroke={`url(#${uid}-a)`} strokeWidth="12" strokeLinecap="round"/>
        <circle cx="40" cy="58" r="13" fill={`url(#${uid}-b)`}/><circle cx="40" cy="54" r="4.5" fill="white" opacity=".7"/>
        <path d="M28 84c3-8 21-8 24 0" stroke={`url(#${uid}-b)`} strokeWidth="9" strokeLinecap="round"/>
        <circle cx="120" cy="58" r="13" fill={`url(#${uid}-c)`}/><circle cx="120" cy="54" r="4.5" fill="white" opacity=".7"/>
        <path d="M108 84c3-8 21-8 24 0" stroke={`url(#${uid}-c)`} strokeWidth="9" strokeLinecap="round"/>
        <path d="M132 28l2.5 5 5 2.5-5 2.5-2.5 5-2.5-5-5-2.5 5-2.5 2.5-5Z" fill="#86efac"/>
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 160 120" fill="none" aria-hidden="true">
      <defs><linearGradient id={`${uid}-a`} x1="40" y1="28" x2="120" y2="98" gradientUnits="userSpaceOnUse"><stop stopColor="#a3e635"/><stop offset="1" stopColor="#15803d"/></linearGradient></defs>
      <ellipse cx="80" cy="106" rx="48" ry="9" fill="#16a34a" opacity=".12"/>
      <rect x="30" y="24" width="92" height="70" rx="11" fill="white" stroke="#bbf7d0" strokeWidth="2"/>
      <rect x="42" y="64" width="12" height="20" rx="3" fill="#bbf7d0"/>
      <rect x="60" y="52" width="12" height="32" rx="3" fill="#86efac"/>
      <rect x="78" y="42" width="12" height="42" rx="3" fill={`url(#${uid}-a)`}/>
      <rect x="96" y="58" width="12" height="26" rx="3" fill="#4ade80"/>
      <circle cx="104" cy="44" r="15" fill="#f0fdf4" stroke="#4ade80" strokeWidth="3"/>
      <path d="M114 54l8 8" stroke="#4ade80" strokeWidth="4" strokeLinecap="round"/>
      <path d="M98 44l4 4 7-8" stroke="#15803d" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M126 86l2.5 5 5 2.5-5 2.5-2.5 5-2.5-5-5-2.5 5-2.5 2.5-5Z" fill="#a3e635"/>
    </svg>
  )
}

function HiwHeroScene() {
  return (
    <svg viewBox="0 0 480 440" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="hiw-hero-orb" x1="160" y1="90" x2="330" y2="330" gradientUnits="userSpaceOnUse"><stop stopColor="#ddd6fe"/><stop offset=".55" stopColor="#a78bfa"/><stop offset="1" stopColor="#6d28d9"/></linearGradient>
        <linearGradient id="hiw-hero-body" x1="170" y1="200" x2="320" y2="360" gradientUnits="userSpaceOnUse"><stop stopColor="#8b5cf6"/><stop offset="1" stopColor="#4c1d95"/></linearGradient>
        <linearGradient id="hiw-hero-book" x1="60" y1="250" x2="170" y2="360" gradientUnits="userSpaceOnUse"><stop stopColor="#5eead4"/><stop offset="1" stopColor="#0d9488"/></linearGradient>
        <linearGradient id="hiw-hero-card" x1="320" y1="220" x2="430" y2="330" gradientUnits="userSpaceOnUse"><stop stopColor="#ffffff"/><stop offset="1" stopColor="#e0f2fe"/></linearGradient>
        <filter id="hiw-hero-glow" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="10" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
      </defs>
      <ellipse cx="240" cy="392" rx="140" ry="22" fill="#6d28d9" opacity=".14"/>
      <circle cx="240" cy="212" r="148" fill="url(#hiw-hero-orb)" opacity=".12"/>
      <circle cx="240" cy="212" r="120" stroke="#c4b5fd" strokeWidth="2" opacity=".5"/>
      <circle cx="240" cy="212" r="98" stroke="#ddd6fe" strokeWidth="1.5" opacity=".6" strokeDasharray="4 8"/>
      <ellipse cx="240" cy="330" rx="74" ry="16" fill="#6d28d9" opacity=".18"/>
      <path d="M196 300c-8-44-6-78 14-96 10-9 22-13 30-13s20 4 30 13c20 18 22 52 14 96" fill="url(#hiw-hero-body)"/>
      <rect x="206" y="300" width="68" height="26" rx="13" fill="#4c1d95" opacity=".85"/>
      <circle cx="240" cy="212" r="58" fill="url(#hiw-hero-orb)" filter="url(#hiw-hero-glow)"/>
      <ellipse cx="220" cy="190" rx="20" ry="12" fill="white" opacity=".4"/>
      <circle cx="220" cy="210" r="8" fill="white"/><circle cx="260" cy="210" r="8" fill="white"/>
      <circle cx="221" cy="209" r="3.5" fill="#3b0764"/><circle cx="261" cy="209" r="3.5" fill="#3b0764"/>
      <path d="M222 234c7 8 29 8 36 0" stroke="white" strokeWidth="4" strokeLinecap="round"/>
      <path d="M240 154v-18" stroke="#a78bfa" strokeWidth="5" strokeLinecap="round"/><circle cx="240" cy="130" r="8" fill="#fbbf24" filter="url(#hiw-hero-glow)"/>
      <circle cx="240" cy="212" r="84" stroke="url(#hiw-hero-orb)" strokeWidth="3" opacity=".4"/>
      <g>
        <path d="M88 296c-14-10-34-12-52-8v70c18-4 38-2 52 8v-70Z" fill="url(#hiw-hero-book)"/>
        <path d="M88 296c14-10 34-12 52-8v70c-18-4-38-2-52 8v-70Z" fill="#2dd4bf"/>
        <path d="M88 296c-10-7-26-9-40-7v58c14-2 30 0 40 6v-57Z" fill="white" opacity=".9"/>
        <path d="M88 296v57" stroke="#0f766e" strokeWidth="2" opacity=".25"/>
        <g stroke="#99f6e4" strokeWidth="3" strokeLinecap="round"><path d="M60 312h18M60 322h15"/><path d="M98 312h18M98 322h15"/></g>
      </g>
      <g transform="rotate(-8 382 268)">
        <rect x="330" y="222" width="104" height="76" rx="14" fill="url(#hiw-hero-card)" stroke="white" strokeWidth="2"/>
        <circle cx="354" cy="246" r="10" fill="#e0f2fe" stroke="#7dd3fc" strokeWidth="2"/><path d="M350 246l3 3 5-6" stroke="#0284c7" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
        <rect x="372" y="240" width="46" height="6" rx="3" fill="#bae6fd"/>
        <rect x="346" y="268" width="72" height="6" rx="3" fill="#e0f2fe"/>
        <rect x="346" y="280" width="54" height="6" rx="3" fill="#eff6ff"/>
      </g>
      <g fill="#c4b5fd">
        <path d="M382 96l5 11 11 5-11 5-5 11-5-11-11-5 11-5 5-11Z"/>
        <path d="M100 148l4 8 8 4-8 4-4 8-4-8-8-4 8-4 4-8Z" opacity=".8"/>
        <path d="M404 176l3 7 7 3-7 3-3 7-3-7-7-3 7-3 3-7Z" opacity=".7"/>
      </g>
      <g fill="#fbbf24"><circle cx="86" cy="214" r="5"/><circle cx="408" cy="118" r="4" opacity=".8"/><circle cx="330" cy="376" r="4" opacity=".7"/><circle cx="150" cy="96" r="3.5" opacity=".8"/></g>
      <g fill="#5eead4"><circle cx="420" cy="330" r="4" opacity=".8"/><circle cx="62" cy="330" r="3.5" opacity=".7"/></g>
    </svg>
  )
}

function HiwAiScene() {
  return (
    <svg viewBox="0 0 360 380" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="hiw-ai-orb" x1="110" y1="60" x2="260" y2="270" gradientUnits="userSpaceOnUse"><stop stopColor="#ddd6fe"/><stop offset=".5" stopColor="#a78bfa"/><stop offset="1" stopColor="#5b21b6"/></linearGradient>
        <linearGradient id="hiw-ai-body" x1="120" y1="200" x2="250" y2="330" gradientUnits="userSpaceOnUse"><stop stopColor="#8b5cf6"/><stop offset="1" stopColor="#4c1d95"/></linearGradient>
        <filter id="hiw-ai-glow" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="9" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
      </defs>
      <ellipse cx="180" cy="342" rx="108" ry="18" fill="#6d28d9" opacity=".14"/>
      <circle cx="180" cy="188" r="124" fill="#a78bfa" opacity=".1"/>
      <circle cx="180" cy="188" r="100" stroke="#c4b5fd" strokeWidth="2" opacity=".45" strokeDasharray="5 9"/>
      <ellipse cx="180" cy="300" rx="58" ry="13" fill="#4c1d95" opacity=".2"/>
      <path d="M144 276c-6-36-4-64 12-78 8-7 17-10 24-10s16 3 24 10c16 14 18 42 12 78" fill="url(#hiw-ai-body)"/>
      <rect x="150" y="274" width="60" height="22" rx="11" fill="#4c1d95" opacity=".85"/>
      <circle cx="180" cy="188" r="48" fill="url(#hiw-ai-orb)" filter="url(#hiw-ai-glow)"/>
      <ellipse cx="164" cy="170" rx="16" ry="10" fill="white" opacity=".42"/>
      <circle cx="164" cy="188" r="6.5" fill="white"/><circle cx="196" cy="188" r="6.5" fill="white"/>
      <circle cx="165" cy="187" r="3" fill="#3b0764"/><circle cx="197" cy="187" r="3" fill="#3b0764"/>
      <path d="M166 208c6 7 22 7 28 0" stroke="white" strokeWidth="3.4" strokeLinecap="round"/>
      <path d="M180 140v-14" stroke="#a78bfa" strokeWidth="4" strokeLinecap="round"/><circle cx="180" cy="120" r="6.5" fill="#fbbf24"/>
      <g transform="rotate(-7 70 120)">
        <rect x="24" y="86" width="92" height="64" rx="12" fill="white" stroke="#ddd6fe" strokeWidth="2"/>
        <rect x="36" y="98" width="44" height="6" rx="3" fill="#ddd6fe"/>
        <rect x="36" y="110" width="62" height="5" rx="2.5" fill="#ede9fe"/>
        <rect x="36" y="121" width="50" height="5" rx="2.5" fill="#f5f3ff"/>
      </g>
      <g transform="rotate(7 300 250)">
        <rect x="258" y="214" width="86" height="60" rx="12" fill="white" stroke="#bae6fd" strokeWidth="2"/>
        <circle cx="278" cy="234" r="9" fill="#e0f2fe" stroke="#7dd3fc" strokeWidth="2"/><path d="M274 234l3 3 5-6" stroke="#0284c7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <rect x="292" y="230" width="38" height="5" rx="2.5" fill="#bae6fd"/>
        <rect x="270" y="252" width="60" height="5" rx="2.5" fill="#e0f2fe"/>
      </g>
      <g fill="#c4b5fd">
        <path d="M300 74l4 9 9 4-9 4-4 9-4-9-9-4 9-4 4-9Z"/>
        <path d="M58 220l3 7 7 3-7 3-3 7-3-7-7-3 7-3 3-7Z" opacity=".8"/>
      </g>
      <g fill="#fbbf24"><circle cx="66" cy="70" r="4"/><circle cx="308" cy="150" r="3.5" opacity=".8"/><circle cx="86" cy="300" r="3" opacity=".7"/></g>
    </svg>
  )
}

function Steps({ steps, variant = 'students' }: { steps: { title: string; text: string }[]; variant?: 'students' | 'parents' | 'teachers' }) {
  const { ref, inView } = useInView<HTMLOListElement>()
  return (
    <ol ref={ref} className={`hiw-steps hiw-steps-${variant}${inView ? ' is-visible' : ''}`}>
      {steps.map((s, i) => (
        <li key={s.title} className="hiw-step" style={{ '--i': i } as CSSProperties}>
          <div className="hiw-step-card">
            <span className="hiw-step-orb" aria-hidden="true" />
            <span className="hiw-step-no">{i + 1}</span>
            <span className={`hiw-step-icon ${STEP_TINTS[i % STEP_TINTS.length]}`}><Icon name={STEP_ICONS[i % STEP_ICONS.length]} size={18} /></span>
            <div className="hiw-step-art" aria-hidden="true"><HiwStepScene variant={variant} index={i} /></div>
            <h3>{s.title}</h3>
            <p className="muted small">{s.text}</p>
          </div>
        </li>
      ))}
    </ol>
  )
}

function CtaBand({ className }: { className?: string } = {}) {
  return (
    <section className={`site-section${className ? ` ${className}` : ''}`}>
      <div className="site-container">
        <div className="cta-band">
          <div className="cta-deco" aria-hidden="true">
            <span className="cta-deco-icon cta-sparkles"><Icon name="sparkles" size={20} /></span>
            <span className="cta-deco-icon cta-book"><Icon name="book" size={20} /></span>
            <span className="cta-deco-icon cta-trophy"><Icon name="trophy" size={20} /></span>
            <span className="cta-deco-icon cta-star"><Icon name="star" size={20} /></span>
          </div>
          <div>
            <h2>Start learning with Googols today</h2>
            <p>Free to start. Set up your syllabus and class in a minute.</p>
          </div>
          <div className="row">
            <Link to="/register" className="btn btn-light">Sign up free</Link>
            <Link to="/how-it-works" className="btn btn-glass">See how it works</Link>
          </div>
        </div>
      </div>
    </section>
  )
}

const STUDENT_STEPS = [
  { title: 'Sign up', text: 'Create a free account with your email or Google.' },
  { title: 'Pick your class', text: 'Choose your board, academic year, class and learning language.' },
  { title: 'Learn and ask', text: 'Read lessons and ask the AI teacher whenever you are stuck.' },
  { title: 'Practise and grow', text: 'Take chapter quizzes, earn XP and badges, and keep your streak.' },
]

const STEP_ICONS: IconName[] = ['sparkles', 'grad', 'send', 'trophy']
const STEP_TINTS = ['tint-indigo', 'tint-teal', 'tint-sky', 'tint-amber']

// ---------- Features

function FeatureScene({ kind }: { kind: 'ai' | 'lessons' | 'quizzes' | 'rewards' | 'parents' | 'teachers' }) {
  if (kind === 'ai') {
    return (
      <svg className="fc-scene" viewBox="0 0 220 180" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="ai-orb" x1="40" y1="30" x2="160" y2="150" gradientUnits="userSpaceOnUse"><stop stopColor="#c4b5fd"/><stop offset="1" stopColor="#7c3aed"/></linearGradient>
          <linearGradient id="ai-ring" x1="60" y1="60" x2="160" y2="140" gradientUnits="userSpaceOnUse"><stop stopColor="#ddd6fe" stopOpacity=".9"/><stop offset="1" stopColor="#8b5cf6" stopOpacity=".2"/></linearGradient>
          <filter id="ai-glow" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="6" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
        </defs>
        <ellipse cx="110" cy="155" rx="52" ry="10" fill="#7c3aed" opacity=".12"/>
        <circle cx="110" cy="82" r="46" fill="url(#ai-orb)" opacity=".18"/>
        <circle cx="110" cy="78" r="34" fill="url(#ai-orb)" filter="url(#ai-glow)"/>
        <ellipse cx="98" cy="66" rx="12" ry="8" fill="white" opacity=".35"/>
        <path d="M110 44c22 0 40 14 40 34s-18 34-40 34-40-14-40-34 18-34 40-34Z" stroke="url(#ai-ring)" strokeWidth="3" opacity=".7"/>
        <path d="M78 78c10-18 54-18 64 0" stroke="white" strokeOpacity=".45" strokeWidth="3" strokeLinecap="round"/>
        <circle cx="96" cy="74" r="5" fill="white"/><circle cx="124" cy="74" r="5" fill="white"/>
        <circle cx="97" cy="73" r="2.5" fill="#4c1d95"/><circle cx="125" cy="73" r="2.5" fill="#4c1d95"/>
        <path d="M100 90c4 5 16 5 20 0" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
        <g fill="#c4b5fd"><circle cx="44" cy="52" r="3"/><circle cx="176" cy="46" r="4" opacity=".7"/><circle cx="162" cy="128" r="2.5"/><circle cx="52" cy="132" r="2"/></g>
        <path d="M168 30l4 8 8 4-8 4-4 8-4-8-8-4 8-4 4-8Z" fill="#ddd6fe"/><path d="M46 38l3 6 6 3-6 3-3 6-3-6-6-3 6-3 3-6Z" fill="#a78bfa" opacity=".7"/>
      </svg>
    )
  }
  if (kind === 'lessons') {
    return (
      <svg className="fc-scene" viewBox="0 0 220 180" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="bk-l" x1="70" y1="50" x2="110" y2="140" gradientUnits="userSpaceOnUse"><stop stopColor="#99f6e4"/><stop offset="1" stopColor="#14b8a6"/></linearGradient>
          <linearGradient id="bk-r" x1="110" y1="50" x2="160" y2="140" gradientUnits="userSpaceOnUse"><stop stopColor="#5eead4"/><stop offset="1" stopColor="#0d9488"/></linearGradient>
          <linearGradient id="bk-pg" x1="110" y1="45" x2="110" y2="145" gradientUnits="userSpaceOnUse"><stop stopColor="#fff"/><stop offset="1" stopColor="#ccfbf1"/></linearGradient>
        </defs>
        <ellipse cx="110" cy="152" rx="58" ry="10" fill="#0d9488" opacity=".12"/>
        <path d="M110 58c-10-10-28-14-48-12v86c20-2 38 2 48 12V58Z" fill="url(#bk-l)"/>
        <path d="M110 58c10-10 28-14 48-12v86c-20-2-38 2-48 12V58Z" fill="url(#bk-r)"/>
        <path d="M110 58c-8-8-24-11-42-9v78c18-2 34 2 42 10V58Z" fill="url(#bk-pg)" opacity=".95"/>
        <path d="M110 58c8-8 24-11 42-9v78c-18-2-34 2-42 10V58Z" fill="url(#bk-pg)" opacity=".9"/>
        <path d="M110 58v79" stroke="#0f766e" strokeWidth="2" opacity=".25"/>
        <g stroke="#5eead4" strokeWidth="3" strokeLinecap="round"><path d="M78 72h22M78 82h20M78 92h16"/><path d="M120 72h22M120 82h20M120 92h16"/></g>
        <rect x="34" y="110" width="28" height="36" rx="3" fill="#2dd4bf" opacity=".35" transform="rotate(-12 48 128)"/>
        <rect x="158" y="105" width="26" height="34" rx="3" fill="#99f6e4" opacity=".45" transform="rotate(10 171 122)"/>
        <circle cx="168" cy="42" r="12" fill="#ccfbf1" stroke="#5eead4" strokeWidth="2"/><path d="M164 42l3 3 6-7" stroke="#0d9488" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    )
  }
  if (kind === 'quizzes') {
    return (
      <svg className="fc-scene" viewBox="0 0 220 180" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="qz-bolt" x1="90" y1="30" x2="130" y2="130" gradientUnits="userSpaceOnUse"><stop stopColor="#fde68a"/><stop offset="1" stopColor="#f59e0b"/></linearGradient>
          <linearGradient id="qz-card" x1="40" y1="60" x2="120" y2="150" gradientUnits="userSpaceOnUse"><stop stopColor="#fff"/><stop offset="1" stopColor="#fef3c7"/></linearGradient>
          <filter id="qz-glow" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
        </defs>
        <ellipse cx="112" cy="154" rx="54" ry="10" fill="#f59e0b" opacity=".12"/>
        <rect x="52" y="58" width="76" height="92" rx="10" fill="url(#qz-card)" stroke="#fde68a" strokeWidth="2" transform="rotate(-6 90 104)"/>
        <g transform="rotate(-6 90 104)" stroke="#fbbf24" strokeWidth="3" strokeLinecap="round"><path d="M66 78h40M66 90h32M66 102h36"/></g>
        <circle cx="142" cy="72" r="28" fill="#fef3c7" stroke="#fcd34d" strokeWidth="3"/>
        <path d="M142 52l7 14 15 2-11 10 3 15-14-8-14 8 3-15-11-10 15-2 7-14Z" fill="url(#qz-bolt)" filter="url(#qz-glow)"/>
        <g fill="#fde68a"><path d="M42 42l3 6 6 3-6 3-3 6-3-6-6-3 6-3 3-6Z"/><path d="M178 118l2.5 5 5 2.5-5 2.5-2.5 5-2.5-5-5-2.5 5-2.5 2.5-5Z" opacity=".8"/></g>
        <circle cx="176" cy="52" r="4" fill="#fbbf24" opacity=".6"/><circle cx="38" cy="128" r="3" fill="#f59e0b" opacity=".5"/>
      </svg>
    )
  }
  if (kind === 'rewards') {
    return (
      <svg className="fc-scene" viewBox="0 0 220 180" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="rw-cup" x1="85" y1="40" x2="135" y2="120" gradientUnits="userSpaceOnUse"><stop stopColor="#fde68a"/><stop offset=".5" stopColor="#fbbf24"/><stop offset="1" stopColor="#d97706"/></linearGradient>
          <linearGradient id="rw-shine" x1="90" y1="45" x2="110" y2="100" gradientUnits="userSpaceOnUse"><stop stopColor="white" stopOpacity=".7"/><stop offset="1" stopColor="white" stopOpacity="0"/></linearGradient>
        </defs>
        <ellipse cx="110" cy="156" rx="50" ry="10" fill="#ec4899" opacity=".1"/>
        <path d="M88 52h44v18c0 18-10 30-22 30s-22-12-22-30V52Z" fill="url(#rw-cup)"/>
        <path d="M88 58H76c-6 0-10 5-10 11s4 11 10 11h14" stroke="#f59e0b" strokeWidth="5" strokeLinecap="round"/>
        <path d="M132 58h12c6 0 10 5 10 11s-4 11-10 11h-14" stroke="#f59e0b" strokeWidth="5" strokeLinecap="round"/>
        <path d="M94 52h14v30c-8-4-14-14-14-24v-6Z" fill="url(#rw-shine)"/>
        <rect x="102" y="100" width="16" height="16" rx="2" fill="#f59e0b"/>
        <rect x="92" y="114" width="36" height="8" rx="4" fill="#fbbf24"/>
        <rect x="86" y="120" width="48" height="10" rx="5" fill="#f59e0b"/>
        <path d="M110 66l4 8 9 1-7 6 2 9-8-5-8 5 2-9-7-6 9-1 4-8Z" fill="#fff7ed"/>
        <g fill="#f9a8d4"><circle cx="46" cy="60" r="4"/><circle cx="176" cy="68" r="3" opacity=".8"/><circle cx="58" cy="126" r="2.5"/></g>
        <g fill="#fde68a"><path d="M170 40l3 6 6 3-6 3-3 6-3-6-6-3 6-3 3-6Z"/><path d="M52 42l2 4 4 2-4 2-2 4-2-4-4-2 4-2 2-4Z" opacity=".8"/></g>
        <circle cx="160" cy="120" r="10" fill="#fce7f3" stroke="#f9a8d4" strokeWidth="2"/><path d="M156 120l3 3 6-6" stroke="#ec4899" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    )
  }
  if (kind === 'parents') {
    return (
      <svg className="fc-scene" viewBox="0 0 220 180" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="sh-fill" x1="80" y1="35" x2="140" y2="145" gradientUnits="userSpaceOnUse"><stop stopColor="#7dd3fc"/><stop offset="1" stopColor="#0284c7"/></linearGradient>
          <linearGradient id="sh-in" x1="90" y1="50" x2="130" y2="130" gradientUnits="userSpaceOnUse"><stop stopColor="#e0f2fe"/><stop offset="1" stopColor="#bae6fd"/></linearGradient>
          <filter id="sh-glow" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="6" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
        </defs>
        <ellipse cx="110" cy="154" rx="50" ry="10" fill="#0ea5e9" opacity=".12"/>
        <path d="M110 38l46 18v36c0 30-20 52-46 62-26-10-46-32-46-62V56l46-18Z" fill="url(#sh-fill)" filter="url(#sh-glow)" opacity=".95"/>
        <path d="M110 48l36 14v30c0 24-16 42-36 50-20-8-36-26-36-50V62l36-14Z" fill="url(#sh-in)"/>
        <path d="M95 90l11 11 22-24" stroke="#0284c7" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M110 48l36 14v30c0 24-16 42-36 50V48Z" fill="white" opacity=".12"/>
        <g fill="#bae6fd"><circle cx="48" cy="56" r="3.5"/><circle cx="170" cy="64" r="4" opacity=".7"/><circle cx="164" cy="128" r="3"/></g>
        <circle cx="52" cy="120" r="12" fill="#e0f2fe" stroke="#7dd3fc" strokeWidth="2" opacity=".8"/><path d="M47 120h10M52 115v10" stroke="#0284c7" strokeWidth="2.2" strokeLinecap="round"/>
      </svg>
    )
  }
  return (
    <svg className="fc-scene" viewBox="0 0 220 180" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="tc-cap" x1="70" y1="50" x2="150" y2="110" gradientUnits="userSpaceOnUse"><stop stopColor="#86efac"/><stop offset="1" stopColor="#16a34a"/></linearGradient>
        <linearGradient id="tc-book" x1="130" y1="90" x2="180" y2="140" gradientUnits="userSpaceOnUse"><stop stopColor="#d9f99d"/><stop offset="1" stopColor="#65a30d"/></linearGradient>
      </defs>
      <ellipse cx="110" cy="154" rx="54" ry="10" fill="#22c55e" opacity=".12"/>
      <path d="M110 50l58 24-58 24-58-24 58-24Z" fill="url(#tc-cap)"/>
      <path d="M110 50l58 24-58 24V50Z" fill="white" opacity=".12"/>
      <path d="M72 83v22c0 0 16 12 38 12s38-12 38-12V83l-38 16-38-16Z" fill="#22c55e" opacity=".9"/>
      <path d="M152 74v34" stroke="#fbbf24" strokeWidth="3" strokeLinecap="round"/>
      <circle cx="152" cy="112" r="5" fill="#fbbf24"/><path d="M152 112l-5 12h10l-5-12Z" fill="#f59e0b"/>
      <rect x="128" y="110" width="46" height="34" rx="5" fill="url(#tc-book)" opacity=".9"/>
      <path d="M151 110v34" stroke="#4d7c0f" strokeWidth="2" opacity=".3"/>
      <g stroke="white" strokeWidth="2.5" strokeLinecap="round" opacity=".7"><path d="M136 120h10M136 127h8"/></g>
      <g fill="#bbf7d0"><circle cx="44" cy="58" r="3.5"/><circle cx="176" cy="50" r="3"/><circle cx="48" cy="130" r="2.5"/></g>
      <path d="M50 46l3 6 6 3-6 3-3 6-3-6-6-3 6-3 3-6Z" fill="#86efac" opacity=".8"/>
    </svg>
  )
}

export function FeaturesPage() {
  const detail: { icon: IconName; tint: string; kind: 'ai' | 'lessons' | 'quizzes' | 'rewards' | 'parents' | 'teachers'; title: string; text: string; points: string[] }[] = [
    { icon: 'sparkles', tint: 'tint-indigo', kind: 'ai', title: 'AI teacher', text: 'A patient tutor that never gets tired of questions.', points: ['Explains step by step at your class level', 'Malayalam or English replies', 'Quick buttons: explain simply, give an example, test me', 'Chats are saved so you can continue later'] },
    { icon: 'book', tint: 'tint-teal', kind: 'lessons', title: 'Lessons by syllabus', text: 'Clear lessons arranged by subject and chapter.', points: ['Board → year → class → subject → chapter', 'Textbook pages or diagrams to download', 'Mark lessons complete and track progress', 'Shows which lessons are from the textbook and which are teacher notes'] },
    { icon: 'bolt', tint: 'tint-amber', kind: 'quizzes', title: 'Quizzes', text: 'Practise every chapter and learn from mistakes.', points: ['Up to 10 questions per quiz', 'Instant marks with explanations', 'Retake to improve your best score', 'Bonus XP for 90% and above'] },
    { icon: 'trophy', tint: 'tint-rose', kind: 'rewards', title: 'Rewards', text: 'Motivation that comes from real learning.', points: ['XP for lessons, chapters and quizzes', 'Levels and daily streaks', 'Badges such as Bookworm and Full marks', 'Class leaderboard (students can hide themselves)'] },
    { icon: 'shield', tint: 'tint-sky', kind: 'parents', title: 'For parents', text: 'Stay involved without hovering.', points: ['Link with a one-time code from your child', 'Give or withdraw consent for AI features', 'See level, XP, streak and recent rewards', 'Choose a plan for your child'] },
    { icon: 'grad', tint: 'tint-lime', kind: 'teachers', title: 'For teachers', text: 'Know where your class needs help.', points: ['Classrooms with a join code', 'Lessons and quiz averages per student', 'Chapters with the lowest scores highlighted', 'Remove students or close joining any time'] },
  ]
  return (
    <>
      <PageHero eyebrow="Features" title="Everything in Googols" text="Built around how school students actually learn: read, ask, practise and see progress." />
      <section className="site-section features-showcase">
        <div className="features-showcase-bg" aria-hidden="true">
          <span className="fs-blob fs-blob-a" />
          <span className="fs-blob fs-blob-b" />
          <span className="fs-blob fs-blob-c" />
          <span className="fs-blob fs-blob-d" />
          <span className="fs-sparkle fs-sparkle-a" />
          <span className="fs-sparkle fs-sparkle-b" />
          <span className="fs-sparkle fs-sparkle-c" />
          <span className="fs-sparkle fs-sparkle-d" />
          <span className="fs-sparkle fs-sparkle-e" />
          <span className="fs-sparkle fs-sparkle-f" />
        </div>
        <div className="site-container feature-detail">
          {detail.map(d => (
            <article key={d.title} className={`card feature-row feature-row-${d.kind}`}>
              <div className="feature-card-decor" aria-hidden="true">
                <span className="fd-shape fd-shape-a" />
                <span className="fd-shape fd-shape-b" />
                <span className="fd-shape fd-shape-c" />
              </div>
              <div className="feature-card-scene" aria-hidden="true">
                <FeatureScene kind={d.kind} />
              </div>
              <div className="feature-card-main">
                <div className="feature-card-head">
                  <span className={`icon-tile lg ${d.tint}`}><Icon name={d.icon} /></span>
                  <div>
                    <h3>{d.title}</h3>
                    <p className="muted">{d.text}</p>
                  </div>
                </div>
                <ul className="check-list">{d.points.map(p => <li key={p}><Icon name="check" size={16} /> {p}</li>)}</ul>
              </div>
            </article>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  )
}

// ---------- How it works

export function HowItWorksPage() {
  const aiSteps: [string, string, string][] = [
    ['1', 'You ask', 'Your question, your class, subject and chapter.'],
    ['2', 'Safety check', 'Personal details and unsafe content are screened.'],
    ['3', 'Find your lesson', 'Googols looks up the matching approved lesson text.'],
    ['4', 'Teach', 'The AI explains at your level and shows the lesson it used.'],
  ]
  const { ref: aiRef, inView: aiInView } = useInView<HTMLDivElement>()
  const heroRef = useRef<HTMLElement | null>(null)
  useEffect(() => {
    const el = heroRef.current
    if (!el) return
    const mq = typeof window.matchMedia === 'function' ? window.matchMedia('(prefers-reduced-motion: reduce), (pointer: coarse)') : null
    if (mq?.matches) return
    let frame = 0
    const onMove = (event: PointerEvent) => {
      if (frame) return
      frame = requestAnimationFrame(() => {
        frame = 0
        const rect = el.getBoundingClientRect()
        const x = (event.clientX - rect.left) / rect.width - 0.5
        const y = (event.clientY - rect.top) / rect.height - 0.5
        el.style.setProperty('--hiw-px', x.toFixed(3))
        el.style.setProperty('--hiw-py', y.toFixed(3))
      })
    }
    const onLeave = () => {
      el.style.setProperty('--hiw-px', '0')
      el.style.setProperty('--hiw-py', '0')
    }
    el.addEventListener('pointermove', onMove)
    el.addEventListener('pointerleave', onLeave)
    return () => {
      cancelAnimationFrame(frame)
      el.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerleave', onLeave)
    }
  }, [])
  return (
    <>
      <section className="hiw-hero" ref={heroRef}>
        <div className="hiw-hero-bg" aria-hidden="true">
          <span className="hiw-orb hiw-orb-a" />
          <span className="hiw-orb hiw-orb-b" />
          <span className="hiw-orb hiw-orb-c" />
          <span className="hiw-spark hiw-spark-a" />
          <span className="hiw-spark hiw-spark-b" />
          <span className="hiw-spark hiw-spark-c" />
          <span className="hiw-spark hiw-spark-d" />
        </div>
        <div className="site-container hiw-hero-inner">
          <div className="hiw-hero-copy">
            <span className="eyebrow">How it works</span>
            <h1>Simple for <span className="hiw-grad">students, parents</span> and <span className="hiw-grad-2">teachers</span></h1>
            <p className="lead">Here is what each person does, start to finish.</p>
          </div>
          <div className="hiw-hero-art" aria-hidden="true"><HiwHeroScene /></div>
        </div>
      </section>

      <HiwSection
        eyebrow="Students"
        title="Learn in four steps"
        className="hiw-section hiw-section-students"
        scene={<div className="hiw-section-bg" aria-hidden="true"><span className="hiw-section-orb hiw-section-orb-a" /><span className="hiw-section-dots" /></div>}
      >
        <Steps steps={STUDENT_STEPS} variant="students" />
      </HiwSection>

      <HiwSection
        eyebrow="Parents"
        title="Stay in control"
        className="hiw-section hiw-section-parents"
        scene={<div className="hiw-section-bg" aria-hidden="true"><span className="hiw-section-orb hiw-section-orb-b" /><span className="hiw-section-dots" /></div>}
      >
        <Steps steps={[
          { title: 'Get the code', text: 'Your child opens Family in Googols and taps Create code.' },
          { title: 'Link your account', text: 'Sign up as yourself, open Link a child and enter the code.' },
          { title: 'Give consent', text: 'Read the short notice and agree. The AI teacher switches on for your child.' },
          { title: 'Follow progress', text: 'See lessons, streaks and rewards. Withdraw consent any time.' },
        ]} variant="parents" />
      </HiwSection>

      <HiwSection
        eyebrow="Teachers"
        title="Bring your class"
        className="hiw-section hiw-section-teachers"
        scene={<div className="hiw-section-bg" aria-hidden="true"><span className="hiw-section-orb hiw-section-orb-c" /><span className="hiw-section-dots" /></div>}
      >
        <Steps steps={[
          { title: 'Get teacher access', text: 'Contact us and we enable teacher access on your account.' },
          { title: 'Create a classroom', text: 'Pick the class and get a six-letter join code.' },
          { title: 'Students join', text: 'Students enter the code on their Family page.' },
          { title: 'See insights', text: 'Track lessons, quiz averages and the chapters that need attention.' },
        ]} variant="teachers" />
      </HiwSection>

      <HiwSection
        eyebrow="Behind the scenes"
        title="How the AI teacher answers"
        className="hiw-section hiw-section-ai"
        scene={<div className="hiw-section-bg" aria-hidden="true"><span className="hiw-section-orb hiw-section-orb-d" /><span className="hiw-section-dots" /></div>}
      >
        <div ref={aiRef} className={`hiw-ai${aiInView ? ' is-visible' : ''}`}>
          <div className="hiw-ai-art" aria-hidden="true"><HiwAiScene /></div>
          <div className="hiw-process">
            {aiSteps.map(([n, t, d], i) => (
              <div key={n} className="hiw-process-item" style={{ '--i': i } as CSSProperties}>
                <span className="hiw-process-no">{n}</span>
                <div>
                  <strong>{t}</strong>
                  <span className="muted small">{d}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </HiwSection>

      <CtaBand className="hiw-cta-section" />
    </>
  )
}

// ---------- About

export function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About us" title="Every child deserves a patient teacher" text="Googols is a learning platform for school students in Kerala, built to make good explanations available to every child, in their own language, at any hour." />
      <Section title="What we are">
        <div className="about-grid">
          <div className="card">
            <h3>Our mission</h3>
            <p className="muted">Help every student understand their lessons, not just memorise them, by pairing their own syllabus with an AI teacher that explains, checks understanding and encourages.</p>
          </div>
          <div className="card">
            <h3>What makes us different</h3>
            <p className="muted">We start from the student's actual syllabus and class. Answers come from approved lesson text first, and every answer shows whether it came from the lessons or is a general explanation.</p>
          </div>
          <div className="card">
            <h3>Who it's for</h3>
            <p className="muted">Students from Class 1 to 12 and entrance-exam learners, the parents who support them, and the teachers and schools who guide them.</p>
          </div>
        </div>
      </Section>
      <Section title="What we believe" tone="soft">
        <div className="values">
          {([
            ['globe', 'Learn in your language', 'Malayalam and English side by side, so language is never a barrier to understanding.'],
            ['shield', 'Safety and privacy first', 'Parental consent, no ads, no selling data, and careful screening of every AI answer.'],
            ['check', 'Honest AI', 'We show where answers come from and never pass off AI text as a textbook quote.'],
            ['trophy', 'Joy in learning', 'Progress, streaks and badges that reward real effort, not screen time.'],
          ] as [IconName, string, string][]).map(([icon, t, d]) => (
            <div key={t} className="value"><span className="icon-tile lg tint-indigo"><Icon name={icon} /></span><div><h3>{t}</h3><p className="muted small">{d}</p></div></div>
          ))}
        </div>
      </Section>
      <CtaBand />
    </>
  )
}

// ---------- Contact

export function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', topic: 'general', message: '', website: '' })
  const send = useMutation({ mutationFn: () => api.post('/contact', form) })
  const errs = fieldErrors(send.error)
  const set = (k: keyof typeof form) => (e: { target: { value: string } }) => setForm(f => ({ ...f, [k]: e.target.value }))
  function submit(e: FormEvent) {
    e.preventDefault()
    send.mutate()
  }
  return (
    <>
      <PageHero eyebrow="Contact us" title="We'd love to hear from you" text="Questions about Googols, bringing it to your school, or need help with your account? Send us a message." />
      <section className="site-section">
        <div className="site-container contact-grid">
          <div className="stack">
            <div className="card contact-item"><span className="icon-tile lg tint-indigo"><Icon name="send" /></span><div><strong>Email</strong><a href="mailto:wenothke@gmail.com">wenothke@gmail.com</a></div></div>
            <div className="card contact-item"><span className="icon-tile lg tint-teal"><Icon name="grad" /></span><div><strong>Schools and teachers</strong><span className="muted small">Choose "School or teacher" in the form and tell us about your school.</span></div></div>
            <div className="card contact-item"><span className="icon-tile lg tint-amber"><Icon name="shield" /></span><div><strong>Parents</strong><span className="muted small">Ask about consent, privacy or your child's account.</span></div></div>
          </div>
          <form className="card" onSubmit={submit} noValidate>
            {send.isSuccess ? (
              <div className="empty">
                <span className="icon-tile lg tint-lime"><Icon name="check" /></span>
                <h2>Thank you!</h2>
                <p className="muted">Your message has reached us. We'll reply to {form.email}.</p>
              </div>
            ) : (
              <>
                <h2>Send a message</h2>
                {send.isError && !Object.keys(errs).length && <div className="alert" role="alert">{errorMessage(send.error)}</div>}
                <div className="grid-2-even">
                  <div className="field"><label htmlFor="c-name">Your name</label><input id="c-name" className="input" value={form.name} onChange={set('name')} maxLength={100} />{errs.name && <span className="field-error">{errs.name}</span>}</div>
                  <div className="field"><label htmlFor="c-email">Email</label><input id="c-email" className="input" type="email" value={form.email} onChange={set('email')} maxLength={256} />{errs.email && <span className="field-error">{errs.email}</span>}</div>
                  <div className="field"><label htmlFor="c-phone">Phone (optional)</label><input id="c-phone" className="input" type="tel" value={form.phone} onChange={set('phone')} maxLength={20} /></div>
                  <div className="field"><label htmlFor="c-topic">Topic</label>
                    <select id="c-topic" className="input" value={form.topic} onChange={set('topic')}>
                      <option value="general">General question</option>
                      <option value="school">School or teacher</option>
                      <option value="parent">Parent</option>
                      <option value="support">Help with my account</option>
                      <option value="partnership">Partnership</option>
                    </select>
                  </div>
                </div>
                <div className="field"><label htmlFor="c-msg">Message</label><textarea id="c-msg" className="input" rows={6} value={form.message} onChange={set('message')} maxLength={2000} />{errs.message && <span className="field-error">{errs.message}</span>}</div>
                <div className="hp" aria-hidden="true"><label htmlFor="c-web">Website</label><input id="c-web" tabIndex={-1} autoComplete="off" value={form.website} onChange={set('website')} /></div>
                <button className="btn btn-primary" disabled={send.isPending}><Icon name="send" size={18} /> {send.isPending ? 'SendingÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Â ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã‚Â ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬ÃƒÂ¢Ã¢â‚¬Å¾Ã‚Â¢ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€¦Ã‚Â¡ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Â ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€¦Ã‚Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã‚Â¦ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¡ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€¦Ã‚Â¡ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Â ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã¢â‚¬Â¦Ãƒâ€šÃ‚Â¡ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€¦Ã‚Â¡ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¦' : 'Send message'}</button>
                <p className="hint" style={{ marginTop: 'var(--space-3)' }}>We use your details only to reply. See our <Link to="/privacy">privacy policy</Link>.</p>
              </>
            )}
          </form>
        </div>
      </section>
    </>
  )
}

function PageHero({ eyebrow, title, text }: { eyebrow: string; title: string; text: string }) {
  return (
    <section className="page-hero">
      <div className="site-container">
        <span className="eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        <p className="lead">{text}</p>
      </div>
    </section>
  )
}
