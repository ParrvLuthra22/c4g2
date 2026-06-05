'use client'
import { motion } from 'framer-motion'
import { Reveal } from '@/components/derma-kit/ui/Reveal'
import { ScrollLineReveal } from '@/components/derma-kit/ui/WordReveal'
import Eyebrow from '@/components/derma-kit/ui/Eyebrow'
import Button from '@/components/derma-kit/ui/Button'

const bad = [
  'Pay every month. Stop paying — everything stops.',
  'You own nothing. No ad account. No data. No assets.',
  '₹2,40,000 a year. For leads that go cold.',
  'No follow-up system. Front desk calls once. Done.',
  "Black box. You don't know what's running or why.",
  'CPL looks good on reports. Revenue tells a different story.',
  'No receptionist training. Leads drop at the first call.',
]

const good = [
  'One-time ₹299. Yours forever. No monthly fees.',
  'You own every asset — ads, scripts, automation, data.',
  '₹299 total investment. Patients from Week 1.',
  '14-day WhatsApp sequence. Follows up automatically.',
  'You see every metric. Every rupee tracked clearly.',
  'Consultation tracking built in. Revenue matches reports.',
  'Verbatim receptionist script. Objection bank included.',
]

function Row({
  text,
  type,
  i,
}: {
  text: string
  type: 'bad' | 'good'
  i: number
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: type === 'bad' ? -20 : 20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-40px 0px' }}
      transition={{ delay: i * 0.06, duration: 0.5 }}
      className={`flex items-start gap-3 px-5 py-3.5 border-b border-white/[0.05] last:border-none text-[0.82rem] leading-[1.5] ${
        type === 'bad'
          ? 'bg-[rgba(232,50,30,0.04)] text-white/55'
          : 'bg-[rgba(0,169,143,0.05)] text-white/85'
      }`}
    >
      <span
        className={`flex-shrink-0 text-[0.85rem] mt-0.5 font-bold ${
          type === 'bad' ? 'text-danger' : 'text-teal2'
        }`}
      >
        {type === 'bad' ? '✕' : '✓'}
      </span>
      <span>{text}</span>
    </motion.div>
  )
}

export default function Comparison() {
  return (
    <section className="bg-dark py-24 px-5">
      <div className="max-w-[1080px] mx-auto">
        <Reveal>
          <Eyebrow color="teal2">// The Difference</Eyebrow>
          <h2
            className="font-display font-extrabold text-white leading-[1.05] tracking-[-0.04em]"
            style={{ fontSize: 'clamp(2rem, 5vw, 3.6rem)' }}
          >
            <ScrollLineReveal
              lines={[
                '₹20,000/mo Agency',
                <span key="2" className="text-teal2">vs ₹299 System.</span>,
              ]}
            />
          </h2>
          <p className="text-white/45 text-[0.9rem] mt-3">
            One drains your bank account. One puts patients in your chair.
          </p>
        </Reveal>

        <div className="grid sm:grid-cols-2 gap-4 mt-12">
          {/* BAD CARD */}
          <div className="rounded-2xl overflow-hidden">
            <div className="bg-[rgba(232,50,30,0.12)] text-danger font-display font-extrabold uppercase tracking-[0.05em] text-[0.85rem] px-5 py-4 border-[1.5px] border-[rgba(232,50,30,0.22)] rounded-t-2xl">
              ❌ ₹20,000/month Agency
            </div>
            <div className="flex flex-col">
              {bad.map((b, i) => (
                <Row key={i} text={b} type="bad" i={i} />
              ))}
            </div>
          </div>

          {/* GOOD CARD */}
          <div className="rounded-2xl overflow-hidden">
            <div className="bg-[rgba(0,169,143,0.1)] text-teal font-display font-extrabold uppercase tracking-[0.05em] text-[0.85rem] px-5 py-4 border-[1.5px] border-[rgba(0,169,143,0.22)] rounded-t-2xl">
              ✅ ₹299 Funnel Starter Kit
            </div>
            <div className="flex flex-col">
              {good.map((g, i) => (
                <Row key={i} text={g} type="good" i={i} />
              ))}
            </div>
          </div>
        </div>

        <Reveal className="mt-10 text-center" delay={0.15}>
          <Button variant="primary" size="lg" href="/derma-kit/checkout">
            Start at ₹299 — Not ₹20,000/mo
          </Button>
          <p className="text-[0.72rem] text-white/30 mt-2.5">
            ⚠ Introductory price. 23 spots remaining at ₹299.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
