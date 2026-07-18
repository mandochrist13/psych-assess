import Image from 'next/image'
import { site } from '@/content/site'
import { SectionLabel } from '@/components/ui/section-label'
import { Reveal, RevealStagger, RevealItem } from '@/components/ui/reveal'

export function Approach() {
  const { eyebrow, title, intro, image, steps } = site.approach

  return (
    <section id="approche" className="scroll-mt-24">
      <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-24">
        <Reveal className="max-w-2xl">
          <SectionLabel>{eyebrow}</SectionLabel>
          <h2 className="mt-5 text-balance font-serif text-3xl font-medium leading-[1.12] tracking-tight text-ink md:text-4xl">
            {title}
          </h2>
          <p className="mt-6 text-pretty text-lg leading-relaxed text-muted-foreground">{intro}</p>
        </Reveal>

        {/* TODO photo : voir content/site.ts (approach.image) */}
        <Reveal delay={0.1} className="mt-14">
          <figure>
            <div className="relative aspect-video overflow-hidden rounded-sm md:aspect-21/9">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(max-width: 1152px) 100vw, 1152px"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-3 font-mono text-[0.6875rem] uppercase tracking-[0.18em] text-muted-foreground">
              {image.caption}
            </figcaption>
          </figure>
        </Reveal>

        <RevealStagger className="relative mt-16 grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-10">
          {/* Filet reliant les trois étapes (desktop) */}
          <span
            aria-hidden
            className="absolute left-0 right-0 top-1.75 hidden h-px bg-line md:block"
          />
          {steps.map(({ num, title: name, desc }) => (
            <RevealItem key={num} className="relative">
              <span
                aria-hidden
                className="block h-3.5 w-3.5 rounded-full border-2 border-teal bg-paper"
              />
              <p className="mt-6 font-mono text-xs tabular-nums text-muted-foreground">{num}</p>
              <h3 className="mt-2 text-pretty font-serif text-2xl font-medium leading-snug text-ink">
                {name}
              </h3>
              <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">{desc}</p>
            </RevealItem>
          ))}
        </RevealStagger>
      </div>
    </section>
  )
}
