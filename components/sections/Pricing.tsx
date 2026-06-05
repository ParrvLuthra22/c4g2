'use client'
import { motion } from 'framer-motion'
import { Reveal } from '@/components/ui/Reveal'
import Eyebrow from '@/components/ui/Eyebrow'
import Button from '@/components/ui/Button'
import ScarcityBar from '@/components/ui/ScarcityBar'

const rows = [
  { label: 'To Start', value: '₹50,000 + GST', highlight: true },
  { label: 'Rest Paid After', value: 'Results + Full Delivery', highlight: false },
  { label: 'No Results?', value: 'Full ₹50K Refunded', highlight: true },
  { label: 'Min. Ad Spend', value: '₹1 Lakh / month', highlight: false },
  { label: 'Post-Handoff Support', value: '30 Days Free', highlight: false },
  { label: 'Monthly Slots', value: '3 Only', highlight: false },
]

export default function Pricing() {
  return (
    <section id="pricing" className="bg-white dark:bg-[#111110] py-28 px-5">
      <div className="max-w-[1080px] mx-auto">
        <Reveal className="text-center">
          <Eyebrow light className="justify-center">// Investment</Eyebrow>
          <h2
            className="font-clash font-bold leading-[1.06] tracking-[-1px] text-c1 dark:text-white"
            style={{ fontSize: 'clamp(2rem, 5vw, 3.2rem)' }}
          >
            Simple. <span className="text-teal">Transparent.</span>
          </h2>
          <p className="font-sans text-t2 dark:text-white/55 text-[0.9rem] mt-3">
            No hidden costs. No lock-ins. No surprises.
          </p>
        </Reveal>

        <Reveal className="mt-12 max-w-[600px] mx-auto" delay={0.1}>
          <div className="rounded-3xl border-2 border-black/[0.08] overflow-hidden shadow-xl">
            {/* Card Top */}
            <div className="bg-c1 px-8 py-8 text-center">
              <p className="font-clash font-semibold text-white/40 text-[0.72rem] tracking-[2px] uppercase mb-4">
                The System™ — 90 Day Full Build
              </p>
              <div className="font-clash font-bold text-white leading-none tracking-[-3px]"
                style={{ fontSize: 'clamp(3.5rem, 10vw, 5rem)' }}
              >
                ₹3,00,000
              </div>
              <p className="font-sans text-white/28 text-[0.75rem] mt-3">+ 18% GST applicable on total</p>
              <div className="inline-flex items-center gap-2 mt-4 bg-teal/15 border border-teal/25 rounded-full px-4 py-1.5">
                <svg width="12" height="10" viewBox="0 0 12 10" fill="none">
                  <path d="M1 5L4.5 8.5L11 1" stroke="#00d4b6" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <span className="font-clash font-semibold text-teal2 text-[0.76rem]">Start with just ₹50,000</span>
              </div>
            </div>

            {/* Card Body */}
            <div className="bg-white px-8 py-7">
              {/* Scarcity */}
              <div className="bg-[rgba(255,61,46,0.07)] border border-[rgba(255,61,46,0.22)] rounded-xl p-4 text-center mb-6">
                <p className="font-clash font-semibold text-[#ff6655] text-[0.78rem] mb-2.5">
                  🔴 2 of 3 spots filled this month
                </p>
                <div className="flex gap-2 justify-center">
                  {[0,1,2].map(i => (
                    <div key={i} className={`h-[7px] w-9 rounded-full ${i < 2 ? 'bg-danger' : 'bg-[rgba(255,61,46,0.18)] border border-[rgba(255,61,46,0.3)]'}`} />
                  ))}
                </div>
              </div>

              {/* Rows */}
              <div className="flex flex-col">
                {rows.map((row, i) => (
                  <div key={i} className="flex justify-between items-center py-3.5 border-b border-black/[0.06] last:border-none">
                    <span className="font-sans text-t2 dark:text-white/55 text-[0.82rem]">{row.label}</span>
                    <span className={`font-clash font-semibold text-[0.82rem] ${row.highlight ? 'text-teal' : 'text-c1'}`}>
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>

              {/* Optional */}
              <div className="mt-5 bg-off rounded-xl p-4">
                <span className="font-clash font-bold text-teal text-[1.1rem]">₹30,000/month + GST</span>
                <p className="font-sans text-t2 dark:text-white/55 text-[0.77rem] mt-1.5 leading-[1.6]">
                  Optional management after Month 3. No contract. No pressure. Totally your call.
                </p>
              </div>

              {/* CTA */}
              <div className="mt-6">
                <Button variant="primary" size="lg" href="#book" fullWidth>
                  Claim Your Spot
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
