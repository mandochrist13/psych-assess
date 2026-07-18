import { Mail, MessageCircle, ArrowUpRight } from 'lucide-react'
import { site } from '@/content/site'
import { SectionLabel } from '@/components/ui/section-label'
import { Reveal } from '@/components/ui/reveal'
import { LinkedinIcon, FacebookIcon } from '@/components/ui/social-icons'

type IconComponent = (props: { className?: string }) => React.ReactNode

const ICONS: Record<string, IconComponent> = {
  Mail: ({ className }) => <Mail className={className} strokeWidth={1.5} aria-hidden />,
  MessageCircle: ({ className }) => (
    <MessageCircle className={className} strokeWidth={1.5} aria-hidden />
  ),
  Linkedin: LinkedinIcon,
  Facebook: FacebookIcon,
}

export function ContactCta() {
  const { eyebrow, title, intro, channels } = site.contact

  return (
    <section id="contact" className="on-dark scroll-mt-24 bg-orange-deep text-white">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-14 px-5 py-20 md:px-8 md:py-24 lg:grid-cols-12 lg:gap-20">
        <Reveal className="lg:col-span-6">
          <SectionLabel className="text-white/70">{eyebrow}</SectionLabel>
          <h2 className="mt-5 text-balance font-serif text-3xl font-medium leading-[1.12] tracking-tight md:text-4xl">
            {title}
          </h2>
          <p className="mt-6 max-w-lg text-pretty text-lg leading-relaxed text-white/85">{intro}</p>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-6">
          <ul className="flex flex-col">
            {channels.map(({ icon, label, value, href }) => {
              const Icon = ICONS[icon]
              const external = !href.startsWith('mailto:')
              return (
                <li key={label} className="border-t border-white/20 last:border-b">
                  <a
                    href={href}
                    {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className="group flex items-center gap-5 py-6 transition-opacity hover:opacity-80"
                  >
                    <Icon className="h-5 w-5 shrink-0" />
                    <span className="flex-1">
                      <span className="block font-mono text-[0.6875rem] uppercase tracking-[0.18em] text-white/70">
                        {label}
                      </span>
                      <span className="mt-1 block text-lg">{value}</span>
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden
                    />
                  </a>
                </li>
              )
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
