import { cn } from '@/lib/utils'
import { sdgById } from '@/lib/sdg'

/**
 * Pastille d'Objectif de Développement Durable aux couleurs officielles de l'ONU.
 * Le numéro seul est affiché ; l'intitulé complet passe par le title/aria-label.
 */
export function SdgBadge({ id, className }: { id: number; className?: string }) {
  const sdg = sdgById(id)
  const label = `Objectif de développement durable ${sdg.id} — ${sdg.title}`

  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-1 font-mono text-[0.6875rem] font-medium tabular-nums text-white',
        className,
      )}
      style={{ backgroundColor: sdg.color }}
      title={label}
      aria-label={label}
      role="img"
    >
      ODD {sdg.id}
    </span>
  )
}

/**
 * Variante carrée pour la mosaïque des 17 objectifs.
 * `dimmed` grise les objectifs sur lesquels le cabinet n'est pas encore intervenu.
 */
export function SdgTile({ id, dimmed = false }: { id: number; dimmed?: boolean }) {
  const sdg = sdgById(id)
  const label = `Objectif de développement durable ${sdg.id} — ${sdg.title}`

  return (
    <span
      className={cn(
        'grid aspect-square place-items-center rounded-md font-mono text-sm font-medium tabular-nums text-white transition-opacity duration-300',
        dimmed && 'opacity-25',
      )}
      style={{ backgroundColor: sdg.color }}
      title={label}
      aria-label={label}
      role="img"
    >
      {sdg.id}
    </span>
  )
}
