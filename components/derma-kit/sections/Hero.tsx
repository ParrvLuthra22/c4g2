'use client'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { LineReveal } from '@/components/derma-kit/ui/WordReveal'
import { AnimatedCounter } from '@/components/derma-kit/ui/AnimatedCounter'
import CountdownTimer from '@/components/derma-kit/ui/CountdownTimer'
import Button from '@/components/derma-kit/ui/Button'

export default function Hero() {
  return (
    <section className="relative bg-dark min-h-[100svh] flex flex-col justify-end overflow-hidden noise pt-28 pb-16 px-5">
      {/* Grid bg */}
      <div className="absolute inset-0 grid-bg pointer-events-none opacity-60" aria-hidden />
      {/* Radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `
            radial-gradient(ellipse 110% 75% at 65% -10%, rgba(0,169,143,0.22) 0%, transparent 55%),
            radial-gradient(ellipse 55% 45% at 0% 100%, rgba(0,169,143,0.1) 0%, transparent 55%)
          `,
        }}
        aria-hidden
      />
      {/* Floating glow orb */}
      <div
        className="glow-orb absolute -top-20 right-[5%] w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(0,201,171,0.13) 0%, transparent 70%)' }}
        aria-hidden
      />

      <div className="relative max-w-[1080px] mx-auto w-full">
        {/* Countdown urgency bar */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.6 }}
          className="inline-flex items-center gap-2.5 bg-[rgba(232,50,30,0.12)] border border-[rgba(232,50,30,0.3)] rounded-md px-3.5 py-2 mb-6"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-danger2 dot-pulse" />
          <span className="font-display text-[0.66rem] tracking-[0.12em] uppercase font-bold text-[#ff7766]">
            Introductory Price Ends In{' '}
            <CountdownTimer variant="hero" />{' '}
            — 23 Spots at ₹249
          </span>
        </motion.div>

        {/* Hero H1 with cinematic line reveal */}
        <h1
          className="font-clash text-white font-semibold leading-[1.05] tracking-[-0.02em] mb-5"
          style={{ fontSize: 'clamp(2.4rem, 6.5vw, 5rem)' }}
        >
          <LineReveal
            delay={0.35}
            lines={[
              <span key="1">Fill Your Skin Clinic.</span>,
              <span key="2" className="text-teal2">
                Stop Paying ₹20,000/mo
              </span>,
              <span key="3">
                to an{' '}
                <span className="underline decoration-teal decoration-4 underline-offset-[8px]">
                  Agency.
                </span>
              </span>,
            ]}
          />
        </h1>

        {/* Desc */}
        <motion.p
          className="text-white/60 text-[1.05rem] leading-[1.78] max-w-[620px] mb-2"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.7 }}
        >
          Get the complete <strong className="text-white font-semibold">Dermatologist Funnel Starter Kit</strong> — Meta ad scripts, WhatsApp follow-up sequences, CRM setup, receptionist scripts, lead tracking — everything your clinic needs to get new patients. <strong className="text-white font-semibold">Built for Indian dermatologists. Plug. Play. Get Patients.</strong>
        </motion.p>

        {/* Price box */}
        <motion.div
          className="bg-[rgba(0,169,143,0.08)] border border-[rgba(0,169,143,0.28)] rounded-xl px-5 py-4 mt-5 mb-7 max-w-[560px] flex items-center gap-5 flex-wrap"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1.25, duration: 0.6 }}
        >
          <div>
            <div className="font-display font-extrabold text-teal2 text-[3rem] leading-none tracking-[-0.04em]">
              ₹249
            </div>
            <div className="text-[0.85rem] text-white/40 line-through">₹1,999</div>
            <div className="inline-block bg-teal text-white font-display text-[0.68rem] font-bold px-2.5 py-0.5 rounded mt-1">
              75% OFF
            </div>
          </div>
          <div className="text-[0.88rem] text-white/55 leading-[1.7] flex-1 min-w-[180px]">
            <strong className="text-white">One-time payment. Lifetime access.</strong><br />
            Instant download. No subscription.<br />
            100% Money-Back Guarantee.<br />
            <span className="text-teal2 font-semibold">Less than one wasted day of ad spend.</span>
          </div>
        </motion.div>

        {/* CTAs */}
        <motion.div
          className="flex flex-wrap gap-3 mb-14"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4, duration: 0.6 }}
        >
          <Button variant="primary" size="lg" href="/derma-kit/checkout" breathing>
            Get Instant Access — ₹299
          </Button>
          <Link
            href="#proof"
            className="inline-flex items-center gap-2 font-display font-semibold text-[0.85rem] px-7 py-3.5 rounded-lg bg-transparent text-white border-2 border-white/25 hover:border-teal2 hover:text-teal2 transition-all"
          >
            See Real Ad Results <span>→</span>
          </Link>
        </motion.div>

        {/* Stats */}
        <motion.div
          className="grid grid-cols-3 bg-white/[0.04] border border-white/[0.07] rounded-2xl overflow-hidden"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.55, duration: 0.7 }}
        >
          {[
            { val: 5, suffix: '+', label: 'Treatment Funnels' },
            { val: 30, suffix: 'min', label: 'To First Ad' },
            { val: 100, suffix: '%', label: 'Money-Back' },
          ].map((s, i) => (
            <div
              key={i}
              className={`px-3 py-5 text-center bg-white/[0.02] ${
                i < 2 ? 'border-r border-white/[0.07]' : ''
              }`}
            >
              <div
                className="font-display font-extrabold text-white leading-none tracking-[-0.04em]"
                style={{ fontSize: 'clamp(1.5rem, 4vw, 1.9rem)' }}
              >
                <AnimatedCounter end={s.val} />
                <span className="text-teal2">{s.suffix}</span>
              </div>
              <div className="text-[0.62rem] text-white/35 mt-1.5 font-medium tracking-[0.04em] uppercase">
                {s.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
