import type { ReactNode } from 'react'
import { Logo } from './Brand'
import { Icon } from './Icons'
import { useTheme } from './theme'
import './layout.css'

/** Split screen for sign-in, sign-up and onboarding: brand panel on the left, form on the right. */
export function AuthShell({ children }: { children: ReactNode }) {
  useTheme()
  return (
    <div className="auth-page">
      <aside className="auth-art">
        <a href="/" className="brand" style={{ textDecoration: 'none', position: 'relative', zIndex: 1 }}><Logo kind="full" tone="white" height={58} /></a>
        <div>
          <h2>Learn Smarter. Grow Further.</h2>
          <ul className="auth-points">
            <li><Icon name="sparkles" /> An AI teacher that explains in Malayalam or English</li>
            <li><Icon name="book" /> Your own syllabus, class and subjects</li>
            <li><Icon name="trophy" /> Earn XP, level up and keep your streak</li>
          </ul>
        </div>
        <span style={{ opacity: 0.75, fontSize: 'var(--text-sm)', position: 'relative', zIndex: 1 }}>googols.in</span>
      </aside>
      <div className="auth-form-wrap fade-in">
        <a href="/" className="auth-mobile-brand" aria-label="Googols home">
          <Logo kind="full" height={52} />
        </a>
        {children}
      </div>
    </div>
  )
}
