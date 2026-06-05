'use client'
import { motion } from 'framer-motion'

interface WordRevealProps {
  text: string
  className?: string
  delay?: number
  stagger?: number
  once?: boolean
}

export function WordReveal({
  text,
  className = '',
  delay = 0,
  stagger = 0.05,
}: WordRevealProps) {
  const words = text.split(' ')

  const container = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: stagger,
        delayChildren: delay,
      },
    },
  }

  const wordVariant = {
    hidden: { y: '110%', opacity: 0 },
    visible: {
      y: '0%',
      opacity: 1,
      transition: {
        duration: 0.65,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  }

  return (
    <motion.span
      className={`inline ${className}`}
      variants={container}
      initial="hidden"
      animate="visible"
    >
      {words.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden mr-[0.22em] last:mr-0">
          <motion.span
            className="inline-block"
            variants={wordVariant}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </motion.span>
  )
}

/* Multi-line word reveal — each line staggered */
export function LineReveal({
  lines,
  className = '',
  delay = 0,
}: {
  lines: (string | React.ReactNode)[]
  className?: string
  delay?: number
}) {
  const container = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.12,
        delayChildren: delay,
      },
    },
  }

  const lineVariant = {
    hidden: { y: '108%', opacity: 0, skewY: 2 },
    visible: {
      y: '0%',
      opacity: 1,
      skewY: 0,
      transition: {
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  }

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="visible"
      className={className}
    >
      {lines.map((line, i) => (
        <div key={i} className="overflow-hidden">
          <motion.div variants={lineVariant}>
            {line}
          </motion.div>
        </div>
      ))}
    </motion.div>
  )
}

/* Scroll-triggered word reveal */
import { useInView } from 'framer-motion'
import { useRef } from 'react'

export function ScrollWordReveal({
  text,
  className = '',
  stagger = 0.04,
  delay = 0,
}: WordRevealProps) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px 0px' })
  const words = text.split(' ')

  const container = {
    hidden: {},
    visible: {
      transition: { staggerChildren: stagger, delayChildren: delay },
    },
  }

  const wordVariant = {
    hidden: { y: '110%', opacity: 0 },
    visible: {
      y: '0%',
      opacity: 1,
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
    },
  }

  return (
    <motion.span
      ref={ref}
      className={`inline ${className}`}
      variants={container}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
    >
      {words.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden mr-[0.22em] last:mr-0">
          <motion.span className="inline-block" variants={wordVariant}>
            {word}
          </motion.span>
        </span>
      ))}
    </motion.span>
  )
}
