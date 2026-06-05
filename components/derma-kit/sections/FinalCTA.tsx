'use client'
import { motion } from 'framer-motion'
import { Reveal } from '@/components/derma-kit/ui/Reveal'
import { ScrollLineReveal } from '@/components/derma-kit/ui/WordReveal'
import Button from '@/components/derma-kit/ui/Button'

const badges = [
  '100% Money-Back',
  'Instant Download',
  'Lifetime Access',
  'No Agency Needed',
  'Made for India',
]

export default function FinalCTA() {
  return (
    <section className="bg-dark py-28 px-5 relative overflow-hidden text-center noise">
      {/* Animated mesh gradient bg */}
      <motion.div
        className="absolute inset-0 pointer-events-none opacity-50"
        style={{
          background: `
            radial-gradient(ellipse 60% 60% at 30% 30%, rgba(0,169,143,0.15) 0%, transparent 60%),
            radial-gradient(ellipse 50% 50% at 70% 70%, rgba(0,201,171,0.12) 0%, transparent 60%)
          `,
        }}
        animate={{
          backgroundPosition: ['0% 0%', '100% 100%', '0% 0%'],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
        aria-hidden
      />

      {/* Grid bg */}
      <div className="absolute inset-0 grid-bg pointer-events-none opacity-40" aria-hidden />

      <div className="relative max-w-[680px] mx-auto">
        <Reveal>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2.5 bg-[rgba(232,50,30,0.12)] border border-[rgba(232,50,30,0.3)] rounded-md px-3.5 py-2 mb-6"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-danger2 dot-pulse" />
            <span className="font-display text-[0.66rem] tracking-[0.12em] uppercase font-bold text-[#ff7766]">
              23 Spots Left at ₹249
            </span>
          </motion.div>

          <h2
            className="font-display font-extrabold text-white leading-[1.05] tracking-[-0.04em] mb-4"
            style={{ fontSize: 'clamp(2rem, 5vw, 3.6rem)' }}
          >
            <ScrollLineReveal
              lines={[
                'Your Next 10 Skin Patients',
                <span key="2" className="text-teal2">Are Already Scrolling.</span>,
              ]}
            />
          </h2>

          <p className="text-white/55 text-[0.95rem] leading-[1.8] mb-3">
            Give yourself the system to reach them — for less than one wasted day of ad spend.
          </p>
          <p className="text-teal2 font-semibold text-[0.88rem] mb-8">
            If it doesn't bring more patients — we refund every rupee. No questions.
          </p>

          <Button variant="primary" size="lg" href="/derma-kit/checkout" breathing className="!text-[1rem] !py-5 !px-12">
            Get the Derma Kit — ₹299 Only
          </Button>

          {/* Badges */}
          <div className="flex flex-wrap justify-center gap-2 mt-8">
            {badges.map((b, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + i * 0.06 }}
                className="font-display text-[0.65rem] font-bold tracking-[0.1em] uppercase text-white/55 bg-white/[0.04] border border-white/[0.08] rounded-md px-3 py-1.5"
              >
                {b}
              </motion.span>
            ))}
          </div>

          <p className="text-[0.65rem] text-white/20 mt-6 font-mono">
            clinics.coolcliqsolutions.com/dermatologist
          </p>
        </Reveal>
      </div>
    </section>
  )
}
