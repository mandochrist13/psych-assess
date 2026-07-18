import Image from 'next/image'
import { site } from '@/content/site'
import { StatCounter } from '@/components/ui/stat-counter'
import { RevealStagger, RevealItem } from '@/components/ui/reveal'

export function Stats() {
  const { image, items } = site.stats

  return (
    <section
      aria-label="Le cabinet en chiffres"
      className="on-dark relative overflow-hidden bg-teal-deep"
    >
      {/* Décoratif : alt vide, l'information est dans les chiffres eux-mêmes. */}
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes="100vw"
        className="object-cover"
      />
      <span aria-hidden className="absolute inset-0 bg-teal-deep/85" />

      <div className="relative mx-auto max-w-6xl px-5 md:px-8">
        <RevealStagger className="grid grid-cols-2 gap-10 py-16 md:grid-cols-4 md:py-20">
          {items.map(({ value, suffix, display, label, animate }) => (
            <RevealItem key={label}>
              <p className="font-serif text-4xl font-medium tracking-tight text-white md:text-5xl">
                {animate ? <StatCounter to={value} suffix={suffix} /> : display}
              </p>
              <p className="mt-3 text-pretty text-sm leading-relaxed text-white/70">{label}</p>
            </RevealItem>
          ))}
        </RevealStagger>
      </div>
    </section>
  )
}
