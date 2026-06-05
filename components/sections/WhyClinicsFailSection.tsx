'use client'
import { motion } from 'framer-motion'
import { Reveal } from '@/components/ui/Reveal'
import Eyebrow from '@/components/ui/Eyebrow'
import Button from '@/components/ui/Button'
import { ScrollWordReveal } from '@/components/ui/WordReveal'

const steps = [
  { icon: '📩', title: 'Lead Comes In', desc: 'Someone sees the ad, fills the form. They\'re interested right now.' },
  { icon: '⏱', title: 'Nobody Follows Up Fast Enough', desc: 'Front desk is busy. Lead sits in inbox for 2–4 hours.' },
  { icon: '📵', title: 'Front Desk Calls. No Answer.', desc: 'Lead has moved on. No script. No follow-up sequence. Just silence.' },
  { icon: '💸', title: 'Ad Budget Gets Wasted', desc: '₹500 spent on that lead. Zero return. Happens 100x a month.' },
  { icon: '😤', title: 'Founder Gets Frustrated', desc: '"Leads toh aa rahe hain." That\'s what your agency says. While you lose money.' },
]

export default function WhyClinicsFailSection() {
  return (
    <section className="bg-off dark:bg-[#0f0f0e] py-28 px-5">
      <div className="max-w-[1080px] mx-auto">
        <Reveal>
          <Eyebrow light>// Why Most Clinics Fail With Ads</Eyebrow>
          <h2
            className="font-clash font-bold leading-[1.06] tracking-[-1px] text-c1 dark:text-white"
            style={{ fontSize: 'clamp(2rem, 5vw, 3.2rem)' }}
          >
            <ScrollWordReveal text="Leads Are Not" stagger={0.06} />
            <br />
            <ScrollWordReveal text="The Problem." stagger={0.06} delay={0.2} className="text-teal" />
          </h2>
          <p className="font-sans text-t2 dark:text-white/55 text-[0.92rem] leading-[1.78] mt-4 max-w-[500px]">
            The system behind the leads is. Here's what actually happens in most clinics every single day.
          </p>
        </Reveal>

        <div className="mt-14 max-w-[560px]">
          <p className="font-clash text-[0.6rem] font-bold tracking-[2.5px] uppercase text-t3 mb-7">
            // What Usually Happens Without A System
          </p>

          {/* Steps */}
          <div className="relative flex flex-col">
            {steps.map((step, i) => (
              <motion.div
                key={i}
                className="flex gap-4 items-start relative pb-0"
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ delay: i * 0.12, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              >
                {/* Line */}
                {i < steps.length - 1 && (
                  <div className="absolute left-5 top-10 w-0.5 h-[calc(100%+0px)] bg-gradient-to-b from-danger/40 to-danger/05" />
                )}

                {/* Circle */}
                <div className="w-10 h-10 rounded-full border-2 border-danger bg-[rgba(255,61,46,0.1)] flex items-center justify-center flex-shrink-0 relative z-10 text-[0.95rem]">
                  {step.icon}
                </div>

                {/* Content */}
                <div className="pb-8">
                  <h4 className="font-clash font-semibold text-[0.9rem] text-c1 dark:text-white mb-1">{step.title}</h4>
                  <p className="font-sans text-[0.78rem] text-t2 dark:text-white/50 leading-[1.55]">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Result Box */}
          <motion.div
            className="bg-[rgba(255,61,46,0.08)] border border-[rgba(255,61,46,0.25)] rounded-xl p-5 mt-2"
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6, duration: 0.5 }}
          >
            <p className="font-clash font-semibold text-[0.9rem] text-[#ff6655] leading-[1.65]">
              "Leads toh aa rahe hain."
              <br />
              <span className="text-[#ff9988] font-normal text-[0.82rem]">
                That's what your agency says. While your leads go cold.
              </span>
            </p>
            <p className="font-sans text-[0.75rem] text-t3 mt-3">
              That's not growth. That's chaos.
            </p>
          </motion.div>
        </div>

        {/* CTA */}
        <Reveal className="mt-10" delay={0.1}>
          <Button variant="dark" size="md" href="#book">
            Stop The Chaos — Book Free Call
          </Button>
          <p className="font-sans text-[0.68rem] text-t3 mt-2.5">⚠ 1 spot left this month</p>
        </Reveal>
      </div>
    </section>
  )
}
