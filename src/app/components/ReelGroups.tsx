import type { ReelGroup } from '../../data/site'
import { Sparkle } from './Decor'
import { Reveal } from './motion'
import { ReelCard } from './ReelCard'

/**
 * Reels in labelled sets, so ShopCare work, client brand videos and agency
 * content are never mixed together.
 */
export function ReelGroups({ groups }: { groups: ReelGroup[] }) {
  let offset = 0

  return (
    <div className="flex flex-col gap-9">
      {groups.map((group) => {
        const start = offset
        offset += group.reels.length

        return (
          <section key={group.title}>
            <p className="flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-faint">
              <Sparkle className="size-3" />
              {group.title}
            </p>
            <p className="mt-1.5 max-w-lg text-[13.5px] leading-relaxed text-muted">{group.note}</p>
            <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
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
