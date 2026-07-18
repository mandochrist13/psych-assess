'use client'

import { motion, useReducedMotion, type Variants } from 'framer-motion'
import type { ReactNode } from 'react'

const buildVariants = (reduced: boolean, y: number): Variants => ({
  hidden: { opacity: 0, y: reduced ? 0 : y },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
})

/** Apparition au scroll, jouée une seule fois. */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 24,
  as = 'div',
}: {
  children: ReactNode
  className?: string
  delay?: number
  y?: number
  as?: 'div' | 'section' | 'li' | 'span'
}) {
  const reduced = useReducedMotion() ?? false
  const MotionTag = motion[as]
  return (
    <MotionTag
      className={className}
      variants={buildVariants(reduced, y)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-80px' }}
      transition={{ delay }}
    >
      {children}
    </MotionTag>
  )
}

/** Conteneur cadençant l'apparition de ses RevealItem enfants. */
export function RevealStagger({
  children,
  className,
  stagger = 0.08,
}: {
  children: ReactNode
  className?: string
  stagger?: number
}) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-60px' }}
      variants={{ visible: { transition: { staggerChildren: stagger } } }}
    >
      {children}
    </motion.div>
  )
}

export function RevealItem({
  children,
  className,
  y = 20,
}: {
  children: ReactNode
  className?: string
  y?: number
}) {
  const reduced = useReducedMotion() ?? false
  return (
    <motion.div className={className} variants={buildVariants(reduced, y)}>
      {children}
    </motion.div>
  )
}
