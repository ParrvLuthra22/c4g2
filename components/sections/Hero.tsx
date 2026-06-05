'use client'
import { motion } from 'framer-motion'
import { LineReveal } from '@/components/ui/WordReveal'
import { AnimatedCounter } from '@/components/ui/AnimatedCounter'
import Button from '@/components/ui/Button'

const stats = [
  { value: 112, prefix: '₹', suffix: '', label: 'Avg. Cost Per Lead', decimals: 0 },
  { value: 12, prefix: '', suffix: 'x', label: 'More Consults Booked', decimals: 0 },
  { value: 90, prefix: '', suffix: ' Days', label: 'Fully Handed Over', decimals: 0 },
]

export default function Hero() {
  return (
    <section
      className="relative bg-c1 min-h-[100svh] flex flex-col justify-end overflow-hidden noise"
      style={{ padding: '110px 22px 68px' }}
    >
      {/* Grid BG */}
      <div
        className="absolute inset-0 hero-grid-bg pointer-events-none"
        aria-hidden
      />

      {/* Radial Mesh */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `
            radial-gradient(ellipse 110% 70% at 70% -10%, rgba(0,180,154,0.18) 0%, transparent 55%),
            radial-gradient(ellipse 55% 45% at 0% 100%, rgba(0,180,154,0.08) 0%, transparent 55%)
          `,
        }}
        aria-hidden
      />

      {/* Glow Orb */}
      <div
        className="glow-orb absolute top-[-10%] right-[8%] w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(0,180,154,0.12) 0%, transparent 70%)' }}
        aria-hidden
      />

      {/* Content */}
      <div className="relative max-w-[1080px] mx-auto w-full">
        {/* Badge */}
        <motion.div
          className="mb-7"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <span className="inline-flex items-center gap-2 font-clash text-[0.6rem] font-bold tracking-[2.5px] uppercase bg-[rgba(255,255,255,0.06)] border border-[rgba(255,255,255,0.1)] text-white/50 px-4 py-2 rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-teal2 dot-blink" />
            For Healthcare Clinics Only
          </span>
        </motion.div>

        {/* Main Heading — Cinematic Line Reveal */}
        <h1 className="font-clash font-bold leading-[1.03] tracking-[-2px] text-white mb-5"
          style={{ fontSize: 'clamp(2.8rem, 8vw, 5.4rem)' }}
        >
          <LineReveal
            delay={0.35}
            lines={[
              <span key="1">Stop Running</span>,
              <span key="2">
                Random{' '}
                <span className="grad-text">Marketing.</span>
              </span>,
              <span key="3" className="text-white/90">Build The System.</span>,
            ]}
          />
        </h1>

        {/* Sub */}
        <motion.p
          className="text-white/50 font-sans font-normal leading-[1.82] max-w-[560px] mb-3"
          style={{ fontSize: 'clamp(0.95rem, 2vw, 1.1rem)' }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.7 }}
        >
          A complete patient acquisition engine —{' '}
          <strong className="text-white font-semibold">ads, AI follow-ups, CRM, reporting</strong>{' '}
          — built once, fully explained, handed to your clinic in 90 days.
        </motion.p>

        {/* Highlight Box */}
        <motion.div
          className="bg-[rgba(0,180,154,0.08)] border border-teal/30 rounded-xl px-5 py-4 max-w-[500px] mb-8 mt-5"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1.25, duration: 0.6 }}
        >
          <p className="font-sans text-[0.88rem] leading-[1.75] text-white/80">
            Most agencies charge <strong className="text-white">₹5–6L/year</strong> and you own nothing at the end.
            We build it once for{' '}
            <strong className="text-teal2 text-[0.94rem]">₹3 Lakh</strong>{' '}
            — and everything is{' '}
            <strong className="text-white">100% yours forever.</strong>
          </p>
        </motion.div>

        {/* CTAs */}
        <motion.div
          className="flex flex-wrap gap-3 mb-14"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.45, duration: 0.6 }}
        >
          <Button variant="primary" size="lg" href="#book">
            Book Free Strategy Call
          </Button>
          <Button variant="outline" size="lg" href="#system">
            See The System
          </Button>
        </motion.div>

        {/* Stats Strip */}
        <motion.div
          className="grid grid-cols-3 bg-white/[0.04] border border-white/[0.06] rounded-2xl overflow-hidden"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.6, duration: 0.7 }}
        >
          {stats.map((stat, i) => (
            <div
              key={i}
              className={`px-4 py-5 text-center bg-white/[0.02] ${i < stats.length - 1 ? 'border-r border-white/[0.06]' : ''}`}
            >
              <div
                className="font-clash font-bold leading-none tracking-[-1px] text-white mb-1.5"
                style={{ fontSize: 'clamp(1.7rem, 4vw, 2.1rem)' }}
              >
                <span className="text-teal2">{stat.prefix}</span>
                <AnimatedCounter end={stat.value} suffix={stat.suffix} decimals={stat.decimals} />
              </div>
              <p className="font-sans text-[0.62rem] font-medium text-white/28 uppercase tracking-[0.8px] leading-snug">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>

        {/* Disclaimer */}
        <motion.p
          className="mt-4 text-[0.65rem] text-white/20 font-sans"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 0.5 }}
        >
          ₹1L+ monthly ad budget required · Only 3 builds per month · +18% GST
        </motion.p>
      </div>
    </section>
  )
}
