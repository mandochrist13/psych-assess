import Image from 'next/image'
import { ClipboardList, Database, Compass, Megaphone, type LucideIcon } from 'lucide-react'
import { site, type Service } from '@/content/site'
import { SectionLabel } from '@/components/ui/section-label'
import { Reveal, RevealStagger, RevealItem } from '@/components/ui/reveal'

const ICONS: Record<Service['icon'], LucideIcon> = {
  ClipboardList,
  Database,
  Compass,
  Megaphone,
}

export function Services() {
  const { eyebrow, title, intro, items } = site.services

  return (
    <section id="services" className="scroll-mt-24 border-t border-line bg-shell">
      <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-24">
        <Reveal className="max-w-2xl">
          <SectionLabel>{eyebrow}</SectionLabel>
          <h2 className="mt-5 text-balance font-serif text-3xl font-medium leading-[1.12] tracking-tight text-ink md:text-4xl">
            {title}
          </h2>
          <p className="mt-5 text-pretty leading-relaxed text-muted-foreground">{intro}</p>
        </Reveal>

        <RevealStagger className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {items.map(({ num, icon, title: name, desc, image }) => {
            const Icon = ICONS[icon]
            return (
              <RevealItem key={num}>
                <article className="group flex h-full flex-col overflow-hidden rounded-md border border-line bg-paper transition-shadow duration-300 hover:shadow-[0_8px_28px_rgba(22,33,31,0.09)]">
                  {/* TODO photo : voir content/site.ts (services.items[].image) */}
                  <div className="relative aspect-video overflow-hidden">
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, 50vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute left-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-paper/95 text-orange-deep shadow-sm">
                      <Icon className="h-4.5 w-4.5" strokeWidth={1.75} aria-hidden />
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-7">
                    <span className="font-mono text-xs tabular-nums text-orange">{num}</span>
                    <h3 className="mt-3 text-pretty font-serif text-xl font-medium leading-snug text-ink">
                      {name}
                    </h3>
                    <p className="mt-3 text-pretty text-sm leading-relaxed text-muted-foreground">
                      {desc}
                    </p>
                  </div>
                </article>
              </RevealItem>
            )
          })}
        </RevealStagger>
      </div>
    </section>
  )
}
