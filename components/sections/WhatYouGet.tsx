'use client'
import { motion } from 'framer-motion'
import { Reveal, RevealStagger, revealItem } from '@/components/ui/Reveal'
import Eyebrow from '@/components/ui/Eyebrow'
import Button from '@/components/ui/Button'
import ScarcityBar from '@/components/ui/ScarcityBar'
import { ScrollWordReveal } from '@/components/ui/WordReveal'

const deliverables = [
  { icon: '📘', label: 'Meta Ads Setup & Management' },
  { icon: '🔍', label: 'Google Search Ads' },
  { icon: '💬', label: 'AI WhatsApp Follow-Up' },
  { icon: '⚙️', label: 'CRM Setup & Pipeline' },
  { icon: '📊', label: 'Consultation Tracking' },
  { icon: '📋', label: 'Front Desk Scripts' },
  { icon: '🔁', label: 'Lead Recovery System' },
  { icon: '📈', label: 'Reporting Dashboard' },
  { icon: '🎓', label: 'Full Team Training' },
  { icon: '📖', label: 'Full Documentation' },
]

export default function WhatYouGet() {
  return (
    <section className="bg-white dark:bg-[#111110] py-28 px-5">
      <div className="max-w-[1080px] mx-auto">
        <Reveal>
          <Eyebrow light>// What You Get</Eyebrow>
          <h2 className="font-clash font-bold leading-[1.06] tracking-[-1px] text-c1 dark:text-white"
            style={{ fontSize: 'clamp(2.2rem, 5vw, 3.4rem)' }}
          >
            <ScrollWordReveal text="Everything Your Clinic Needs." stagger={0.05} />
            <br />
            <ScrollWordReveal
              text="Nothing You Don't."
              stagger={0.05}
              delay={0.3}
              className="text-teal"
            />
          </h2>
          <p className="text-t2 dark:text-white/55 font-sans text-[0.92rem] mt-4 max-w-[500px] leading-[1.78]">
            One complete package. Every piece of the patient acquisition machine, built and documented for your clinic.
          </p>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-16 mt-14 items-start">
          {/* Deliverables Grid */}
          <div>
            <RevealStagger className="grid grid-cols-2 gap-2.5" stagger={0.06}>
              {deliverables.map((item, i) => (
                <motion.div
                  key={i}
                  variants={revealItem}
                  className="group flex items-start gap-2.5 bg-off dark:bg-[#1e1e1c] border-[1.5px] border-transparent hover:border-teal dark:hover:border-teal rounded-xl px-3.5 py-3.5 transition-all duration-200 cursor-default"
                >
                  <span className="text-[0.95rem] mt-0.5 flex-shrink-0">{item.icon}</span>
                  <p className="font-sans text-[0.78rem] font-600 text-c1 dark:text-white/80 leading-[1.38]">
                    {item.label}
                  </p>
                </motion.div>
              ))}
            </RevealStagger>
          </div>

          {/* Right Side */}
          <Reveal delay={0.15} direction="right">
            <div className="bg-c1 rounded-2xl p-8 text-center">
              <p className="font-clash font-semibold leading-[1.65] text-white/60"
                style={{ fontSize: 'clamp(1rem, 2vw, 1.15rem)' }}
              >
                Everything listed above.<br />
                <span className="text-white">Built once.</span><br />
                Explained to your team.<br />
                Documented properly.<br />
                <span className="text-white">Handed over fully.</span>
              </p>
              <p className="font-clash font-bold text-teal2 mt-6 text-[1.25rem] tracking-[-0.3px]">
                Built Once. Yours Forever.
              </p>
            </div>

            <div className="mt-6 flex flex-col items-center gap-2">
              <Button variant="primary" size="md" href="#book">
                Claim Your Spot
              </Button>
              <p className="font-sans text-[0.7rem] text-t3 dark:text-white/35">Only 3 builds per month · 1 spot left</p>
            </div>
          </Reveal>
        </div>

        {/* Scarcity */}
        <Reveal className="mt-10 flex justify-center">
          <ScarcityBar
            filled={2}
            total={3}
            label="⚠ Only 3 System builds per month — 2 spots gone"
          />
        </Reveal>
      </div>
    </section>
  )
}
