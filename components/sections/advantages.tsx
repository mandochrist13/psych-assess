import { site } from '@/content/site'
import { SectionLabel } from '@/components/ui/section-label'
import { Reveal, RevealStagger, RevealItem } from '@/components/ui/reveal'

export function Advantages() {
  const { eyebrow, title, items } = site.advantages

  return (
    <section className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-24">
      <Reveal className="max-w-2xl">
        <SectionLabel>{eyebrow}</SectionLabel>
        <h2 className="mt-5 text-balance font-serif text-3xl font-medium leading-[1.12] tracking-tight text-ink md:text-4xl">
          {title}
        </h2>
      </Reveal>

      <RevealStagger className="mt-16 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-12">
        {items.map(({ title: name, desc }, i) => (
          <RevealItem key={name}>
            <div className="border-t border-line pt-7">
              <span className="font-mono text-xs tabular-nums text-orange">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-4 text-pretty font-serif text-2xl font-medium leading-snug text-ink">
                {name}
              </h3>
              <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">{desc}</p>
            </div>
          </RevealItem>
        ))}
      </RevealStagger>
    </section>
  )
}
