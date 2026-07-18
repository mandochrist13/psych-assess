import Image from 'next/image'
import { Fuel, Pickaxe, TreePine, Factory, Landmark, HandHeart, type LucideIcon } from 'lucide-react'
import { site } from '@/content/site'
import { SectionLabel } from '@/components/ui/section-label'
import { Reveal, RevealStagger, RevealItem } from '@/components/ui/reveal'

const ICONS: Record<string, LucideIcon> = {
  Fuel,
  Pickaxe,
  TreePine,
  Factory,
  Landmark,
  HandHeart,
}

export function TargetClients() {
  const { eyebrow, title, items } = site.clients

  return (
    <section className="border-t border-line bg-shell">
      <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-24">
        <Reveal className="max-w-2xl">
          <SectionLabel>{eyebrow}</SectionLabel>
          <h2 className="mt-5 text-balance font-serif text-3xl font-medium leading-[1.12] tracking-tight text-ink md:text-4xl">
            {title}
          </h2>
        </Reveal>

        <RevealStagger className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3">
          {items.map(({ icon, label, image }) => {
            const Icon = ICONS[icon]
            return (
              <RevealItem key={label}>
                {/* TODO photo : voir content/site.ts (clients.items[].image) */}
                <article className="group relative aspect-4/3 overflow-hidden rounded-md">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(max-width: 768px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {/* Voile dégradé : garantit la lisibilité du libellé sur n'importe quelle photo */}
                  <span
                    aria-hidden
                    className="absolute inset-0 bg-linear-to-t from-teal-deep via-teal-deep/45 to-transparent"
                  />
                  <div className="absolute inset-x-0 bottom-0 flex items-center gap-2.5 p-5">
                    <Icon className="h-4 w-4 shrink-0 text-teal-soft" strokeWidth={1.75} aria-hidden />
                    <span className="text-pretty text-sm font-medium leading-snug text-white">
                      {label}
                    </span>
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
