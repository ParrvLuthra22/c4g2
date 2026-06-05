'use client'
import { motion, useInView, type Variants } from 'framer-motion'
import { useRef } from 'react'

const wordVariant: Variants = {
  hidden: { y: '110%', opacity: 0 },
  visible: {
    y: '0%',
    opacity: 1,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
}

const lineVariant: Variants = {
  hidden: { y: '108%', opacity: 0, skewY: 2.5 },
  visible: {
    y: '0%',
    opacity: 1,
    skewY: 0,
    transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] },
  },
}

/* Word-by-word reveal — animates on mount */
export function WordReveal({
  text,
  className = '',
  stagger = 0.05,
  delay = 0,
}: {
  text: string
  className?: string
  stagger?: number
  delay?: number
}) {
  const words = text.split(' ')

  return (
    <motion.span
      className={`inline ${className}`}
      initial="hidden"
      animate="visible"
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: stagger, delayChildren: delay } },
      }}
    >
      {words.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden mr-[0.22em] last:mr-0 align-bottom">
          <motion.span className="inline-block" variants={wordVariant}>
            {word}
          </motion.span>
        </span>
      ))}
    </motion.span>
  )
}

/* Line-by-line — animates on mount */
export function LineReveal({
  lines,
  className = '',
  delay = 0,
}: {
  lines: (string | React.ReactNode)[]
  className?: string
  delay?: number
}) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      animate="visible"
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: 0.12, delayChildren: delay } },
      }}
    >
      {lines.map((line, i) => (
        <div key={i} className="overflow-hidden">
          <motion.div variants={lineVariant}>{line}</motion.div>
        </div>
      ))}
    </motion.div>
  )
}

/* Scroll-triggered version */
export function ScrollWordReveal({
  text,
  className = '',
  stagger = 0.04,
  delay = 0,
}: {
  text: string
  className?: string
  stagger?: number
  delay?: number
}) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px 0px' })
  const words = text.split(' ')

  return (
    <motion.span
      ref={ref}
      className={`inline ${className}`}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: stagger, delayChildren: delay } },
      }}
    >
      {words.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden mr-[0.22em] last:mr-0 align-bottom">
          <motion.span className="inline-block" variants={wordVariant}>
            {word}
          </motion.span>
        </span>
      ))}
    </motion.span>
  )
}

export function ScrollLineReveal({
  lines,
  className = '',
  delay = 0,
}: {
  lines: (string | React.ReactNode)[]
  className?: string
  delay?: number
}) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px 0px' })

  return (
    <motion.div
      ref={ref}
      className={className}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: 0.12, delayChildren: delay } },
      }}
    >
      {lines.map((line, i) => (
        <div key={i} className="overflow-hidden">
          <motion.div variants={lineVariant}>{line}</motion.div>
        </div>
      ))}
    </motion.div>
  )
}
