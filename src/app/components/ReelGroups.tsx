import type { ReelGroup } from '../../data/site'
import { Sparkle } from './Decor'
import { Planet, Stars } from './Galaxy'
import { Reveal } from './motion'
import { ReelCard } from './ReelCard'

/**
 * Reels in labelled sets, so ShopCare work, client brand videos and agency
 * content are never mixed together.
 *
 * A group header shows the work, then what it achieved. It does not show a
 * clip count in the corner.
 */
export function ReelGroups({ groups }: { groups: ReelGroup[] }) {
  let offset = 0

  return (
    <div className="hero-glow starfield relative flex flex-col gap-4 overflow-hidden rounded-image border border-line bg-surface/40 px-3 py-5 sm:gap-6 sm:px-6 sm:py-7">
      {groups.map((group) => {
        const start = offset
        offset += group.reels.length

        return (
          <section key={group.title} className="relative">
            {/* galaxy dust over this group's background */}
            <Planet className="pointer-events-none absolute -right-2 -top-4 hidden size-16 animate-float opacity-80 sm:block" />
            <Stars className="pointer-events-none absolute left-[42%] -top-3 hidden w-10 animate-twinkle opacity-80 lg:block" color="#ff4fae" />
            <Sparkle className="pointer-events-none absolute right-[26%] top-10 size-4 animate-twinkle" color="#6fd8ff" />
            <span aria-hidden className="pointer-events-none absolute left-[30%] top-16 hidden size-2 rounded-full bg-yellow animate-twinkle lg:block" />
            <p className="flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-faint">
              <Sparkle className="size-3" />
              {group.title}
            </p>
            <p className="mt-1.5 max-w-lg text-[13.5px] leading-relaxed text-muted">{group.note}</p>
            {group.outcomes && group.outcomes.length > 0 ? (
              <div className="mt-3 flex flex-wrap gap-2" aria-label="What this work achieved">
                {group.outcomes.map((outcome) => (
                  <span
                    key={outcome}
                    className="inline-flex items-center gap-1.5 rounded-full border border-line-strong bg-surface/60 px-2.5 py-1 text-[12px] leading-none text-fg/85"
                  >
                    <Sparkle className="size-2.5 shrink-0" color="#ffd23f" />
                    {outcome}
                  </span>
                ))}
              </div>
            ) : null}
            <div className="relative mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {group.reels.map((reel, i) => (
                <Reveal key={reel.src} delay={i * 0.04}>
                  <ReelCard reel={reel} index={start + i} />
                </Reveal>
              ))}
            </div>
          </section>
        )
      })}
    </div>
  )
}
