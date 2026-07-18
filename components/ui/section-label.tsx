import { cn } from '@/lib/utils'

/**
 * Eyebrow éditorial : IBM Plex Mono, majuscules espacées.
 * Volontairement sans ornement — le contraste typographique suffit.
 */
export function SectionLabel({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <p
      className={cn(
        'font-mono text-[0.6875rem] uppercase tracking-[0.24em] text-muted-foreground',
        className,
      )}
    >
      {children}
    </p>
  )
}
