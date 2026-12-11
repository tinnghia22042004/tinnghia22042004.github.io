import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, Download, Mail, MapPin, Phone, Plus } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router'

import { personalWork, projects, projectsAndEvents, services, site, stats, workExperience } from '../../data/site'
import { Ring, Sparkle, Squiggle, Stamp, Starburst, Tape } from '../components/Decor'
import { Comet, Nebula, Planet, Rocket, Stars as StarCluster, StickerTag, Ufo } from '../components/Galaxy'
import { Lines, Reveal } from '../components/motion'
import { ProjectBlock } from '../components/ProjectBlock'
import { cx } from '../lib/cx'

const ease = [0.22, 1, 0.36, 1] as const

function Star({ className, color = '#ff2e93' }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden>
      <path d="M50 0c4 28 18 42 50 50-32 8-46 22-50 50-4-28-18-42-50-50 32-8 46-22 50-50Z" fill={color} />
    </svg>
  )
}

export function Home() {
  return (
    <>
      <section className="hero-glow relative overflow-hidden">
        <div className="grain pointer-events-none absolute inset-0" />
        <div className="starfield pointer-events-none absolute inset-0 opacity-70" />
        <div className="relative mx-auto w-full max-w-[1400px] px-5 pb-14 pt-24 sm:px-8 sm:pt-28">
          <Nebula className="-left-24 top-10 size-72 sm:size-96" color="rgb(255 79 174 / 0.18)" />
          <Nebula className="right-0 top-0 size-80 sm:size-[28rem]" color="rgb(122 92 255 / 0.3)" />
          <Planet className="absolute right-5 top-20 size-20 animate-float sm:right-10 sm:top-24 sm:size-28" />
          <Star className="absolute left-4 top-[38%] size-10 sm:left-8 sm:size-14" />
          <Star className="absolute right-[8%] top-[52%] hidden size-7 lg:block" />
          <span
            aria-hidden
            className="pointer-events-none absolute right-[26%] top-[20%] hidden size-16 rounded-full border-2 border-lilac/50 sm:block sm:size-24"
          />
          <Stamp className="pointer-events-none absolute bottom-12 right-8 hidden size-28 animate-spin-slow lg:block" />
          <Starburst className="pointer-events-none absolute left-[46%] top-[13%] hidden size-9 animate-float lg:block" />
          <Sparkle className="pointer-events-none absolute right-[14%] top-[78%] hidden size-4 animate-float sm:block" color="#9fe7dc" />
          <Ring className="pointer-events-none absolute left-[6%] top-[62%] hidden size-12 lg:block" color="#ffd23f" dashed />
          <Comet className="pointer-events-none absolute left-[38%] top-[6%] hidden h-10 w-40 animate-drift lg:block" />
          <Rocket className="pointer-events-none absolute bottom-24 left-[3%] hidden w-16 animate-float xl:block" />

          <p className="text-[12px] uppercase tracking-[0.28em] text-muted">Portfolio 2026</p>
          <h1 className="font-display mt-4 text-[clamp(72px,17vw,260px)] leading-[0.82] text-accent">
            {'Portfolio'.split('').map((letter, i) => (
              <motion.span
                key={i}
                className="inline-block"
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.1 + i * 0.03, ease }}
              >
                {letter}
              </motion.span>
            ))}
          </h1>

          <div className="mt-14 grid gap-10 sm:mt-20 lg:grid-cols-[280px_1fr] lg:gap-16">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.3, ease }}
              className="relative w-full max-w-[320px] sm:w-[280px] sm:max-w-none"
            >
              <div className="image-frame aspect-[3/4] rotate-[-2deg]">
                <img src="/images/portrait.png" alt={site.fullName} className="size-full object-cover" />
              </div>
              <span className="absolute -bottom-3 -right-3 size-12 rotate-12 bg-pink" aria-hidden />
              <span className="absolute -left-4 -top-4 size-8 rounded-full border-2 border-pink" aria-hidden />
              <Tape className="absolute -right-6 top-6 h-6 w-20 rotate-[22deg]" />
              <StickerTag className="absolute -bottom-6 left-4 -rotate-6" color="#9fe7dc">
                PR · social · video
              </StickerTag>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.45, ease }}
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-pink/60 px-3 py-1 text-[10.5px] uppercase tracking-[0.22em] text-pink">
                <span className="size-1.5 rounded-full bg-pink" aria-hidden />
                Open for work
              </span>
              <h2 className="font-display mt-3 text-[clamp(34px,5vw,64px)] text-accent">Hi, I’m Tín Nghĩa</h2>
              <p className="mt-3 text-[15px] text-muted">{site.location}</p>
              <p className="mt-5 max-w-xl text-pretty text-[17px] leading-relaxed text-fg/85">{site.intro}</p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={`tel:${site.phone}`}
                  className="inline-flex h-11 items-center gap-2 rounded-full border border-line-strong px-5 text-[14px] transition-colors hover:border-accent hover:text-accent"
                >
                  <Phone className="size-4" />
                  {site.phone}
                </a>
                <a
                  href={`mailto:${site.email}`}
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-accent px-5 text-[14px] font-medium text-[#0a0a0a] transition-colors hover:bg-yellow"
                >
                  <Mail className="size-4" />
                  Email me
                </a>
                <a
                  href={site.cv}
                  download
                  className="inline-flex h-11 items-center gap-2 rounded-full border border-line-strong px-5 text-[14px] transition-colors hover:border-accent hover:text-accent"
                >
                  <Download className="size-4" />
                  Download CV
                </a>
                <span className="inline-flex h-11 items-center gap-2 rounded-full border border-line px-5 text-[14px] text-muted">
                  <MapPin className="size-4" />
                  {site.address}
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

            <div className="overflow-hidden border-y border-line py-5" aria-hidden>
        <ul className="font-display flex w-max animate-marquee items-center gap-10 whitespace-nowrap text-[26px] text-accent/80 sm:text-[34px]">
          {[...site.marquee, ...site.marquee].map((item, i) => (
            <li key={i} className="flex items-center gap-10">
              <span className={i % 3 === 0 ? 'text-accent' : i % 3 === 1 ? 'text-pink' : 'text-yellow'}>{item}</span>
              <Star className={i % 2 === 0 ? 'size-4 shrink-0' : 'size-4 shrink-0'} color={i % 2 === 0 ? '#9fe7dc' : '#ffd23f'} />
            </li>
          ))}
        </ul>
      </div>

      {/* Work */}
      <section id="work" className="mx-auto max-w-[1400px] scroll-mt-20 px-5 pt-24 sm:px-8 sm:pt-32">
        <div className="relative flex items-end justify-between gap-6">
          <Ufo className="pointer-events-none absolute -top-14 right-0 hidden w-24 animate-drift lg:block" />
          <div>
            <Lines as="h2" className="font-display text-[48px] text-fg sm:text-[72px]" lines={['Work experiences']} />
            <span className="mt-4 inline-flex -rotate-2 items-center gap-2 bg-pink px-3 py-1.5 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-bg">
              <Sparkle className="size-3" color="#0a0a0a" />
              Full case studies
            </span>
          </div>
          <Reveal className="hidden shrink-0 pb-3 text-[14px] text-muted sm:block">
            {projects.length} projects, 2021 to 2026
          </Reveal>
        </div>
        <Reveal delay={0.1} className="mt-5 max-w-xl text-[15px] text-muted">
          Newest first. Every project is open below, in full. Open one to see its own page.
        </Reveal>

        <div className="mt-14">
          <h3 className="flex items-center gap-2 text-[12px] uppercase tracking-[0.24em] text-faint">
            <span className="size-1.5 rounded-full bg-pink" aria-hidden />
            Work experience
          </h3>
          <div className="mt-8 flex flex-col gap-20 sm:gap-24">
            {workExperience.map((p, i) => (
              <ProjectBlock key={p.slug} project={p} index={i} />
            ))}
          </div>
        </div>

        <div className="mt-20 sm:mt-24">
          <h3 className="flex items-center gap-2 text-[12px] uppercase tracking-[0.24em] text-faint">
            <span className="size-1.5 rounded-full bg-yellow" aria-hidden />
            Projects and events
          </h3>
          <div className="mt-8 flex flex-col gap-20 sm:gap-24">
            {projectsAndEvents.map((p, i) => (
              <ProjectBlock key={p.slug} project={p} index={i} />
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto mt-24 max-w-[1400px] px-5 sm:mt-32 sm:px-8">
        <Squiggle className="h-6 w-44 sm:w-64" />
      </div>

      {/* About teaser */}
      <section className="mx-auto max-w-[1400px] px-5 pt-14 sm:px-8 sm:pt-20">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
          <div className="relative flex flex-col justify-center">
            <StarCluster className="pointer-events-none absolute -left-6 -top-8 hidden w-14 animate-twinkle sm:block" color="#c9b6ff" />
            <Lines
              as="h2"
              className="font-display text-balance text-[42px] text-accent sm:text-[58px] lg:text-[68px]"
              lines={['The idea, the shoot,', 'and the post']}
            />
            <Reveal delay={0.2} className="mt-8 max-w-xl text-pretty text-[17px] leading-relaxed text-muted">
              <p>
                I work across the whole line: the idea for a post, the plan behind an event, the shoot, and the edit that
                goes out that night. I like teams where one person can carry a piece from the first sketch to the last upload.
              </p>
              <p className="mt-4">
                Two years of student media, then agency and brand work in Saigon. I learn fast, and I care about the details
                nobody notices until they are missing.
              </p>
            </Reveal>
            <Reveal delay={0.3} className="mt-8">
              <Link to="/about" className="link-draw inline-flex items-center gap-1.5 text-[15px] font-medium">
                More about me
                <ArrowUpRight className="size-4" />
              </Link>
            </Reveal>
          </div>
          <div className="mx-auto w-full max-w-[340px] sm:max-w-[380px]">
            <Reveal>
              <img src="/images/bac-tu.jpg" alt="Lưu Tín Nghĩa at a TikTok event" className="image-frame h-auto w-full rounded-image" loading="lazy" />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="mx-auto max-w-[1400px] px-5 pt-32 sm:px-8 sm:pt-44">
        <div className="grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-20">
          <div>
            <Lines as="h2" className="font-display text-[42px] text-fg sm:text-[58px]" lines={['What I do']} />
            <Reveal delay={0.1} className="mt-4 max-w-xs text-[15px] text-muted">
              Five things, done properly. Most projects need two of them.
            </Reveal>
          </div>
          <Services />
        </div>
      </section>

      {/* Stats */}
      <section className="mx-auto max-w-[1400px] px-5 pt-28 sm:px-8 sm:pt-36">
        <Reveal className="grid grid-cols-2 gap-8 border-y border-line py-10 sm:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label}>
              <p className="font-display text-[46px] leading-none text-yellow sm:text-[64px]">{s.value}</p>
              <p className="mt-2 text-[13.5px] text-muted">{s.label}</p>
            </div>
          ))}
        </Reveal>
      </section>

      {/* Personal work */}
      <section className="paper-glow relative mt-32 overflow-hidden py-20 text-ink sm:mt-40 sm:py-28">
        <StarCluster className="pointer-events-none absolute right-6 top-8 w-16 animate-twinkle sm:w-24" color="#7a5cff" />
        <Planet className="pointer-events-none absolute -bottom-8 left-4 hidden size-24 opacity-80 sm:block" color="#ffd0e8" ring="#7a5cff" />
        <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <Lines as="h2" className="font-display text-[42px] text-ink sm:text-[64px]" lines={['Personal work']} />
            <p className="max-w-sm pb-2 text-[15px] text-ink/70">
              Made on my own, outside client work and outside any event.
            </p>
          </div>

          <h3 className="mt-12 text-[12px] uppercase tracking-[0.24em] text-ink/60">
            {personalWork.highland.title} — personal design project
          </h3>
          <p className="mt-2 text-[14px] text-ink/60">{personalWork.highland.note}</p>
          <div className="mt-6 grid grid-cols-1 items-start gap-5 sm:grid-cols-3">
            {personalWork.highland.images.map((src, i) => (
              <div key={src} className={`mx-auto w-full max-w-[320px] sm:max-w-none ${i === 1 ? 'sm:translate-y-8' : ''}`}>
                <div className="image-frame bg-white">
                  <img
                    src={src}
                    alt={`Highland Coffee poster ${i + 1}`}
                    className="h-auto w-full object-contain"
                    loading="lazy"
                  />
                </div>
              </div>
            ))}
          </div>

          <h3 className="mt-20 text-[12px] uppercase tracking-[0.24em] text-ink/60">Personal photo shoots</h3>
          <div className="mt-6 grid grid-cols-2 items-start gap-4 lg:block lg:columns-3 lg:[column-gap:1rem]">
            {personalWork.photos.map((src, i) => {
              const landscape = i === 0 || i === 5
              return (
                <div key={src} className={`${landscape ? 'col-span-2 lg:col-span-1' : ''} break-inside-avoid lg:mb-4`}>
                  <div className="image-frame bg-white">
                    <img src={src} alt="Personal photograph" className="h-auto w-full" loading="lazy" />
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>
    </>
  )
}

function Services() {
  const [open, setOpen] = useState(0)
  return (
    <ul className="border-t border-line">
      {services.map((s, i) => {
        const isOpen = open === i
        return (
          <li key={s.title} className="border-b border-line">
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpen(isOpen ? -1 : i)}
              className="group flex w-full items-center gap-6 py-7 text-left"
            >
              <span className="w-10 shrink-0 text-[14px] tabular-nums text-faint">0{i + 1}</span>
              <span
                className={cx(
                  'font-display flex-1 text-[30px] transition-colors sm:text-[42px]',
                  isOpen ? 'text-accent' : 'text-fg/70 group-hover:text-fg',
                )}
              >
                {s.title}
              </span>
              <span
                className={cx(
                  'grid size-10 shrink-0 place-items-center rounded-full border border-line-strong transition-colors duration-300',
                  isOpen && 'border-accent bg-accent text-[#0a0a0a]',
                )}
              >
                <Plus className={cx('size-4 transition-transform duration-500', isOpen && 'rotate-45')} />
              </span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.45, ease }}
                  className="overflow-hidden"
                >
                  <p className="max-w-xl pb-8 pl-16 text-pretty text-[16px] leading-relaxed text-muted">{s.body}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        )
      })}
    </ul>
  )
}
