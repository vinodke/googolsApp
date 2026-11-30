import type { ReactNode } from 'react'
import { GalaxyStarfield } from '../features/site/GalaxyStarfield'
import { Logo } from './Brand'
import { Icon } from './Icons'
import { useTheme } from './theme'
import './layout.css'
import './auth.css'

const ART = {
  moon: '/images/space/moon-kids.png',
  rocket: '/images/space/rocket-kids.png',
  stars: '/images/space/star-kids.png',
  saturn: '/images/space/saturn.png',
} as const

/** Split screen for sign-in, sign-up and onboarding: animated space panel on the left, form on the right. */
export function AuthShell({ children }: { children: ReactNode }) {
  useTheme()
  return (
    <div className="auth-page">
      <aside className="auth-art">
        <GalaxyStarfield seed={29} />
        <div className="auth-nebula" aria-hidden="true" />
        <div className="auth-scene" aria-hidden="true">
          <img className="auth-saturn" src={ART.saturn} alt="" />
          <div className="auth-rocket-path"><img className="auth-rocket" src={ART.rocket} alt="" /></div>
          <img className="auth-moon" src={ART.moon} alt="" />
          <img className="auth-stars" src={ART.stars} alt="" />
        </div>

        <a href="/" className="brand auth-logo" aria-label="Googols home"><Logo kind="full" tone="white" height={58} /></a>
        <div className="auth-copy">
          <h2>Learn Smarter.<br /><span>Grow Further.</span></h2>
          <ul className="auth-points">
            <li><Icon name="sparkles" /> An AI teacher that explains in Malayalam or English</li>
            <li><Icon name="book" /> Your own syllabus, class and subjects</li>
            <li><Icon name="trophy" /> Earn XP, level up and keep your streak</li>
          </ul>
        </div>
        <div className="auth-chat">
          <span className="auth-chat-who">AI teacher</span>
          <p lang="ml">നമുക്ക് ഇന്നത്തെ പാഠം തുടങ്ങാം!</p>
          <span className="auth-typing"><i /><i /><i /></span>
        </div>
      </aside>

      <div className="auth-form-wrap">
        <div className="auth-aurora" aria-hidden="true"><i /><i /><i /></div>
        <a href="/" className="auth-mobile-brand" aria-label="Googols home">
          <GalaxyStarfield seed={53} network={false} />
          <span className="auth-mobile-inner">
            <Logo kind="full" tone="white" height={44} />
            <span className="auth-mobile-line">Learn Smarter. Grow Further.</span>
          </span>
          <img className="auth-mobile-rocket" src={ART.rocket} alt="" aria-hidden="true" />
          <img className="auth-mobile-moon" src={ART.moon} alt="" aria-hidden="true" />
        </a>
        <div className="auth-card-frame">{children}</div>
      </div>
    </div>
  )
}
