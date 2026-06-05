'use client'
import { motion } from 'framer-motion'
import { Reveal } from '@/components/derma-kit/ui/Reveal'
import { ScrollLineReveal } from '@/components/derma-kit/ui/WordReveal'
import Eyebrow from '@/components/derma-kit/ui/Eyebrow'
import Button from '@/components/derma-kit/ui/Button'
import { AnimatedCounter } from '@/components/derma-kit/ui/AnimatedCounter'

const points = [
  'Apply everything step by step from the 30-day plan',
  "If patients don't start coming in — ask for your refund",
  'Full ₹249 back. No questions. No conditions.',
  "We've never had to refund anyone yet. But the option is always yours.",
]

export default function Guarantee() {
  return (
    <section className="bg-white dark:bg-[#111110] py-28 px-5">
      <div className="max-w-[700px] mx-auto">
        <Reveal className="text-center">
          <Eyebrow color="teal" className="text-center">// Risk-Free</Eyebrow>
          <h2
            className="font-display font-extrabold text-ink leading-[1.05] tracking-[-0.04em]"
            style={{ fontSize: 'clamp(2rem, 5vw, 3.6rem)' }}
          >
            <ScrollLineReveal
              lines={[
                "If It Doesn't Work —",
                <span key="2" className="text-teal">You Don't Pay.</span>,
              ]}
            />
          </h2>
        </Reveal>

        {/* Guarantee Box */}
        <Reveal className="mt-10" delay={0.1}>
          <div className="bg-[rgba(0,169,143,0.07)] border-[1.5px] border-[rgba(0,169,143,0.25)] rounded-3xl p-10 text-center relative overflow-hidden">
            {/* Watermark "100%" */}
            <span
              className="absolute -right-5 -top-5 font-display font-extrabold text-[8rem] text-[rgba(0,169,143,0.06)] leading-none pointer-events-none select-none"
              aria-hidden
            >
              100%
            </span>

            <div className="relative">
              <motion.div
                initial={{ scale: 0.5, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ type: 'spring', stiffness: 200, damping: 18, delay: 0.2 }}
                className="font-display font-extrabold text-teal2 leading-none tracking-[-0.04em]"
                style={{ fontSize: 'clamp(3rem, 9vw, 4rem)' }}
              >
                <AnimatedCounter end={100} />%
              </motion.div>
              <p className="font-display text-[0.78rem] text-muted mt-2 mb-5 font-semibold tracking-[0.08em] uppercase">
                Money-Back Guarantee
              </p>
              <div className="text-[0.95rem] text-ink leading-[1.8] max-w-[500px] mx-auto">
                Use the kit. Set up the system. Follow the 30-day action plan step by step.
                <br /><br />
                <strong className="text-teal font-bold">
                  If you don't see a measurable improvement in patient enquiries — WhatsApp us and we refund your ₹299 completely.
                </strong>
                <br /><br />
                No questions. No conditions. No awkward emails. Simple as that.
                <br /><br />
                We're putting our money where our mouth is because we know this works.
              </div>
            </div>
          </div>
        </Reveal>

        {/* Points */}
        <div className="flex flex-col gap-3 mt-7 max-w-[480px] mx-auto">
          {points.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className="flex items-start gap-3 text-[0.84rem] text-ink3 leading-[1.55]"
            >
              <span className="text-teal font-bold flex-shrink-0 mt-0.5">✓</span>
              <span>{p}</span>
            </motion.div>
          ))}
        </div>

        <Reveal className="text-center mt-8" delay={0.15}>
          <Button variant="primary" size="lg" href="/derma-kit/checkout">
            Start Risk-Free — ₹249
          </Button>
        </Reveal>
      </div>
    </section>
  )
}
