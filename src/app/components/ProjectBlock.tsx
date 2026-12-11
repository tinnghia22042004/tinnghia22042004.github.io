import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'

import type { Project } from '../../data/site'
import { CoverMedia } from './CoverMedia'
import { Sparkle } from './Decor'
import { Reveal } from './motion'
import { ReelGroups } from './ReelGroups'

/**
 * A project shown in full on the home page: cover, the whole story, the gallery
 * and the facts. The cover and the title still open the project page.
 */
export function ProjectBlock({ project, index = 0 }: { project: Project; index?: number }) {
  return (
    <article className="border-t border-line pt-8 first:border-t-0 first:pt-0 sm:pt-10">
      <Reveal>
        <Link
          to={`/work/${project.slug}`}
          className="group relative block overflow-hidden rounded-image"
          style={{ background: project.tint }}
          aria-label={`Open ${project.title}`}
        >
          {project.coverReels && project.coverReels.length > 1 ? (
            <div className="hero-glow starfield px-3 py-6 sm:px-6 sm:py-8">
              <CoverMedia project={project} />
            </div>
          ) : project.coverReels && project.coverReels.length === 1 ? (
            <div className="hero-glow starfield px-3 py-6 sm:px-6 sm:py-8">
              <CoverMedia project={project} />
            </div>
          ) : (
            <div className="flex items-center justify-center">
              <img
                src={project.cover}
                alt={project.title}
                className="max-h-[78vh] w-full object-contain"
                loading={index > 0 ? 'lazy' : 'eager'}
              />
            </div>
          )}
          <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-fg px-3.5 py-2 text-[12.5px] font-medium text-bg transition-opacity duration-300 sm:bottom-4 sm:right-4 sm:text-[13px] sm:opacity-0 sm:group-hover:opacity-100">
            Open project
            <ArrowUpRight className="size-3.5" />
          </span>
        </Link>
      </Reveal>

      <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] uppercase tracking-[0.18em] text-faint">
        <span className="grid size-8 shrink-0 place-items-center rounded-full bg-pink text-[11px] font-semibold tabular-nums text-bg">
          {String(index + 1).padStart(2, '0')}
        </span>
        <span>{project.kind}</span>
        <span className="hidden text-line-strong sm:inline">/</span>
        <span>{project.category}</span>
        <span className="hidden text-line-strong sm:inline">/</span>
        <span className="tabular-nums">{project.period}</span>
      </div>

      <div className="mt-3 grid gap-8 lg:grid-cols-[1fr_300px] lg:gap-16">
        <div>
          <Reveal delay={0.05}>
            <Link to={`/work/${project.slug}`} className="group inline-flex items-start gap-3">
              <h3 className="font-display text-[34px] leading-[1.02] text-fg transition-colors group-hover:text-accent sm:text-[46px]">
                {project.title}
              </h3>
              <ArrowUpRight className="mt-2 size-5 shrink-0 text-faint transition-colors group-hover:text-accent" />
            </Link>
            <p className="mt-4 max-w-2xl text-pretty text-[17px] leading-relaxed text-fg/85">{project.summary}</p>
          </Reveal>

          <div className="mt-5 max-w-2xl">
            {project.body.map((paragraph, i) => (
              <Reveal key={i} delay={0.08 + i * 0.04}>
                <p className="mt-4 text-[15.5px] leading-relaxed text-muted first:mt-0">{paragraph}</p>
              </Reveal>
            ))}
          </div>

          {project.link && (
            <Reveal delay={0.12} className="mt-5">
              <a
                href={project.link}
                target="_blank"
                rel="noreferrer"
                className="link-draw inline-flex items-center gap-1.5 text-[14px] font-medium text-accent"
              >
                {project.linkLabel ?? 'Visit the site'}
                <ArrowUpRight className="size-4" />
              </a>
            </Reveal>
          )}
        </div>

        <Reveal delay={0.1}>
          <dl className="grid grid-cols-1 gap-x-6 gap-y-5 text-[13.5px] sm:grid-cols-2 lg:grid-cols-1">
            {[
              ['Client', project.client],
              ['Period', project.period],
              ['Role', project.role.join(', ')],
              ['Delivered', project.deliverables.join(', ')],
            ].map(([label, value]) => (
              <div key={label} className="border-t border-line pt-3">
                <dt className="text-faint">{label}</dt>
                <dd className="mt-1 text-fg/90">{value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>

      {project.reelGroups && project.reelGroups.length > 0 && (
        <div className="mt-8">
          <p className="flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-faint">
            <Sparkle className="size-3" />
            Reels
          </p>
          <div className="mt-4">
            <ReelGroups groups={project.reelGroups} />
          </div>
        </div>
      )}

      {project.gallery.length > 0 && (
        <div className="mt-8 grid items-start gap-4 sm:grid-cols-2">
          {project.gallery.map((src, i) => (
            <Reveal key={src} delay={i * 0.06}>
              <div className="image-frame overflow-hidden rounded-image">
                <img src={src} alt="" className="h-auto w-full" loading="lazy" />
              </div>
            </Reveal>
          ))}
        </div>
      )}
    </article>
  )
}
