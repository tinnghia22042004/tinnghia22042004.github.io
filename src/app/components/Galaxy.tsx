// Cartoon galaxy stickers. They carry no information; they set the tone.
// Every piece is flat colour with thick round strokes, like a sticker sheet.

import type { ReactNode } from 'react'

type Deco = { className?: string }

/** A ringed planet with a small face. */
export function Planet({ className, color = '#c9b6ff', ring = '#ffd23f' }: Deco & { color?: string; ring?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden>
      <ellipse cx="60" cy="62" rx="55" ry="18" fill="none" stroke={ring} strokeWidth="6" transform="rotate(-18 60 62)" />
      <circle cx="60" cy="58" r="34" fill={color} stroke="#0a0918" strokeWidth="0" />
      <circle cx="48" cy="50" r="6" fill="#0a0918" />
      <circle cx="72" cy="50" r="6" fill="#0a0918" />
      <path d="M50 68c4 6 16 6 20 0" fill="none" stroke="#0a0918" strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="78" cy="72" r="3.4" fill="#ff4fae" />
      <path d="M30 40c4-4 9-6 14-6" fill="none" stroke="#0a0918" strokeWidth="2.6" strokeLinecap="round" opacity="0.35" />
    </svg>
  )
}

/** A small rocket, nose up, with a flame. */
export function Rocket({ className, body = '#9fe7dc', fin = '#ff4fae' }: Deco & { body?: string; fin?: string }) {
  return (
    <svg viewBox="0 0 120 160" className={className} aria-hidden>
      <path d="M60 4c16 18 24 42 24 66v34H36V70C36 46 44 22 60 4Z" fill={body} stroke="#0a0918" strokeWidth="4" strokeLinejoin="round" />
      <path d="M36 82c-10 8-14 20-14 32 8-2 16-6 22-12" fill={fin} stroke="#0a0918" strokeWidth="4" strokeLinejoin="round" />
      <path d="M84 82c10 8 14 20 14 32-8-2-16-6-22-12" fill={fin} stroke="#0a0918" strokeWidth="4" strokeLinejoin="round" />
      <circle cx="60" cy="62" r="13" fill="#6fd8ff" stroke="#0a0918" strokeWidth="4" />
      <path d="M46 108c4 12 8 22 14 30 6-8 10-18 14-30" fill="#ffd23f" stroke="#0a0918" strokeWidth="4" strokeLinejoin="round" />
      <path d="M52 120c2 6 5 12 8 16 3-4 6-10 8-16" fill="#ff4fae" stroke="#0a0918" strokeWidth="3" strokeLinejoin="round" />
    </svg>
  )
}

/** A comet: round head and a tapered tail. */
export function Comet({ className, color = '#9fe7dc', tail = '#c9b6ff' }: Deco & { color?: string; tail?: string }) {
  return (
    <svg viewBox="0 0 160 80" className={className} aria-hidden preserveAspectRatio="none">
      <path d="M156 14C112 20 74 32 34 56" fill="none" stroke={tail} strokeWidth="7" strokeLinecap="round" opacity="0.85" />
      <path d="M150 40C114 42 84 48 52 64" fill="none" stroke={color} strokeWidth="5" strokeLinecap="round" opacity="0.7" />
      <circle cx="30" cy="58" r="16" fill={color} stroke="#0a0918" strokeWidth="4" />
    </svg>
  )
}

/** A small saucer with a beam. */
export function Ufo({ className, dome = '#9fe7dc', hull = '#c9b6ff' }: Deco & { dome?: string; hull?: string }) {
  return (
    <svg viewBox="0 0 140 100" className={className} aria-hidden>
      <path d="M70 22c14 0 24 9 24 20H46c0-11 10-20 24-20Z" fill={dome} stroke="#0a0918" strokeWidth="4" strokeLinejoin="round" />
      <ellipse cx="70" cy="50" rx="54" ry="16" fill={hull} stroke="#0a0918" strokeWidth="4" />
      <circle cx="44" cy="50" r="4" fill="#ff4fae" />
      <circle cx="70" cy="54" r="4" fill="#ffd23f" />
      <circle cx="96" cy="50" r="4" fill="#6fd8ff" />
    </svg>
  )
}

/** Three little stars of different sizes. */
export function Stars({ className, color = '#ffd23f' }: Deco & { color?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden>
      <path d="M34 6c3 16 11 24 28 28-17 4-25 12-28 28-3-16-11-24-28-28 17-4 25-12 28-28Z" fill={color} />
      <path d="M76 46c2 10 7 15 17 17-10 2-15 7-17 17-2-10-7-15-17-17 10-2 15-7 17-17Z" fill={color} opacity="0.8" />
      <circle cx="26" cy="82" r="5" fill={color} opacity="0.7" />
    </svg>
  )
}

/** A rotated label sticker, for one short phrase. */
export function StickerTag({
  className,
  children,
  color = '#ffd23f',
  text = '#0a0918',
}: Deco & {   children: ReactNode; color?: string; text?: string }) {
  return (
    <span
      aria-hidden
      className={`pointer-events-none inline-flex items-center gap-1.5 rounded-full border-2 border-bg px-3 py-1.5 text-[10.5px] font-semibold uppercase tracking-[0.16em] ${className ?? ''}`}
      style={{ background: color, color: text }}
    >
      ✦ {children}
    </span>
  )
}

/** A soft light blob behind a heading. */
export function Nebula({ className, color = 'rgb(122 92 255 / 0.28)' }: Deco & { color?: string }) {
  return (
    <span
      aria-hidden
      className={`pointer-events-none absolute rounded-full blur-3xl ${className ?? ''}`}
      style={{ background: color }}
    />
  )
}

/** A hand-drawn smiley, kept as the small signature mark. */
export function Smiley({ className, color = '#ffd23f' }: Deco & { color?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden>
      <circle cx="50" cy="50" r="46" fill={color} />
      <ellipse cx="36" cy="42" rx="5" ry="7" fill="#0a0918" />
      <ellipse cx="64" cy="42" rx="5" ry="7" fill="#0a0918" />
      <path d="M30 60c6 9 14 13 20 13s14-4 20-13" fill="none" stroke="#0a0918" strokeWidth="4" strokeLinecap="round" />
    </svg>
  )
}
