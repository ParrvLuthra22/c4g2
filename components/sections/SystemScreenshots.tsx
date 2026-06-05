'use client'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Reveal, RevealStagger, revealItem } from '@/components/ui/Reveal'
import Eyebrow from '@/components/ui/Eyebrow'
import Button from '@/components/ui/Button'
import { AnimatedCounter } from '@/components/ui/AnimatedCounter'

function MacBar({ title }: { title: string }) {
  return (
    <div className="bg-c3 px-3.5 py-2.5 flex items-center gap-2.5">
      <div className="flex gap-1.5">
        <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
        <div className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
        <div className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
      </div>
      <span className="font-clash text-[0.6rem] font-semibold tracking-[1.2px] uppercase text-white/30 ml-1.5">
        {title}
      </span>
    </div>
  )
}

function BarRow({ label, value, pct, color = 'teal', delay = 0 }: {
  label: string; value: string; pct: number; color?: string; delay?: number
}) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const colorMap: Record<string, string> = {
    teal: '#00b49a', green: '#4ade80', blue: '#60a5fa', yellow: '#facc15',
  }
  return (
    <div ref={ref} className="flex flex-col gap-1.5 py-2 border-b border-white/[0.05] last:border-none">
      <div className="flex justify-between items-center">
        <span className="font-sans text-[0.68rem] text-white/30">{label}</span>
        <span className="font-clash text-[0.78rem] font-bold" style={{ color: colorMap[color] }}>
          {value}
        </span>
      </div>
      <div className="h-[3px] bg-white/[0.07] rounded-full overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{ backgroundColor: colorMap[color] }}
          initial={{ width: 0 }}
          animate={inView ? { width: `${pct}%` } : { width: 0 }}
          transition={{ duration: 1.2, delay, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
    </div>
  )
}

const pipelineData = [
  { stage: 'New Lead', color: '#60a5fa', leads: ['Priya S. — Skin Consult · Just Now', 'Rohit M. — Hair Tx · 5m ago', 'Ananya K. — Derma · 12m ago'] },
  { stage: 'Contacted', color: '#facc15', leads: ['Suresh P. — AI Follow-up ✓', 'Meena R. — Ayurveda · Called'] },
  { stage: 'Booked', color: '#4ade80', leads: ['Dr. Sharma Ref. — Paid ₹500', 'Kavya T. — Confirmed'] },
]

const waMessages = [
  { dir: 'in', text: 'Hi, I saw your ad for the skin treatment. Can I know more?', time: '10:42 AM · Lead', ai: false },
  { dir: 'out', text: 'Hi Priya! 👋 Thanks for reaching out. Our dermatologist offers a FREE consultation this week. Would Thursday or Friday work?', time: '10:42 AM', ai: true },
  { dir: 'in', text: 'Friday works! What time?', time: '10:44 AM', ai: false },
  { dir: 'out', text: "Perfect! I've blocked 11 AM Friday for you. Here's the address: [Maps Link] 📍", time: '10:44 AM', ai: true },
  { dir: 'in', text: '✓ Consultation booked automatically', time: '', ai: false, muted: true },
]

export default function SystemScreenshots() {
  return (
    <section id="results" className="bg-c1 py-24 px-5">
      <div className="max-w-[1080px] mx-auto">
        <Reveal>
          <Eyebrow>// Inside The System</Eyebrow>
          <h2
            className="font-clash font-bold leading-[1.06] tracking-[-1px] text-white"
            style={{ fontSize: 'clamp(2rem, 5vw, 3.2rem)' }}
          >
            Most Clinics Never See<br />
            <span className="text-teal2">What's Behind Their Ads.</span>
          </h2>
          <p className="text-white/28 font-sans text-[0.9rem] mt-3">
            You will. Full visibility. Full control. Zero confusion.
          </p>
        </Reveal>

        {/* 3 Dashboard Cards */}
        <RevealStagger className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-12" stagger={0.1}>
          {/* Meta Ads */}
          <motion.div variants={revealItem} className="rounded-2xl overflow-hidden border border-white/[0.08] bg-c2 card-shine">
            <MacBar title="📘 Meta Ads Manager" />
            <div className="p-4">
              <div className="mb-1">
                <span className="font-sans text-[0.62rem] text-white/25">Campaign</span>
                <span className="font-clash text-[0.68rem] font-semibold text-white/60 float-right">Skin — Lead Gen</span>
              </div>
              <BarRow label="Results" value="2,127 Leads" pct={87} color="green" delay={0.3} />
              <BarRow label="Cost per Lead" value="₹112" pct={72} color="teal" delay={0.4} />
              <BarRow label="CTR" value="4.2%" pct={60} color="yellow" delay={0.5} />
              <BarRow label="Reach" value="4,82,000" pct={80} color="blue" delay={0.6} />
              <p className="font-sans text-[0.67rem] text-white/22 mt-3 pt-3 border-t border-white/[0.05]">
                📸 Track leads daily, see every rupee.
              </p>
            </div>
          </motion.div>

          {/* Google Ads */}
          <motion.div variants={revealItem} className="rounded-2xl overflow-hidden border border-white/[0.08] bg-c2 card-shine">
            <MacBar title="🔍 Google Ads" />
            <div className="p-4">
              <div className="mb-1">
                <span className="font-sans text-[0.62rem] text-white/25">Campaign</span>
                <span className="font-clash text-[0.68rem] font-semibold text-white/60 float-right">Chiro — Search</span>
              </div>
              <BarRow label="Conversions" value="1,675" pct={91} color="green" delay={0.3} />
              <BarRow label="Cost/Conv." value="₹44" pct={82} color="teal" delay={0.4} />
              <BarRow label="Conv. Rate" value="6.8%" pct={68} color="yellow" delay={0.5} />
              <BarRow label="Impressions" value="12.4L" pct={88} color="blue" delay={0.6} />
              <p className="font-sans text-[0.67rem] text-white/22 mt-3 pt-3 border-t border-white/[0.05]">
                📸 Know exactly where every rupee goes.
              </p>
            </div>
          </motion.div>

          {/* Reporting Dashboard */}
          <motion.div variants={revealItem} className="rounded-2xl overflow-hidden border border-white/[0.08] bg-c2 card-shine sm:col-span-2 lg:col-span-1">
            <MacBar title="📊 Reporting Dashboard" />
            <div className="p-4">
              <BarRow label="Total Leads (30D)" value="2,878" pct={94} color="green" delay={0.3} />
              <BarRow label="Paid Consults" value="275" pct={60} color="yellow" delay={0.4} />
              <BarRow label="Treatment Enroll" value="96" pct={42} color="teal" delay={0.5} />
              <BarRow label="Avg. CPL" value="₹137" pct={74} color="blue" delay={0.6} />
              <p className="font-sans text-[0.67rem] text-white/22 mt-3 pt-3 border-t border-white/[0.05]">
                📸 One dashboard. Total visibility.
              </p>
            </div>
          </motion.div>
        </RevealStagger>

        {/* CRM + WhatsApp */}
        <div className="grid md:grid-cols-2 gap-4 mt-4">
          {/* CRM Pipeline */}
          <Reveal delay={0.1}>
            <div className="rounded-2xl overflow-hidden border border-white/[0.08] bg-c2 h-full">
              <div className="bg-c3 px-4 py-2.5 flex items-center justify-between">
                <span className="font-clash text-[0.62rem] font-bold tracking-[1.5px] uppercase text-white/30">⚙️ CRM Pipeline — Lead Flow</span>
                <span className="font-sans text-[0.6rem] text-teal2 font-semibold">● Live</span>
              </div>
              <div className="p-4">
                <div className="flex gap-2.5">
                  {pipelineData.map((col, i) => (
                    <div key={i} className="flex-1 bg-white/[0.025] rounded-xl p-2.5">
                      <p className="font-clash text-[0.58rem] font-bold tracking-[1px] uppercase mb-2.5" style={{ color: col.color }}>
                        {col.stage}
                      </p>
                      {col.leads.map((lead, j) => (
                        <motion.div
                          key={j}
                          className="bg-white/[0.06] rounded-lg p-2 mb-1.5 last:mb-0 pipe-card-anim"
                          initial={{ opacity: 0, y: 8 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.3 + i * 0.1 + j * 0.08 }}
                        >
                          <p className="font-sans text-[0.65rem] font-semibold text-white leading-snug">
                            {lead.split(' — ')[0]}
                          </p>
                          <p className="font-sans text-[0.58rem] text-white/28 mt-0.5">
                            {lead.split(' — ')[1]}
                          </p>
                        </motion.div>
                      ))}
                    </div>
                  ))}
                </div>
                <p className="font-sans text-[0.65rem] text-white/22 mt-3.5 pt-3 border-t border-white/[0.05]">
                  📸 See every lead, at every stage, in real time.
                </p>
              </div>
            </div>
          </Reveal>

          {/* WhatsApp AI */}
          <Reveal delay={0.2}>
            <div className="rounded-2xl overflow-hidden border border-white/[0.08] bg-c2 h-full">
              <div className="bg-c3 px-4 py-2.5 flex items-center justify-between">
                <span className="font-clash text-[0.62rem] font-bold tracking-[1.5px] uppercase text-white/30">💬 AI WhatsApp Follow-Up</span>
                <span className="font-sans text-[0.6rem] text-green-400 font-semibold">● Active</span>
              </div>
              <div className="p-4 flex flex-col gap-2">
                {waMessages.map((msg, i) => (
                  <motion.div
                    key={i}
                    className={`rounded-xl px-3.5 py-2.5 max-w-[82%] font-sans text-[0.73rem] leading-[1.55] ${
                      msg.dir === 'in'
                        ? 'bg-white/[0.07] text-white/75 self-start'
                        : 'bg-teal text-white self-end'
                    } ${msg.muted ? 'opacity-50 text-[0.65rem] max-w-full text-center self-center bg-transparent border border-white/10' : ''}`}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + i * 0.15 }}
                  >
                    {msg.text}
                    {msg.time && (
                      <p className="text-[0.58rem] opacity-50 mt-1">
                        {msg.time}
                        {msg.ai && (
                          <span className="ml-1.5 bg-white/15 text-white/80 px-1.5 py-0.5 rounded font-bold">
                            🤖 AI Reply
                          </span>
                        )}
                      </p>
                    )}
                  </motion.div>
                ))}
                <p className="font-sans text-[0.65rem] text-white/22 mt-1.5 pt-3 border-t border-white/[0.05]">
                  📸 Instant follow-ups. Automatically. 24/7.
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Bottom CTA */}
        <Reveal className="text-center mt-12">
          <p className="font-sans text-white/28 text-[0.88rem] mb-5">
            No confusion. No dependency. No guessing.
          </p>
          <Button variant="primary" size="lg" href="#book">
            I Want This For My Clinic
          </Button>
          <p className="font-sans text-[0.68rem] text-white/22 mt-3">
            ⚠ Only 3 builds per month · 1 spot remaining
          </p>
        </Reveal>
      </div>
    </section>
  )
}
