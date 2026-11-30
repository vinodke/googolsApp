import './brand.css'

const SRC = {
  wordmark: { dark: '/brand/googols-wordmark.png', light: '/brand/googols-wordmark-light.png', w: 490, h: 96 },
  full: { dark: '/brand/googols-logo.png', light: '/brand/googols-logo-light.png', white: '/brand/googols-logo-white.png', w: 895, h: 218 },
  mark: { src: '/brand/googols-mark.png', w: 247, h: 133 },
} as const

/**
 * Googols logo.
 * tone="auto" follows the light/dark theme; "light" is for dark backgrounds; "white" (full logo only) is for coloured panels.
 */
export function Logo({ kind = 'wordmark', tone = 'auto', height = 32, className = '' }: {
  kind?: 'wordmark' | 'full'
  tone?: 'auto' | 'dark' | 'light' | 'white'
  height?: number
  className?: string
}) {
  const s = SRC[kind]
  const width = Math.round((height * s.w) / s.h)
  const img = (src: string, extra = '') => <img src={src} alt="Googols" width={width} height={height} className={`logo-img${extra}`} decoding="async" />
  if (tone === 'auto') {
    return (
      <span className={`logo logo-auto ${className}`} style={{ height }}>
        {img(s.dark, ' logo-on-light')}
        {img(s.light, ' logo-on-dark')}
      </span>
    )
  }
  const src = tone === 'white' && kind === 'full' ? SRC.full.white : tone === 'light' || tone === 'white' ? s.light : s.dark
  return <span className={`logo ${className}`} style={{ height }}>{img(src)}</span>
}

/** The ∞ mark on its own, for tight spaces such as the phone top bar. */
export function LogoMark({ size = 36, className = '' }: { size?: number; className?: string }) {
  const width = Math.round((size * SRC.mark.w) / SRC.mark.h)
  return <img src={SRC.mark.src} alt="Googols" width={width} height={size} className={`logo-mark ${className}`} decoding="async" />
}
