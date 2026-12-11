import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react'

import { site } from '../../data/site'
import { Comet, Planet, Rocket, Stars } from './Galaxy'
import { Lines, Magnetic, Reveal } from './motion'
import { useLocalTime } from './Nav'

export function Footer() {
  const time = useLocalTime()

  return (
    <footer id="contact" className="relative mt-32 overflow-hidden border-t border-line sm:mt-44">
      <div className="starfield pointer-events-none absolute inset-0 opacity-60" />
      <Planet className="pointer-events-none absolute -right-10 -top-8 size-40 animate-float opacity-90 sm:right-4 sm:size-52" color="#c9b6ff" />
      <Rocket className="pointer-events-none absolute left-6 top-6 hidden w-12 animate-drift lg:block" />
      <Stars className="pointer-events-none absolute right-[18%] bottom-16 w-10 animate-twinkle" color="#ffd23f" />
      <Comet className="pointer-events-none absolute left-[30%] top-10 hidden h-8 w-36 animate-drift lg:block" color="#9fe7dc" />
      <div className="relative mx-auto max-w-[1400px] px-5 py-20 sm:px-8 sm:py-28">
        <div className="grid gap-14 lg:grid-cols-[1.3fr_1fr] lg:gap-24">
          <div>
            <Lines
              as="h2"
              className="font-display text-[clamp(56px,11vw,160px)] text-accent"
              lines={[<>Thank</>, <>you</>]}
            />
            <Reveal delay={0.2} className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3">
              <Magnetic>
                <a
                  href={`mailto:${site.email}`}
                  className="inline-flex h-14 items-center gap-2 rounded-full bg-fg px-7 text-[16px] font-medium text-bg transition-colors hover:bg-accent"
                >
                  {site.email}
                  <ArrowUpRight className="size-4" />
                </a>
              </Magnetic>
              <p className="text-[14px] text-muted">
                {site.available ? 'Open to PR and social media roles' : 'Fully booked at the moment'}
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.15} className="flex flex-col justify-end">
            <div className="grid gap-4 rounded-card border border-line p-6 text-[15px] sm:p-8">
              <a href={`tel:${site.phone}`} className="group flex items-center gap-3 text-muted transition-colors hover:text-fg">
                <span className="grid size-10 place-items-center rounded-full border border-line-strong text-fg transition-colors group-hover:border-accent group-hover:text-accent">
                  <Phone className="size-4" />
                </span>
                {site.phone}
              </a>
              <a href={`mailto:${site.email}`} className="group flex items-center gap-3 text-muted transition-colors hover:text-fg">
                <span className="grid size-10 place-items-center rounded-full border border-line-strong text-fg transition-colors group-hover:border-accent group-hover:text-accent">
                  <Mail className="size-4" />
                </span>
                {site.email}
              </a>
              <p className="flex items-center gap-3 text-muted">
                <span className="grid size-10 place-items-center rounded-full border border-line-strong text-fg">
                  <MapPin className="size-4" />
                </span>
                {site.address}
              </p>
            </div>
          </Reveal>
        </div>

        <div className="mt-24 grid gap-8 border-t border-line pt-8 text-[14px] sm:grid-cols-3">
          <p className="text-muted">{site.fullName}</p>
          <p className="text-faint sm:text-center">
            {site.location}, {time}
          </p>
          <p className="text-faint sm:text-right">
            © {new Date().getFullYear()} {site.name}
          </p>
        </div>
      </div>
    </footer>
  )
}
