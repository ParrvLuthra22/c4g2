'use client'
import { motion } from 'framer-motion'
import { Reveal } from '@/components/derma-kit/ui/Reveal'
import Eyebrow from '@/components/derma-kit/ui/Eyebrow'
import Button from '@/components/derma-kit/ui/Button'
import ScarcitySlots from '@/components/derma-kit/ui/ScarcitySlots'

const rows = [
  { k: 'Price', v: '₹249 (was ₹1,999)', highlight: true },
  { k: 'Modules Included', v: 'All 9 + Bonus' },
  { k: 'Access', v: 'Lifetime — All Devices' },
  { k: 'Guarantee', v: '100% Money-Back', highlight: true },
  { k: 'Delivery', v: 'Instant after payment' },
  { k: 'Support', v: 'WhatsApp included' },
]

export default function Pricing() {
  return (
    <section id="buy" className="bg-dark py-24 px-5">
      <div className="max-w-[1080px] mx-auto">
        <Reveal className="text-center">
          <Eyebrow color="teal2" className="text-center">
            // Get Instant Access
          </Eyebrow>
          <h2
            className="font-display font-extrabold text-white leading-[1.05] tracking-[-0.04em] mb-2"
            style={{ fontSize: 'clamp(2rem, 5vw, 3.6rem)' }}
          >
            One Investment.
            <br />
            <span className="text-teal2">Unlimited Skin Patients.</span>
          </h2>
          <p className="text-white/40 text-[0.9rem]">
            Stop paying agencies. Start owning your growth.
          </p>
        </Reveal>

        <Reveal className="mt-12 max-w-[500px] mx-auto" delay={0.1}>
          <motion.div
            whileHover={{ y: -4 }}
            transition={{ duration: 0.3 }}
            className="bg-dark rounded-3xl overflow-hidden shadow-[0_32px_80px_rgba(0,0,0,0.25)] border border-white/[0.08]"
          >
            {/* Top: Price */}
            <div className="bg-gradient-to-br from-dark2 to-dark3 px-7 py-8 border-b border-white/[0.08]">
              <p className="font-display text-[0.58rem] font-bold tracking-[0.2em] uppercase text-teal2 mb-3.5">
                Dermatologist Funnel Starter Kit
              </p>
              <div className="flex items-baseline gap-3 mb-1.5">
                <span className="font-display font-extrabold text-white text-[3.4rem] leading-none tracking-[-0.04em]">
                  ₹249
                </span>
                <span className="text-white/35 line-through">₹1,999</span>
                <span className="font-display text-[0.68rem] font-bold bg-teal text-white px-2.5 py-0.5 rounded">
                  75% OFF
                </span>
              </div>
              <p className="text-[0.75rem] text-white/40 mb-3.5">
                One-time payment · Lifetime access · Instant digital download
              </p>
              <div className="flex gap-3 flex-wrap">
                <span className="text-[0.7rem] text-white/40 flex items-center gap-1.5">
                  🔒 PhonePe Secure
                </span>
                <span className="text-[0.7rem] text-white/40 flex items-center gap-1.5">
                  ⚡ Instant Download
                </span>
                <span className="text-[0.7rem] text-white/40 flex items-center gap-1.5">
                  🛡️ 30-Day Guarantee
                </span>
              </div>
            </div>

            {/* Body */}
            <div className="p-7">
              {/* Scarcity */}
              <div className="bg-[rgba(232,50,30,0.1)] border-[1.5px] border-[rgba(232,50,30,0.3)] rounded-xl p-3.5 text-center mb-5">
                <p className="font-display font-bold text-danger2 text-[0.78rem] mb-2.5">
                  🔴 Only 23 spots remaining at ₹249 introductory price
                </p>
                <div className="flex justify-center">
                  <ScarcitySlots gone={2} total={5} />
                </div>
              </div>

              <div className="flex flex-col mb-5">
                {rows.map((row, i) => (
                  <div
                    key={i}
                    className="flex justify-between items-center py-2.5 border-b border-white/[0.07] last:border-none text-[0.84rem]"
                  >
                    <span className="text-white/50">{row.k}</span>
                    <span
                      className={`font-display font-bold ${
                        row.highlight ? 'text-teal2' : 'text-white'
                      }`}
                    >
                      {row.v}
                    </span>
                  </div>
                ))}
              </div>

              <Button variant="primary" size="lg" fullWidth href="/derma-kit/checkout" breathing>
                Get Instant Access — Only ₹249
              </Button>

              <p className="text-[0.7rem] text-white/30 text-center mt-4 leading-[1.6]">
                🔒 PhonePe Secure · ⚡ Instant Download · 🛡️ 100% Money-Back if No Results · 🇮🇳 Made for Indian Dermatologists
              </p>
            </div>
          </motion.div>
        </Reveal>
      </div>
    </section>
  )
}
