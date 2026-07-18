import { site } from '@/content/site'
import { LogoMark } from '@/components/ui/logo'

export function Footer() {
  const { brand, nav, footer } = site

  return (
    <footer className="on-dark bg-teal-deep text-white">
      <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-20">
        <div className="flex flex-col gap-12 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="flex items-center gap-2.5 font-serif text-xl font-medium tracking-tight">
              <LogoMark className="h-6 w-6" />
              {brand.full}
            </p>
            <p className="mt-4 max-w-xs text-pretty leading-relaxed text-white/70">
              {footer.tagline}
            </p>
            <p className="mt-4 font-mono text-[0.6875rem] uppercase tracking-[0.18em] text-white/60">
              {brand.location}
            </p>
          </div>

          <nav aria-label="Navigation de pied de page">
            <ul className="flex flex-col gap-3">
              {nav.links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-white/70 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <p className="mt-16 border-t border-white/15 pt-8 text-sm text-white/60">
          {footer.copyright}
        </p>
      </div>
    </footer>
  )
}
