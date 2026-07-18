import Image from 'next/image'
import { site } from '@/content/site'
import { SectionLabel } from '@/components/ui/section-label'
import { Reveal } from '@/components/ui/reveal'

export function ProblemSolution() {
  const { eyebrow, title, image, problem, solution } = site.problemSolution

  return (
    <section className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-24">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        {/* TODO photo : voir content/site.ts (problemSolution.image) */}
        <Reveal className="lg:col-span-5">
          <div className="relative aspect-4/5 overflow-hidden rounded-md lg:sticky lg:top-28">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover"
            />
          </div>
        </Reveal>

        <div className="lg:col-span-7">
          <Reveal>
            <SectionLabel>{eyebrow}</SectionLabel>
            <h2 className="mt-5 text-balance font-serif text-3xl font-medium leading-[1.12] tracking-tight text-ink md:text-4xl">
              {title}
            </h2>
          </Reveal>

          <div className="mt-12 flex flex-col gap-12">
            {[problem, solution].map((block, i) => (
              <Reveal key={block.label} delay={i * 0.1}>
                <div className="border-t border-line pt-7">
                  <p className="font-mono text-[0.6875rem] uppercase tracking-[0.24em] text-orange">
                    {block.label}
                  </p>
                  <h3 className="mt-4 text-balance font-serif text-xl font-medium leading-snug text-ink">
                    {block.lead}
                  </h3>
                  <ul className="mt-6 flex flex-col gap-4">
                    {block.points.map((point) => (
                      <li key={point} className="flex gap-4">
                        <span
                          aria-hidden
                          className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full"
                          style={{
                            backgroundColor: i === 0 ? 'var(--orange-soft)' : 'var(--teal)',
                          }}
                        />
                        <span className="text-pretty leading-relaxed text-muted-foreground">
                          {point}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
