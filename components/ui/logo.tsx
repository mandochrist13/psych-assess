import { cn } from '@/lib/utils'

/**
 * Marque : deux carrés qui se recouvrent, repris du logo Psycho-Assess.
 * La zone de superposition mêle l'orange et le turquoise.
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 32 32"
      className={cn('shrink-0', className)}
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect x="2" y="8" width="18" height="18" fill="var(--orange)" opacity="0.85" />
      <rect x="12" y="4" width="18" height="18" fill="var(--teal)" opacity="0.8" />
    </svg>
  )
}
