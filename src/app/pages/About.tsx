import { ArrowUpRight, Download, Mail, MapPin, Phone } from 'lucide-react'

import { education, experience, site, tools } from '../../data/site'
import { Comet, Planet, Stars, StickerTag } from '../components/Galaxy'
import { Lines, Parallax, Reveal } from '../components/motion'

export function About() {
  return (
    <article className="relative mx-auto max-w-[1400px] px-5 pt-28 sm:px-8 sm:pt-36">
      <Comet className="pointer-events-none absolute right-4 top-10 hidden h-8 w-36 animate-drift lg:block" color="#c9b6ff" />
      <Planet className="pointer-events-none absolute right-16 top-44 hidden size-20 animate-float lg:block" color="#ffd0e8" ring="#7a5cff" />
      <Stars className="pointer-events-none absolute right-[26%] top-12 hidden w-10 animate-twinkle lg:block" color="#ffd23f" />
      <StickerTag className="mb-4 rotate-[-3deg]" color="#ffd23f">
        {site.location} · open for work
      </StickerTag>
      <Lines
        as="h1"
        className="font-display text-balance text-[clamp(44px,8vw,120px)] text-accent"
        lines={['Media Executive,', 'content maker,', 'team player']}
      />

      <div className="mt-14 grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-24">
        <Reveal>
          <Parallax src="/images/portrait.png" alt={site.fullName} className="aspect-[3/4] rounded-image" strength={6} />
          <ul className="mt-6 flex flex-col gap-2 text-[14px]">
            <li>
              <a href={`tel:${site.phone}`} className="link-draw inline-flex items-center gap-2 text-muted hover:text-fg">
                <Phone className="size-3.5" />
                {site.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="link-draw inline-flex items-center gap-2 text-muted hover:text-fg">
                <Mail className="size-3.5" />
                {site.email}
              </a>
            </li>
            <li className="inline-flex items-center gap-2 text-muted">
              <MapPin className="size-3.5" />
              {site.address}
            </li>
          </ul>
        </Reveal>

        <div>
          <Reveal className="text-pretty text-[19px] leading-relaxed sm:text-[22px]">
            <p>
              I am a final-year Public Relations student at VLU, and I spend most of my free time making things: videos,
              photos, posters, and the small plans that hold a campaign together.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="mt-8 flex flex-col gap-5 text-[17px] leading-relaxed text-muted">
            <p>
              I started in student media as Vice Head of the Media Department for Khắc Xuân, then led production for the
              charity concert Khúc Hát Bình Minh with a team of ten. After that came a PR branding internship at Phan Thanh
              Furniture and a social media role at SINGO Agency.
            </p>
            <p>
              What connects the work is a habit: I would rather make the first version and improve it than talk about it.
              I can write, shoot, edit and publish, and I like being the person who keeps a small team moving.
            </p>
          </Reveal>

          <Reveal delay={0.15} className="mt-16">
            <h2 className="text-[12px] uppercase tracking-[0.24em] text-muted">Experience</h2>
            <ol className="mt-4 divide-y divide-line border-y border-line">
              {experience.map((e) => (
                <li key={e.title} className="grid gap-1 py-5 sm:grid-cols-[150px_1fr]">
                  <span className="text-[14px] tabular-nums text-faint">
                    {e.period}
                    <span className="mt-1 block text-[10.5px] uppercase tracking-[0.18em]">{e.kind}</span>
                  </span>
                  <span>
                    <span className="block text-[16px] font-medium">{e.title}</span>
                    <span className="block text-[14.5px] text-muted">{e.detail}</span>
                  </span>
                </li>
              ))}
            </ol>
          </Reveal>

          <Reveal delay={0.2} className="mt-14 grid gap-10 sm:grid-cols-2">
            <div>
              <h2 className="text-[12px] uppercase tracking-[0.24em] text-muted">Education</h2>
              <p className="font-display mt-3 text-[28px]">{education.degree}</p>
              <p className="mt-1 text-[14.5px] text-muted">
                {education.school}, {education.period}
              </p>
              <p className="mt-2 text-[14px] text-accent">{education.note}</p>
            </div>
            <div>
              <h2 className="text-[12px] uppercase tracking-[0.24em] text-muted">Tools</h2>
              <ul className="mt-3 flex flex-wrap gap-2">
                {tools.map((t) => (
                  <li key={t} className="rounded-full border border-line-strong px-3 py-1 text-[13px] text-fg/80">
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.25} className="mt-14 flex flex-wrap items-center gap-3 border-t border-line pt-8">
            <a
              href={`mailto:${site.email}`}
              className="inline-flex h-14 items-center gap-2 rounded-full bg-accent px-7 text-[16px] font-medium text-[#0a0a0a] transition-colors hover:bg-yellow"
            >
              {site.email}
              <ArrowUpRight className="size-4" />
            </a>
            <a
              href={site.cv}
              download
              className="inline-flex h-14 items-center gap-2 rounded-full border border-line-strong px-7 text-[16px] transition-colors hover:border-accent hover:text-accent"
            >
              <Download className="size-4" />
              Download CV (PDF)
            </a>
          </Reveal>
        </div>
      </div>
    </article>
  )
}
