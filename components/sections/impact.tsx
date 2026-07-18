import Image from 'next/image'
import {
  Droplets,
  GraduationCap,
  HeartPulse,
  Sun,
  Coins,
  HardHat,
  type LucideIcon,
} from 'lucide-react'
import { site, type Project } from '@/content/site'
import { SectionLabel } from '@/components/ui/section-label'
import { SdgBadge } from '@/components/ui/sdg-badge'
import { TopoBackground } from '@/components/ui/topo-background'
import { Reveal, RevealStagger, RevealItem } from '@/components/ui/reveal'

const ICONS: Record<Project['icon'], LucideIcon> = {
  Droplets,
  GraduationCap,
  HeartPulse,
  Sun,
  Coins,
  HardHat,
}

export function Impact() {
  const { eyebrow, title, intro, projects } = site.impact

  return (
    <section
      id="impact"
      className="on-dark relative scroll-mt-24 overflow-hidden bg-teal-deep text-white"
    >
      <TopoBackground className="absolute inset-0 h-full w-full text-teal" opacity={0.14} />

      <div className="relative mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-24">
        <Reveal className="max-w-2xl">
          <SectionLabel className="text-teal-soft">{eyebrow}</SectionLabel>
          <h2 className="mt-5 text-balance font-serif text-3xl font-medium leading-[1.12] tracking-tight md:text-4xl">
            {title}
          </h2>
          <p className="mt-5 text-pretty leading-relaxed text-white/75">{intro}</p>
        </Reveal>

        <RevealStagger className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map(({ icon, title: name, desc, sdgs, image }) => {
            const Icon = ICONS[icon]
            return (
              <RevealItem key={name}>
                {/* TODO photo : voir content/site.ts (impact.projects[].image) */}
                <article className="group flex h-full flex-col overflow-hidden rounded-md bg-paper text-ink">
                  <div className="relative aspect-video overflow-hidden">
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute left-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-paper/95 text-teal-deep shadow-sm">
                      <Icon className="h-4.5 w-4.5" strokeWidth={1.75} aria-hidden />
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-7">
                    <h3 className="text-pretty font-serif text-lg font-medium leading-snug">
                      {name}
                    </h3>
                    <p className="mt-3 flex-1 text-pretty text-sm leading-relaxed text-muted-foreground">
                      {desc}
                    </p>
                    <div className="mt-6 flex flex-wrap gap-1.5">
                      {sdgs.map((id) => (
                        <SdgBadge key={id} id={id} />
                      ))}
                    </div>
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
