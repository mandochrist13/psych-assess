import { SDGS } from '@/lib/sdg'
import { site } from '@/content/site'
import { SectionLabel } from '@/components/ui/section-label'
import { SdgTile } from '@/components/ui/sdg-badge'
import { Reveal } from '@/components/ui/reveal'

export function SdgGrid() {
  const { eyebrow, title, body, highlighted, note } = site.sdg
  const covered = new Set<number>(highlighted)

  return (
    <section className="border-t border-line bg-shell">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-14 px-5 py-20 md:px-8 md:py-24 lg:grid-cols-12 lg:gap-20">
        <Reveal className="lg:col-span-6">
          <SectionLabel>{eyebrow}</SectionLabel>
          <h2 className="mt-5 text-balance font-serif text-3xl font-medium leading-[1.12] tracking-tight text-ink md:text-4xl">
            {title}
          </h2>
          <p className="mt-6 text-pretty text-lg leading-relaxed text-muted-foreground">{body}</p>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-6">
          <ul
            aria-label="Les 17 Objectifs de Développement Durable des Nations Unies"
            className="grid grid-cols-5 gap-2 sm:grid-cols-6"
          >
            {SDGS.map((sdg) => (
              <li key={sdg.id}>
                <SdgTile id={sdg.id} dimmed={!covered.has(sdg.id)} />
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-muted-foreground">{note}</p>
        </Reveal>
      </div>
    </section>
  )
}
