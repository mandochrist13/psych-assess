import Image from 'next/image'
import { site } from '@/content/site'
import { SectionLabel } from '@/components/ui/section-label'
import { Reveal, RevealStagger, RevealItem } from '@/components/ui/reveal'

/**
 * Fonds alternés des monogrammes, repris de la palette de marque.
 * Assez contrastés pour que le bloc tienne visuellement sans photo.
 */
const MONOGRAM_STYLES = [
  { background: 'var(--teal-deep)', color: 'var(--teal-soft)' },
  { background: 'var(--orange)', color: '#ffffff' },
  { background: 'var(--teal)', color: 'var(--teal-deep)' },
]

export function Team() {
  const { eyebrow, title, intro, members, photoNote } = site.team

  return (
    <section id="equipe" className="scroll-mt-24">
      <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-24">
        <Reveal className="max-w-2xl">
          <SectionLabel>{eyebrow}</SectionLabel>
          <h2 className="mt-5 text-balance font-serif text-3xl font-medium leading-[1.12] tracking-tight text-ink md:text-4xl">
            {title}
          </h2>
          <p className="mt-6 text-pretty text-lg leading-relaxed text-muted-foreground">{intro}</p>
        </Reveal>

        <RevealStagger className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-3">
          {members.map(({ name, role, expertise, initials, photo }, i) => (
            <RevealItem key={name}>
              <article className="overflow-hidden rounded-md border border-line bg-paper">
                {photo ? (
                  <div className="relative aspect-4/5">
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                ) : (
                  /*
                    Pas de portrait disponible : monogramme sur aplat de marque.
                    Un visage de banque d'images serait trompeur — voir la note
                    dans content/site.ts (team.members).
                  */
                  <div
                    className="grid aspect-4/5 place-items-center"
                    style={MONOGRAM_STYLES[i % MONOGRAM_STYLES.length]}
                  >
                    <span aria-hidden className="font-serif text-6xl font-medium tracking-tight">
                      {initials}
                    </span>
                  </div>
                )}

                <div className="p-6">
                  <h3 className="font-serif text-lg font-medium leading-snug text-ink">{name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{role}</p>
                  <p className="mt-3 font-mono text-[0.6875rem] uppercase tracking-[0.18em] text-orange">
                    {expertise}
                  </p>
                </div>
              </article>
            </RevealItem>
          ))}
        </RevealStagger>

        <p className="mt-8 font-mono text-[0.6875rem] uppercase tracking-[0.18em] text-muted-foreground">
          {photoNote}
        </p>
      </div>
    </section>
  )
}
