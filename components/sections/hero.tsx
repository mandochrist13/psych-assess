'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { site } from '@/content/site'
import { SectionLabel } from '@/components/ui/section-label'

export function Hero() {
  const { hero, brand } = site

  return (
    <section
      id="top"
      className="on-dark relative flex min-h-152 items-end overflow-hidden bg-teal-deep lg:min-h-[92vh]"
    >
      <Image
        src={hero.image.src}
        alt={hero.image.alt}
        fill
        priority
        sizes="100vw"
        quality={85}
        className="object-cover"
      />

      {/*
        Double voile : un assombrissement global puis un dégradé plus dense en
        bas, pour garantir le contraste AA du texte quelle que soit la photo.
      */}
      <div aria-hidden className="absolute inset-0 bg-teal-deep/45" />
      <div
        aria-hidden
        className="absolute inset-0 bg-linear-to-t from-teal-deep via-teal-deep/70 to-transparent"
      />

      <div className="relative mx-auto w-full max-w-6xl px-5 pb-20 pt-40 md:px-8 md:pb-24 lg:pb-28">
        <motion.div
          className="max-w-3xl"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <SectionLabel className="text-white/75">{hero.eyebrow}</SectionLabel>

          <h1 className="mt-6 text-balance font-serif text-[2.75rem] font-medium leading-[1.02] tracking-tight text-white sm:text-6xl lg:text-[4.5rem]">
            {hero.titleLead}{' '}
            <span className="italic text-orange-soft">{hero.titleAccent}</span>.
          </h1>

          <p className="mt-7 max-w-xl text-pretty text-lg leading-relaxed text-white/85">
            {hero.subtitle}
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href={hero.primary.href}
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-orange px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-orange-deep"
            >
              {hero.primary.label}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href={hero.secondary.href}
              className="inline-flex items-center justify-center rounded-full border border-white/40 px-6 py-3.5 text-sm font-medium text-white transition-colors hover:border-white hover:bg-white/10"
            >
              {hero.secondary.label}
            </a>
          </div>

          <p className="mt-14 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[0.6875rem] uppercase tracking-[0.18em] text-white/70">
            <span>{hero.meta}</span>
            {hero.badges.map((badge) => (
              <span key={badge} className="flex items-center gap-3">
                <span aria-hidden className="h-3 w-px bg-white/30" />
                {badge}
              </span>
            ))}
          </p>
        </motion.div>
      </div>

      <p className="sr-only">
        {brand.full} — {brand.tagline}. {brand.location}.
      </p>
    </section>
  )
}
