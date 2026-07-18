'use client'

import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { site } from '@/content/site'
import { LogoMark } from '@/components/ui/logo'

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Empêche le défilement de l'arrière-plan quand le menu mobile est ouvert
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    // En haut de page le header flotte au-dessus du hero sombre : le texte
    // passe en blanc. Dès qu'on défile, il repasse sur fond clair.
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-colors duration-300',
        scrolled || open
          ? 'border-b border-line bg-paper/90 text-ink backdrop-blur-md'
          : 'on-dark bg-transparent text-white',
      )}
    >
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between px-5 py-4 md:px-8">
        <a
          href="#top"
          className="flex items-center gap-2.5 font-serif text-lg font-medium tracking-tight"
        >
          <LogoMark className="h-6 w-6" />
          {site.brand.name}
        </a>

        <nav aria-label="Navigation principale" className="hidden items-center gap-8 lg:flex">
          {site.nav.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={cn(
                'text-sm transition-opacity hover:opacity-70',
                scrolled ? 'text-muted-foreground' : 'text-white/90',
              )}
            >
              {link.label}
            </a>
          ))}
          <a
            href={site.nav.cta.href}
            className={cn(
              'rounded-full px-5 py-2.5 text-sm font-medium text-white transition-colors',
              scrolled ? 'bg-orange-deep hover:bg-orange' : 'bg-orange hover:bg-orange-deep',
            )}
          >
            {site.nav.cta.label}
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="menu-mobile"
          aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
          className={cn(
            'grid h-10 w-10 place-items-center rounded-full transition-colors lg:hidden',
            scrolled || open ? 'hover:bg-shell' : 'hover:bg-white/15',
          )}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Menu mobile */}
      <div
        id="menu-mobile"
        hidden={!open}
        className="border-t border-line bg-paper px-5 pb-8 pt-4 lg:hidden"
      >
        <nav aria-label="Navigation mobile" className="flex flex-col">
          {site.nav.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="border-b border-line py-4 font-serif text-xl text-ink"
            >
              {link.label}
            </a>
          ))}
          <a
            href={site.nav.cta.href}
            onClick={() => setOpen(false)}
            className="mt-6 rounded-full bg-orange-deep px-5 py-3.5 text-center text-sm font-medium text-white"
          >
            {site.nav.cta.label}
          </a>
        </nav>
      </div>
    </header>
  )
}
