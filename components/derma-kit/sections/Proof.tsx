'use client'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Reveal, RevealStagger, revealItem } from '@/components/derma-kit/ui/Reveal'
import { ScrollLineReveal } from '@/components/derma-kit/ui/WordReveal'
import Eyebrow from '@/components/derma-kit/ui/Eyebrow'
import Button from '@/components/derma-kit/ui/Button'
import { AnimatedCounter } from '@/components/derma-kit/ui/AnimatedCounter'

function MacBar({ title, platform }: { title: string; platform?: 'meta' | 'google' }) {
  return (
    <div className="bg-dark2 px-3 py-2 flex items-center gap-2 border-b border-white/[0.06]">
      <div className="flex gap-1.5">
        <div className="w-2 h-2 rounded-full bg-[#ff5f57]" />
        <div className="w-2 h-2 rounded-full bg-[#ffbd2e]" />
        <div className="w-2 h-2 rounded-full bg-[#28c840]" />
      </div>
      <span className="font-display text-[0.58rem] font-bold tracking-[0.12em] uppercase text-white/40 ml-1">
        {title}
      </span>
      {platform && (
        <span
          className={`ml-auto font-display text-[0.55rem] font-bold tracking-[0.08em] uppercase px-2 py-0.5 rounded ${
            platform === 'meta' ? 'bg-[#1877f2] text-white' : 'bg-[#34a853] text-white'
          }`}
        >
          {platform === 'meta' ? 'Meta Ads' : 'Google Ads'}
        </span>
      )}
    </div>
  )
}

function Metric({
  k,
  v,
  color = 'white',
}: {
  k: string
  v: string | React.ReactNode
  color?: 'white' | 'g' | 'b' | 'y'
}) {
  const colors = {
    white: 'text-white',
    g: 'text-[#4ade80]',
    b: 'text-[#60a5fa]',
    y: 'text-[#facc15]',
  }
  return (
    <div className="flex justify-between items-center py-1.5 border-b border-white/[0.05] last:border-none">
      <span className="text-[0.68rem] text-white/40 font-medium">{k}</span>
      <span className={`font-display text-[0.78rem] font-bold ${colors[color]}`}>{v}</span>
    </div>
  )
}

function Bar({ pct, delay = 0 }: { pct: number; delay?: number }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  return (
    <div ref={ref} className="h-[3px] bg-white/[0.07] rounded-full my-1.5 overflow-hidden">
      <motion.div
        className="h-full rounded-full bg-gradient-to-r from-teal to-teal2"
        initial={{ width: 0 }}
        animate={inView ? { width: `${pct}%` } : { width: 0 }}
        transition={{ duration: 1.3, delay, ease: [0.22, 1, 0.36, 1] }}
      />
    </div>
  )
}

const pipelineCols = [
  {
    label: 'New Lead',
    color: 'bg-[rgba(96,165,250,0.12)] text-[#60a5fa]',
    cards: [
      { n: 'Priya S.', t: 'Acne · Just Now' },
      { n: 'Rohit M.', t: 'Hair Loss · 4m ago' },
      { n: 'Ananya K.', t: 'Pigmentation · 11m' },
    ],
  },
  {
    label: 'Contacted',
    color: 'bg-[rgba(250,204,21,0.1)] text-[#facc15]',
    cards: [
      { n: 'Suresh P.', t: 'AI WA Sent ✓' },
      { n: 'Meena R.', t: 'Called · Interested' },
    ],
  },
  {
    label: 'Consult Booked',
    color: 'bg-[rgba(74,222,128,0.1)] text-[#4ade80]',
    cards: [
      { n: 'Kavya T.', t: 'Fri 11 AM ✓' },
      { n: 'Arjun V.', t: 'Sat 10 AM ✓' },
    ],
  },
  {
    label: 'Treatment Started',
    color: 'bg-[rgba(0,169,143,0.1)] text-teal2',
    cards: [
      { n: 'Divya M.', t: 'Laser · Session 2' },
      { n: 'Rahul S.', t: 'PRP · Session 3' },
    ],
  },
]

