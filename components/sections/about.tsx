import Image from 'next/image'
import { Award, GraduationCap, Building2, type LucideIcon } from 'lucide-react'
import { site } from '@/content/site'
import { SectionLabel } from '@/components/ui/section-label'
import { Reveal } from '@/components/ui/reveal'

const ICONS: Record<string, LucideIcon> = { Award, GraduationCap, Building2 }

export function About() {
  const { eyebrow, title, lead, facts, image } = site.about

  return (
    <section className="border-t border-line bg-shell">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-14 px-5 py-20 md:px-8 md:py-24 lg:grid-cols-12 lg:gap-20">
        <Reveal className="lg:col-span-5">
          {/* TODO photo : voir content/site.ts (about.image) — portrait à venir */}
          <figure>
            <div className="relative aspect-4/5 overflow-hidden rounded-sm">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-3 font-mono text-[0.6875rem] uppercase tracking-[0.18em] text-muted-foreground">
              {image.caption}
            </figcaption>
          </figure>
        </Reveal>

        <Reveal delay={0.1} className="flex flex-col justify-center lg:col-span-7">
          <SectionLabel>{eyebrow}</SectionLabel>
          <h2 className="mt-5 text-balance font-serif text-3xl font-medium leading-[1.12] tracking-tight text-ink md:text-4xl">
            {title}
          </h2>
          <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
            {lead}
          </p>

          <ul className="mt-10 flex flex-col gap-6">
            {facts.map(({ icon, text }) => {
              const Icon = ICONS[icon]
              return (
                <li key={text} className="flex items-start gap-4">
                  <Icon
                    className="mt-1 h-4 w-4 shrink-0 text-teal"
                    strokeWidth={1.5}
                    aria-hidden
                  />
                  <span className="text-pretty leading-relaxed text-muted-foreground">{text}</span>
                </li>
              )
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
