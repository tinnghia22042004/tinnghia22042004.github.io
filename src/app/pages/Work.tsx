import { motion } from 'motion/react'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { Link, Navigate, useParams } from 'react-router'

import { bySlug, projects } from '../../data/site'
import { CoverMedia } from '../components/CoverMedia'
import { Comet, Nebula, StickerTag } from '../components/Galaxy'
import { Lines, Reveal } from '../components/motion'
import { ReelGroups } from '../components/ReelGroups'

const ease = [0.22, 1, 0.36, 1] as const

export function Work() {
  const { slug } = useParams()
  const project = slug ? bySlug(slug) : undefined
  if (!project) return <Navigate to="/" replace />
  const index = projects.findIndex((p) => p.slug === project.slug)
  const next = projects[(index + 1) % projects.length]

  return (
    <article className="mx-auto max-w-[1400px] px-5 pt-28 sm:px-8 sm:pt-36">
      <Link to="/#work" className="inline-flex h-9 items-center gap-1.5 text-[14px] text-muted transition-colors hover:text-fg">
        <ArrowLeft className="size-4" />
        All work
      </Link>

      <div className="relative mt-8 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <Nebula className="-left-16 -top-10 size-64" color="rgb(122 92 255 / 0.24)" />
        <Comet className="pointer-events-none absolute right-4 top-0 hidden h-8 w-32 animate-drift lg:block" />
        <div className="relative">
          <StickerTag className="mb-4 rotate-[-4deg]" color="#c9b6ff">
            {project.kind} · {project.period}
          </StickerTag>
          <Lines as="h1" className="font-display text-[clamp(48px,9vw,130px)] text-accent" lines={[project.title]} />
        </div>
        <Reveal delay={0.2} className="max-w-md text-pretty pb-3 text-[17px] leading-relaxed text-muted">
          {project.summary}
        </Reveal>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1.1, delay: 0.2, ease }}
        className="mt-12 overflow-hidden rounded-image bg-surface"
        style={project.coverReels ? { background: project.tint } : undefined}
      >
        {project.coverReels && project.coverReels.length > 0 ? (
          <div className="hero-glow starfield px-3 py-6 sm:px-8 sm:py-9">
            <CoverMedia project={project} />
          </div>
        ) : (
          <div className="flex items-center justify-center">
            <img src={project.cover} alt={project.title} className="max-h-[85vh] w-full object-contain" />
          </div>
        )}
      </motion.div>

      <div className="mt-16 grid gap-12 lg:grid-cols-[320px_1fr] lg:gap-24">
        <Reveal>
          <dl className="grid grid-cols-1 gap-x-6 gap-y-6 text-[14px] sm:grid-cols-2 sm:gap-y-8 lg:grid-cols-1">
            {[
              ['Type', project.kind],
              ['Client', project.client],
              ['Period', project.period],
              ['Role', project.role.join(', ')],
              ['Delivered', project.deliverables.join(', ')],
            ].map(([label, value]) => (
              <div key={label} className="border-t border-line pt-3">
                <dt className="text-muted">{label}</dt>
                <dd className="mt-1 text-fg">{value}</dd>
              </div>
            ))}
            {project.link && (
              <div className="border-t border-line pt-3">
                <a href={project.link} target="_blank" rel="noreferrer" className="link-draw inline-flex items-center gap-1 font-medium">
                  {project.linkLabel ?? 'Visit the site'}
                  <ArrowUpRight className="size-4" />
                </a>
              </div>
            )}
          </dl>
        </Reveal>
        <div className="max-w-2xl">
          {project.body.map((paragraph, i) => (
            <Reveal key={i} delay={i * 0.05}>
              <p
                className={
                  i === 0
                    ? 'font-display text-pretty text-[28px] leading-[1.25] text-fg sm:text-[36px]'
                    : 'mt-6 text-[17px] leading-relaxed text-muted'
                }
              >
                {paragraph}
              </p>
            </Reveal>
          ))}
        </div>
      </div>

      {project.reelGroups && project.reelGroups.length > 0 && (
        <div className="mt-16">
          <p className="text-[11px] uppercase tracking-[0.24em] text-faint">Reels</p>
          <div className="mt-4">
            <ReelGroups groups={project.reelGroups} />
          </div>
        </div>
      )}

      {project.gallery.length > 0 && (
        <div className={project.gallery.length === 1 ? 'mt-16 grid gap-6' : 'mt-16 grid items-start gap-6 md:grid-cols-2'}>
          {project.gallery.map((src, i) => (
            <Reveal key={src} delay={i * 0.1}>
              <div className="image-frame overflow-hidden rounded-image bg-surface">
                <img src={src} alt="" className="h-auto w-full" loading="lazy" />
              </div>
            </Reveal>
          ))}
        </div>
      )}

      <Link to={`/work/${next.slug}`} className="group mt-32 block border-t border-line pt-10">
        <p className="text-[14px] text-muted">Next project</p>
        <div className="mt-3 flex items-end justify-between gap-6">
          <h2 className="font-display text-[clamp(38px,7vw,110px)] text-accent transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-3">
            {next.title}
          </h2>
          <span className="image-frame hidden aspect-[4/3] w-[240px] shrink-0 rounded-image bg-surface sm:block">
            <img src={next.cover} alt="" className="size-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
          </span>
        </div>
      </Link>
    </article>
  )
}
