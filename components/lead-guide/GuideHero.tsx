'use client'

import { motion, useReducedMotion } from 'framer-motion'

const pills = [
  'Why leads go cold',
  'The follow-up gap',
  'Front desk mistakes',
  'Agency vs system',
  'AI automation',
  '30-day fix plan',
]

const avatars = [
  { initial: 'R', bg: '#00a98f' },
  { initial: 'P', bg: '#3b82f6' },
  { initial: 'A', bg: '#d97706' },
  { initial: 'S', bg: '#7c3aed' },
  { initial: 'M', bg: '#e03030' },
]

const ease = [0.22, 1, 0.36, 1] as const

function fadeUp(delay = 0, y = 32) {
  return {
    initial: { opacity: 0, y },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.85, delay, ease },
  }
}

export default function GuideHero() {
  const reduced = useReducedMotion()

  function scrollToForm(e: React.MouseEvent) {
    e.preventDefault()
    document.getElementById('form')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="top"
      className="relative min-h-svh flex flex-col justify-center px-6 pt-36 pb-28 overflow-hidden"
      style={{ background: 'var(--hero-bg)' }}
    >
      {/* Top accent line */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent 0%, #00b49a 35%, #00d4b6 65%, transparent 100%)' }}
      />

      {/* Glow orbs */}
      <div
        className="pointer-events-none absolute"
        style={{
          top: '-18%', right: '-10%',
          width: 'min(70vw, 720px)', height: 'min(70vw, 720px)',
          background: 'radial-gradient(ellipse, var(--hero-glow1) 0%, transparent 62%)',
          animation: reduced ? 'none' : 'glowFloat 11s ease-in-out infinite alternate',
        }}
      />
      <div
        className="pointer-events-none absolute"
        style={{
          bottom: '-10%', left: '-6%',
          width: 'min(50vw, 500px)', height: 'min(50vw, 500px)',
          background: 'radial-gradient(ellipse, var(--hero-glow2) 0%, transparent 65%)',
        }}
      />

      {/* Dot grid */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: 'radial-gradient(circle, var(--hero-dot) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
          maskImage: 'var(--hero-dot-mask)',
          WebkitMaskImage: 'var(--hero-dot-mask)',
        }}
      />

      {/* Content — centered */}
      <div className="relative max-w-[760px] mx-auto w-full flex flex-col items-center text-center">

        {/* Badge */}
        <motion.div
          {...(reduced ? {} : fadeUp(0.05, 16))}
          className="inline-flex items-center gap-2.5 mb-10 px-4 py-2 rounded-full border"
          style={{ background: 'rgba(232,50,30,.08)', borderColor: 'rgba(232,50,30,.22)' }}
        >
          <span className="w-[7px] h-[7px] rounded-full flex-shrink-0 dot-pulse" style={{ background: '#e8321e' }} />
          <span className="font-sans text-[11px] font-semibold tracking-[0.14em] uppercase" style={{ color: '#ff8877' }}>
            Free Guide &nbsp;·&nbsp; 847 Clinic Owners Downloaded This Week
          </span>
        </motion.div>

        {/* Pre-headline */}
        <motion.span
          {...(reduced ? {} : fadeUp(0.15, 20))}
          className="block font-sans text-[clamp(13px,1.8vw,15px)] font-medium tracking-[0.12em] uppercase mb-3"
          style={{ color: 'var(--hero-pre-text)' }}
        >
          If your clinic is paying for ads —
        </motion.span>

        {/* "7 Reasons" — overflow:clip + paddingBottom so 's' descender never clips */}
        <div style={{ overflow: 'clip', paddingBottom: 10, marginBottom: 2 }}>
          <motion.span
            initial={reduced ? false : { opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.22, ease }}
            className="block font-display italic text-teal2"
            style={{ fontSize: 'clamp(76px, 12vw, 120px)', letterSpacing: '-0.04em', fontWeight: 900, lineHeight: 1.05 }}
          >
            7 Reasons
          </motion.span>
        </div>

        {/* "You're Still Not" */}
        <div style={{ overflow: 'clip', paddingBottom: 6, marginBottom: 2 }}>
          <motion.span
            initial={reduced ? false : { opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.38, ease }}
            className="block font-sans font-bold leading-[1.1]"
            style={{ fontSize: 'clamp(30px,5.5vw,56px)', letterSpacing: '-0.03em', color: 'var(--tx-primary)' }}
          >
            You&rsquo;re Still Not
          </motion.span>
        </div>

        {/* "Getting Patients." */}
        <div style={{ overflow: 'clip', paddingBottom: 10, marginBottom: 24 }}>
          <motion.span
            initial={reduced ? false : { opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.48, ease }}
            className="block font-sans font-bold leading-[1.1]"
            style={{ fontSize: 'clamp(30px,5.5vw,56px)', letterSpacing: '-0.03em', color: 'var(--tx-primary)' }}
          >
            <span style={{ borderBottom: '3px solid #00b49a', paddingBottom: '6px' }}>
              Getting Patients.
            </span>
          </motion.span>
        </div>

        {/* Body copy */}
        <motion.p
          {...(reduced ? {} : fadeUp(0.60, 20))}
          className="font-sans leading-[1.85] mb-10 max-w-[540px]"
          style={{ fontSize: 'clamp(15px,2vw,17px)', color: 'var(--hero-body-text)' }}
        >
          You&rsquo;re running ads. Paying an agency ₹20,000+ every month.<br className="hidden sm:block" />
          Posting reels. Boosting posts. Trying everything.{' '}
          <strong className="font-semibold" style={{ color: 'var(--hero-body-strong)' }}>
            The patients still aren&rsquo;t coming.
          </strong>{' '}
          This guide tells you why — and it&rsquo;s{' '}
          <span className="font-semibold" style={{ color: 'var(--hero-gold)' }}>
            probably not what you think.
          </span>
        </motion.p>

        {/* Pills */}
        <motion.div
          className="flex flex-wrap justify-center gap-2.5 mb-12 max-w-[580px]"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: reduced ? 0 : 0.07, delayChildren: 0.72 } },
          }}
        >
          {pills.map((p) => (
            <motion.div
              key={p}
              variants={reduced ? {} : {
                hidden: { opacity: 0, scale: 0.88, y: 10 },
                visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.5, ease } },
              }}
              className="flex items-center gap-1.5 px-4 py-2 rounded-full font-sans text-[13px] border cursor-default select-none transition-colors duration-200"
              style={{
                background: 'var(--hero-pill-bg)',
                borderColor: 'var(--hero-pill-border)',
                color: 'var(--hero-pill-text)',
              }}
              whileHover={{ scale: 1.03 }}
            >
              <span className="font-bold text-teal" style={{ fontSize: 11 }}>✓</span>
              {p}
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          {...(reduced ? {} : fadeUp(0.95, 24))}
          className="flex flex-col items-center gap-3"
        >
          <motion.a
            href="#form"
            onClick={scrollToForm}
            className="inline-flex items-center gap-3 text-white font-sans font-semibold rounded-xl no-underline cursor-pointer"
            style={{
              background: '#00b49a',
              fontSize: 'clamp(15px,2vw,17px)',
              padding: '17px 40px',
              boxShadow: '0 0 0 0 rgba(0,169,143,.5), 0 10px 32px rgba(0,169,143,.22)',
              animation: reduced ? 'none' : 'breathe 2.8s ease-in-out infinite',
            }}
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.2 }}
          >
            Get Free Guide — Straight to My Email
            <motion.span
              animate={reduced ? {} : { y: [0, 4, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              style={{ fontSize: '1.1rem' }}
            >
              ↓
            </motion.span>
          </motion.a>
          <p className="font-sans text-[12px]" style={{ color: 'var(--hero-cta-note)' }}>
            Takes 30 seconds &nbsp;·&nbsp;{' '}
            <span style={{ color: '#00b49a' }}>100% free</span>
            &nbsp;·&nbsp; No spam, ever
          </p>
        </motion.div>

        {/* Social proof */}
        <motion.div
          {...(reduced ? {} : fadeUp(1.1, 20))}
          className="mt-16 pt-8 w-full flex flex-wrap justify-center items-center gap-5"
          style={{ borderTop: '1px solid var(--hero-proof-border)' }}
        >
          <div className="flex items-center">
            {avatars.map((av, i) => (
              <div
                key={i}
                className="w-8 h-8 rounded-full border-2 flex items-center justify-center font-sans text-[12px] font-bold text-white"
                style={{
                  background: av.bg,
                  borderColor: 'var(--hero-bg)',
                  marginRight: i < avatars.length - 1 ? -8 : 0,
                  position: 'relative',
                  zIndex: avatars.length - i,
                }}
              >
                {av.initial}
              </div>
            ))}
          </div>

          <div className="font-sans text-[13px] text-left leading-[1.6]" style={{ color: 'var(--hero-proof-text)' }}>
            <span className="font-semibold" style={{ color: 'var(--hero-proof-strong)' }}>847+ clinic owners</span>{' '}
            downloaded this week<br />
            <span style={{ fontSize: 11 }}>Dermatologists · Chiropractors · Ayurveda · Hair Clinics</span>
          </div>

          <div className="hidden sm:block w-px h-7" style={{ background: 'var(--hero-proof-div)' }} />
          <div className="text-center">
            <div className="font-sans font-bold text-teal2" style={{ fontSize: 20, letterSpacing: '-0.02em' }}>Free</div>
            <div className="font-sans text-[11px]" style={{ color: 'var(--hero-proof-stat)' }}>Always</div>
          </div>

          <div className="hidden sm:block w-px h-7" style={{ background: 'var(--hero-proof-div)' }} />
          <div className="text-center">
            <div className="font-sans font-bold text-teal2" style={{ fontSize: 20, letterSpacing: '-0.02em' }}>8 pg</div>
            <div className="font-sans text-[11px]" style={{ color: 'var(--hero-proof-stat)' }}>Visual PDF</div>
          </div>
        </motion.div>

      </div>

      <style>{`
        @keyframes glowFloat {
          from { transform: translate(0,0) scale(1); }
          to   { transform: translate(-28px, 32px) scale(1.09); }
        }
      `}</style>
    </section>
  )
}
