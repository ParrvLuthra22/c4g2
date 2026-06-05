'use client'
import { motion } from 'framer-motion'
import { Reveal } from '@/components/ui/Reveal'
import Button from '@/components/ui/Button'
import { LineReveal } from '@/components/ui/WordReveal'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const badges = [
  'No commitment', '45 minutes', '₹1L+ budget only', '3 slots per month', '₹50K guarantee',
]

export default function FinalCTA() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })

  return (
    <section
      id="book"
      ref={ref}
      className="bg-c3 py-28 px-5 relative overflow-hidden text-center noise"
    >
      {/* Glow */}
      <div
        className="glow-orb absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(0,180,154,0.12) 0%, transparent 65%)' }}
        aria-hidden
      />

      {/* Grid */}
      <div className="absolute inset-0 hero-grid-bg opacity-30 pointer-events-none" aria-hidden />

      <div className="relative max-w-[660px] mx-auto">
        {/* Live Spot Badge */}
        <motion.div
          className="inline-flex items-center gap-2 bg-[rgba(255,61,46,0.12)] border border-[rgba(255,61,46,0.28)] rounded-full px-5 py-2 mb-8"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 0.2 }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-danger dot-blink" />
          <span className="font-clash font-bold text-[0.62rem] tracking-[2px] uppercase text-[#ff6655]">
            1 Spot Remaining This Month
          </span>
        </motion.div>

        {/* Eyebrow */}
        <motion.p
          className="font-clash text-[0.6rem] font-bold tracking-[3px] uppercase text-teal2 mb-4"
          initial={{ opacity: 0, y: 12 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3 }}
        >
          // Book Free Strategy Call
        </motion.p>

        {/* Heading */}
        <h2
          className="font-clash font-bold leading-[1.05] tracking-[-1.5px] text-white mb-5"
          style={{ fontSize: 'clamp(2rem, 6vw, 3.6rem)' }}
        >
          {inView && (
            <LineReveal
              delay={0.4}
              lines={[
                'Your Clinic Doesn\'t Need',
                'More Random Marketing.',
                <span key="3" className="text-teal2">It Needs A Better System.</span>,
              ]}
            />
          )}
        </h2>

        {/* Body */}
        <motion.p
          className="font-sans text-white/50 text-[0.92rem] leading-[1.82] mb-4 max-w-[520px] mx-auto"
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.85 }}
        >
          One that tracks everything. Follows up faster. Uses AI properly.
          Makes your team sharper. Reduces chaos. Helps you scale properly.
        </motion.p>

        <motion.p
          className="font-clash font-semibold text-teal2 text-[0.9rem] mb-9"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 1 }}
        >
          If we don't show results — we refund your money.
        </motion.p>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 1.1, type: 'spring', stiffness: 300 }}
        >
          <Button
            variant="primary"
            size="lg"
            href="https://calendly.com"
            className="text-[1rem] px-10 py-5 shadow-[0_0_40px_rgba(0,180,154,0.3)]"
          >
            Book The Strategy Call
          </Button>
        </motion.div>

        {/* Badges */}
        <motion.div
          className="flex flex-wrap items-center justify-center gap-2.5 mt-7"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 1.25 }}
        >
          {badges.map((b, i) => (
            <span
              key={i}
              className="font-sans text-[0.7rem] text-white/35 bg-white/[0.05] border border-white/[0.08] px-3 py-1.5 rounded-full"
            >
              {b}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
