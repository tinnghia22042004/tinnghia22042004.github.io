import { useId } from 'react'

// Small hand-made decorations. They carry no information; they set the tone.

export function Sparkle({ className, color = '#ff2e93' }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden>
      <path d="M50 0c4 28 18 42 50 50-32 8-46 22-50 50-4-28-18-42-50-50 32-8 46-22 50-50Z" fill={color} />
    </svg>
  )
}

export function Starburst({ className, color = '#ffd23f' }: { className?: string; color?: string }) {
  const points = Array.from({ length: 16 }, (_, i) => {
    const r = i % 2 === 0 ? 48 : 31
    const a = (Math.PI * 2 * i) / 16 - Math.PI / 2
    return `${50 + r * Math.cos(a)},${50 + r * Math.sin(a)}`
  }).join(' ')
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden>
      <polygon points={points} fill={color} />
    </svg>
  )
}

export function Ring({ className, color = '#ff2e93', dashed = false }: { className?: string; color?: string; dashed?: boolean }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden>
      <circle
        cx="50"
        cy="50"
        r="46"
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeDasharray={dashed ? '6 8' : undefined}
      />
    </svg>
  )
}

export function Squiggle({ className, color = '#9fe7dc' }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 200 24" className={className} aria-hidden preserveAspectRatio="none">
      <path
        d="M2 16C14 4 26 4 38 12s24 10 36 2 24-10 36-2 24 10 36 2 24-10 50 0"
        fill="none"
        stroke={color}
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  )
}

/** A round sticker with text that runs around the edge, slowly turning. */
export function Stamp({ className, label = 'OPEN FOR WORK · SAIGON · 2026 ·' }: { className?: string; label?: string }) {
  const id = useId().replace(/:/g, '')
  return (
    <svg viewBox="0 0 140 140" className={className} aria-hidden>
      <defs>
        <path id={`path-${id}`} d="M70,70 m-52,0 a52,52 0 1,1 104,0 a52,52 0 1,1 -104,0" />
      </defs>
      <circle cx="70" cy="70" r="66" fill="#ff2e93" />
      <circle cx="70" cy="70" r="62" fill="none" stroke="#0a0a0a" strokeWidth="1.5" />
      <text fill="#0a0a0a" fontSize="11" fontWeight="600" letterSpacing="2.4">
        <textPath href={`#path-${id}`} startOffset="0">
          {label}
        </textPath>
      </text>
      <text x="70" y="82" textAnchor="middle" fontSize="34" fontWeight="600" fill="#0a0a0a">
        ✦
      </text>
    </svg>
  )
}

/** A strip of tape. Place it with absolute positioning. */
export function Tape({ className, color = 'rgba(255,46,147,0.75)' }: { className?: string; color?: string }) {
  return <span aria-hidden className={className} style={{ background: color, backdropFilter: 'saturate(0.7)' }} />
}

/** Hand-drawn arrow, used to point from a note to the work. */
export function Arrow({ className, color = '#ffd23f' }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 120 80" className={className} aria-hidden>
      <path
        d="M4 8c34 2 62 14 74 38 5 10 6 18 4 26"
        fill="none"
        stroke={color}
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path d="M70 64c4 6 7 9 12 12-8 1-13 2-19 5" fill="none" stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
