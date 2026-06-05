'use client'
import { motion } from 'framer-motion'
import { Reveal, RevealStagger, revealItem } from '@/components/derma-kit/ui/Reveal'
import { ScrollLineReveal } from '@/components/derma-kit/ui/WordReveal'
import Eyebrow from '@/components/derma-kit/ui/Eyebrow'
import Button from '@/components/derma-kit/ui/Button'

const items = [
  { icon: '🗺', text: 'Derma Funnel Map + 5 Treatment Variants (Acne, Pigmentation, Anti-Aging, Hair Loss, Laser)' },
  { icon: '📖', text: 'Complete Derma Funnel Guide — 23 Pages of step-by-step execution' },
  { icon: '📝', text: '3 Skin-Specific Meta Ad Scripts + ₹500/Day Budget Breakdown' },
  { icon: '💬', text: '7 WhatsApp Follow-Up Templates across 14 Days — copy, paste, send' },
  { icon: '📞', text: 'Receptionist Phone Script + 10 Derma Objection Responses' },
  { icon: '📊', text: 'Lead Scoring Sheet + Weekly Lead Tracking Sheet' },
  { icon: '📈', text: 'Derma Ad Benchmarks + 18-Point Monthly Funnel Audit Checklist' },
  { icon: '⚙️', text: 'Facebook Lead Form + WhatsApp Business + GoHighLevel Setup Guides' },
  { icon: '🎁', text: 'BONUS: Free Skin Consultation Offer Formula + 30-Day Action Plan' },
]

export default function WhatsInside() {
  return (
    <section className="bg-white dark:bg-[#111110] py-28 px-5">
      <div className="max-w-[1080px] mx-auto">
        <Reveal>
          <Eyebrow color="teal">// What's Inside</Eyebrow>
          <h2
            className="font-display font-extrabold text-ink dark:text-white leading-[1.05] tracking-[-0.04em]"
            style={{ fontSize: 'clamp(2rem, 5vw, 3.6rem)' }}
          >
            <ScrollLineReveal
              lines={[
                'Everything to Fill',
                <span key="2" className="text-teal">Your Skin Clinic.</span>,
              ]}
            />
          </h2>
          <p className="text-ink3 dark:text-white/55 text-[0.95rem] leading-[1.78] mt-4 max-w-[540px]">
            No courses. No theory. No fluff. Every deliverable is a copy-paste asset you deploy directly.
            9 modules. 18 deliverables. One outcome.
          </p>
        </Reveal>

        <RevealStagger className="grid sm:grid-cols-2 gap-2.5 mt-10" stagger={0.06}>
          {items.map((item, i) => (
            <motion.div
              key={i}
              variants={revealItem}
              whileHover={{ x: 4 }}
              className="group flex items-start gap-3 bg-off dark:bg-[#1e1e1c] border-[1.5px] border-transparent hover:border-teal hover:bg-white dark:hover:bg-[#252523] rounded-xl px-4 py-3.5 transition-all duration-200"
            >
              <span className="text-[1rem] flex-shrink-0 mt-0.5">{item.icon}</span>
              <p className="text-[0.82rem] font-semibold text-ink leading-[1.4]">{item.text}</p>
            </motion.div>
          ))}
        </RevealStagger>

        {/* Value summary */}
        <Reveal className="mt-10" delay={0.1}>
          <div className="bg-dark rounded-2xl p-7 text-center">
            <p className="text-[1rem] text-white/60 leading-[1.7] mb-3">
              Total value of everything inside:{' '}
              <span className="line-through text-white/35">₹4,792</span>
            </p>
            <p className="font-display font-extrabold text-[1.85rem] text-teal2 tracking-[-0.03em] mb-1.5">
              Your Price Today: ₹249
            </p>
            <p className="text-[0.78rem] text-white/35">
              One-time payment · Lifetime access · Instant digital download
            </p>
          </div>
        </Reveal>

        <Reveal className="mt-7 text-center" delay={0.15}>
          <Button variant="primary" size="lg" href="/derma-kit/checkout">
            Get All 9 Modules — ₹249
          </Button>
        </Reveal>
      </div>
    </section>
  )
}