const waMessages = [
  { dir: 'in', text: 'Hi, I saw your ad about acne treatment. Can I know more?', time: '10:42 AM · Lead' },
  {
    dir: 'out',
    text: 'Hi Priya! 👋 Thanks for reaching out to [Clinic Name]. Our dermatologist can help you with a FREE consultation this week. Would Thursday or Friday work?',
    time: '10:42 AM',
    ai: true,
  },
  { dir: 'in', text: 'Friday works! What time?', time: '10:44 AM' },
  {
    dir: 'out',
    text: "Perfect! Blocking 11 AM Friday for you 📅 Our team will confirm shortly. Here's the address + directions: [Maps Link]",
    time: '10:44 AM',
    ai: true,
  },
  { dir: 'in', text: '✅ Consultation booked automatically — no manual effort', muted: true },
]

export default function Proof() {
  return (
    <section id="proof" className="bg-dark2 py-24 px-5">
      <div className="max-w-[1080px] mx-auto">
        <Reveal>
          <Eyebrow color="teal2">// Real Campaign Results</Eyebrow>
          <h2
            className="font-display font-extrabold text-white leading-[1.05] tracking-[-0.04em]"
            style={{ fontSize: 'clamp(2rem, 5vw, 3.6rem)' }}
          >
            <ScrollLineReveal
              lines={[
                'This Is What Happens',
                <span key="2" className="text-teal2">When The System Runs.</span>,
              ]}
            />
          </h2>
          <p className="text-white/45 text-[0.9rem] mt-3">
            Real numbers from real dermatology campaigns. This is what ₹249 unlocks access to.
          </p>
        </Reveal>

        {/* 3 Dashboard Cards */}
        <RevealStagger className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-12" stagger={0.1}>
          {/* Meta - Acne */}
          <motion.div variants={revealItem} className="rounded-2xl overflow-hidden border border-white/[0.09] bg-dark3 card-shine">
            <MacBar title="Campaign Results" platform="meta" />
            <div className="p-3.5">
              <Metric k="Campaign" v={<span className="text-[0.68rem]">Acne — Free Consult</span>} />
              <Metric k="Leads Generated" v={<AnimatedCounter end={2127} formatINR />} color="g" />
              <Bar pct={88} delay={0.3} />
              <Metric k="Cost Per Lead" v={<span>₹<AnimatedCounter end={112} /></span>} color="g" />
              <Metric k="Total Spend" v="₹2,38,224" />
              <Metric k="CTR" v="4.2%" color="y" />
              <Metric k="Reach" v="4,82,000" color="b" />
              <p className="font-display text-[0.6rem] tracking-[0.08em] uppercase text-teal2 mt-2.5 pt-2 border-t border-white/[0.05] font-semibold">
                📸 Skin Clinic · Multi-Location · 30 Days
              </p>
            </div>
          </motion.div>

          {/* Google - Pigmentation */}
          <motion.div variants={revealItem} className="rounded-2xl overflow-hidden border border-white/[0.09] bg-dark3 card-shine">
            <MacBar title="Campaign Results" platform="google" />
            <div className="p-3.5">
              <Metric k="Campaign" v={<span className="text-[0.68rem]">Pigmentation Search</span>} />
              <Metric k="Conversions" v={<AnimatedCounter end={751} formatINR />} color="g" />
              <Bar pct={70} delay={0.35} />
              <Metric k="Cost Per Lead" v={<span>₹<AnimatedCounter end={89} /></span>} color="g" />
              <Metric k="Impressions" v="8,40,000" color="b" />
              <Metric k="Avg. CPC" v="₹22" />
              <Metric k="Conv. Rate" v="8.1%" color="y" />
              <p className="font-display text-[0.6rem] tracking-[0.08em] uppercase text-teal2 mt-2.5 pt-2 border-t border-white/[0.05] font-semibold">
                📸 Derma Clinic · Delhi · 30 Days
              </p>
            </div>
          </motion.div>

          {/* Meta - Hair Loss */}
          <motion.div variants={revealItem} className="rounded-2xl overflow-hidden border border-white/[0.09] bg-dark3 card-shine sm:col-span-2 lg:col-span-1">
            <MacBar title="Campaign Results" platform="meta" />
            <div className="p-3.5">
              <Metric k="Campaign" v={<span className="text-[0.68rem]">Hair Loss — PRP</span>} />
              <Metric k="Leads" v={<AnimatedCounter end={1840} formatINR />} color="g" />
              <Bar pct={82} delay={0.4} />
              <Metric k="Cost Per Lead" v={<span>₹<AnimatedCounter end={138} /></span>} color="g" />
              <Metric k="Paid Consults" v={<AnimatedCounter end={412} />} color="y" />
              <Metric k="Treatments Started" v={<AnimatedCounter end={189} />} color="g" />
              <Metric k="Spend" v="₹2,53,920" />
              <p className="font-display text-[0.6rem] tracking-[0.08em] uppercase text-teal2 mt-2.5 pt-2 border-t border-white/[0.05] font-semibold">
                📸 Hair & Skin Clinic · Bangalore · 45 Days
              </p>
            </div>
          </motion.div>
        </RevealStagger>

        {/* CRM Pipeline */}
        <Reveal className="mt-4" delay={0.1}>
          <div className="rounded-2xl overflow-hidden border border-white/[0.09] bg-dark3">
            <div className="bg-dark2 px-4 py-2.5 flex items-center justify-between border-b border-white/[0.06]">
              <span className="font-display text-[0.62rem] font-bold tracking-[0.12em] uppercase text-white/40">
                ⚙️ CRM Pipeline — Live Lead Flow
              </span>
              <span className="font-display text-[0.58rem] font-bold text-[#4ade80] flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#4ade80] dot-pulse" />
                Active
              </span>
            </div>
            <div className="p-4">
              <div className="flex gap-2 overflow-x-auto scrollbar-none">
                {pipelineCols.map((col, i) => (
                  <div key={i} className="min-w-[145px] flex-1">
                    <div className={`font-display text-[0.58rem] font-bold tracking-[0.1em] uppercase px-2 py-1.5 rounded-md mb-2 ${col.color}`}>
                      {col.label}
                    </div>
                    {col.cards.map((c, j) => (
                      <motion.div
                        key={j}
                        initial={{ opacity: 0, y: 8 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 + i * 0.08 + j * 0.07 }}
                        className="bg-white/[0.05] border border-white/[0.07] rounded-md p-2 mb-1.5 last:mb-0"
                      >
                        <div className="text-[0.72rem] font-semibold text-white mb-0.5">{c.n}</div>
                        <div className="text-[0.6rem] text-white/35">{c.t}</div>
                      </motion.div>
                    ))}
                  </div>
                ))}
              </div>
              <p className="font-display text-[0.6rem] tracking-[0.08em] uppercase text-teal2 mt-3 pt-2.5 border-t border-white/[0.05] font-semibold">
                📸 CRM Pipeline — "See every lead. Miss nothing."
              </p>
            </div>
          </div>
        </Reveal>

        {/* WhatsApp AI */}
        <Reveal className="mt-4" delay={0.15}>
          <div className="rounded-2xl overflow-hidden border border-white/[0.09] bg-dark3">
            <div className="bg-dark2 px-4 py-2.5 flex items-center justify-between border-b border-white/[0.06]">
              <span className="font-display text-[0.62rem] font-bold tracking-[0.12em] uppercase text-white/40">
                💬 AI WhatsApp Auto Follow-Up
              </span>
              <span className="font-display text-[0.58rem] font-bold text-[#4ade80] flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#4ade80] dot-pulse" />
                Running
              </span>
            </div>
            <div className="p-4 flex flex-col gap-2">
              {waMessages.map((m, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.25 + i * 0.18, duration: 0.45 }}
                  className={`rounded-xl px-3 py-2 max-w-[82%] text-[0.74rem] leading-[1.55] ${
                    m.muted
                      ? 'opacity-60 text-[0.66rem] max-w-full text-center self-center bg-transparent border border-white/10 italic'
                      : m.dir === 'in'
                      ? 'bg-white/[0.07] text-white/85 self-start'
                      : 'bg-teal text-white self-end'
                  }`}
                >
                  {m.text}
                  {m.time && (
                    <p className="text-[0.55rem] opacity-50 mt-1">
                      {m.time}
                      {m.ai && (
                        <span className="ml-1.5 bg-[rgba(0,201,171,0.15)] text-teal2 px-1.5 py-0.5 rounded font-bold">
                          🤖 AI Reply
                        </span>
                      )}
                    </p>
                  )}
                </motion.div>
              ))}
              <p className="font-display text-[0.6rem] tracking-[0.08em] uppercase text-teal2 mt-2 pt-2.5 border-t border-white/[0.05] font-semibold">
                📸 AI WhatsApp — "Replies in 60 seconds. Day or night. Automatically."
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal className="text-center mt-12" delay={0.1}>
          <p className="text-white/50 text-[0.88rem] mb-5">
            This entire system costs ₹249. One time. Forever.
          </p>
          <Button variant="primary" size="lg" href="/derma-kit/checkout">
            I Want This System — ₹249
          </Button>
        </Reveal>
      </div>
    </section>
  )
}
