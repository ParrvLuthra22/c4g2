'use client'
import { motion } from 'framer-motion'
import { Reveal, RevealStagger, revealItem } from '@/components/ui/Reveal'
import Eyebrow from '@/components/ui/Eyebrow'
import Button from '@/components/ui/Button'
import { ScrollWordReveal } from '@/components/ui/WordReveal'

const features = [
  {
    icon: '⚡',
    title: 'Follows Up In Under 2 Minutes',
    desc: 'The moment a lead comes in, AI fires off a personalised WhatsApp message. Not 4 hours later. Right now.',
  },
  {
    icon: '🔁',
    title: 'Automated Follow-Up Sequences',
    desc: 'Multi-day sequences that nurture cold leads, reactivate old ones, and book consultations on autopilot.',
  },
  {
    icon: '📅',
    title: 'Appointment Booking Without Staff',
    desc: 'AI collects preference, checks slots, confirms the booking, and sends reminders. Your team just shows up.',
  },
  {
    icon: '💬',
    title: 'Answers Common Questions 24/7',
    desc: 'Treatment queries, pricing, location, timings — handled instantly, even at 2 AM.',
  },
  {
    icon: '🔔',
    title: 'Alerts Your Team When Needed',
    desc: 'Hot leads and high-intent patients get flagged for human follow-up. The right attention, at the right time.',
  },
]

export default function AISection() {
  return (
    <section className="bg-c2 py-24 px-5">
      <div className="max-w-[1080px] mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Left — Copy */}
          <Reveal>
            <Eyebrow>// AI-Powered Follow-Up</Eyebrow>
            <h2
              className="font-clash font-bold leading-[1.06] tracking-[-1px] text-white"
              style={{ fontSize: 'clamp(2rem, 4.5vw, 3rem)' }}
            >
              <ScrollWordReveal text="Your Leads Get Followed" stagger={0.05} />
              <br />
              <ScrollWordReveal text="Up In Minutes." stagger={0.05} delay={0.25} />
              <br />
              <span className="text-teal2">
                <ScrollWordReveal text="Not Hours." stagger={0.05} delay={0.45} />
              </span>
            </h2>
            <p className="font-sans text-white/50 text-[0.92rem] mt-5 leading-[1.8] max-w-[420px]">
              Most clinics lose 60–70% of their leads to slow follow-up. We fix that completely with AI that responds instantly, books automatically, and never forgets.
            </p>
            <div className="mt-8">
              <Button variant="outline" size="md" href="#book">
                Book A Call To See This
              </Button>
            </div>
          </Reveal>

          {/* Right — Features */}
          <RevealStagger className="flex flex-col gap-3" stagger={0.08}>
            {features.map((f, i) => (
              <motion.div
                key={i}
                variants={revealItem}
                className="group flex gap-4 items-start bg-white/[0.035] border border-white/[0.07] hover:border-teal/30 rounded-xl p-4 transition-all duration-200"
              >
                <span className="text-[1.15rem] mt-0.5 flex-shrink-0">{f.icon}</span>
                <div>
                  <h4 className="font-clash font-semibold text-white text-[0.88rem] mb-1.5">{f.title}</h4>
                  <p className="font-sans text-white/36 text-[0.76rem] leading-[1.58]">{f.desc}</p>
                </div>
              </motion.div>
            ))}
          </RevealStagger>
        </div>
      </div>
    </section>
  )
}
