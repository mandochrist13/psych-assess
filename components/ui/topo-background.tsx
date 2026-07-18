import { cn } from '@/lib/utils'

/**
 * Courbes de niveau (topographie) — clin d'œil à la cartographie
 * géoréférencée qui est au cœur du métier. Purement décoratif.
 */
export function TopoBackground({
  className,
  stroke = 'currentColor',
  opacity = 0.5,
}: {
  className?: string
  stroke?: string
  opacity?: number
}) {
  return (
    <svg
      aria-hidden="true"
      className={cn('pointer-events-none select-none', className)}
      viewBox="0 0 800 600"
      fill="none"
      preserveAspectRatio="xMidYMid slice"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g stroke={stroke} strokeWidth="1" fill="none" opacity={opacity}>
        <path d="M-40 470 C 120 400, 220 520, 380 440 S 640 360, 860 440" />
        <path d="M-40 430 C 120 360, 230 480, 390 400 S 650 320, 860 400" />
        <path d="M-40 390 C 130 320, 240 440, 400 360 S 650 285, 860 360" />
        <path d="M-40 350 C 140 285, 250 400, 410 320 S 660 250, 860 320" />
        <path d="M-40 310 C 150 250, 260 360, 420 285 S 665 215, 860 285" />
        <path d="M-40 270 C 160 215, 270 320, 430 250 S 670 185, 860 250" />
        <path d="M-40 230 C 170 180, 280 285, 440 215 S 675 155, 860 215" />
        <path d="M-40 190 C 180 145, 290 250, 450 180 S 680 125, 860 180" />
        <path d="M-40 150 C 190 110, 300 210, 460 145 S 685 95, 860 150" />
        <path d="M-40 110 C 200 80, 310 175, 470 115 S 690 70, 860 120" />
      </g>
    </svg>
  )
}
