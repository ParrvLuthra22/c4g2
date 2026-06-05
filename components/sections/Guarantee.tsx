'use client'
import { motion } from 'framer-motion'
import { Reveal } from '@/components/ui/Reveal'
import Eyebrow from '@/components/ui/Eyebrow'
import Button from '@/components/ui/Button'
import { AnimatedCounter } from '@/components/ui/AnimatedCounter'

const terms = [
  '₹50,000 deposit to begin. Rest after results.',
  'If no results by Month 3 — full ₹50K refund, no questions.',
  'We only win when you win. That\'s the whole design.',
]

export default function Guarantee() {
  return (
    <section className="bg-c1 py-24 px-5">
      <div className="max-w-[1080px] mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Guarantee Box */}
          <Reveal>
            <div className="bg-[rgba(0,180,154,0.07)] border border-teal/25 rounded-3xl p-10 text-center">
              {/* Big number */}
              <div className="font-clash font-bold text-teal2 leading-none tracking-[-4px] mb-2"
                style={{ fontSize: 'clamp(4rem, 12vw, 6rem)' }}
              >
                ₹<AnimatedCounter end={50000} duration={2000} />
              </div>
              <p className="font-sans text-white/28 text-[0.8rem] mb-6 tracking-[0.5px]">
                GUARANTEED REFUND IF WE FAIL
              </p>
              <div className="h-px bg-white/[0.06] mb-6" />
              <p className="font-sans text-white/55 text-[0.9rem] leading-[1.82]">
                If we haven't shown results and delivered your complete system by Month 3 —
                you ask for it back and{' '}
                <strong className="text-white font-semibold">we send it. No forms. No conditions. No conversations.</strong>
              </p>
              <p className="font-clash font-semibold text-teal2 text-[0.8rem] mt-5 tracking-[0.5px]">
                We've never had to do it yet.
              </p>
            </div>
          </Reveal>

          {/* Terms + CTA */}
          <div>
            <Reveal>
              <Eyebrow>// The Guarantee</Eyebrow>
              <h2 className="font-clash font-bold leading-[1.06] tracking-[-1px] text-white"
                style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)' }}
              >
                We Only Win<br />
                <span className="text-teal2">When You Win.</span>
              </h2>
              <p className="font-sans text-white/50 text-[0.9rem] mt-4 leading-[1.78]">
                Most agencies take a retainer regardless of results. We're different. The risk is on us, not you.
              </p>
            </Reveal>

            <div className="flex flex-col gap-3.5 mt-8">
              {terms.map((term, i) => (
                <motion.div
                  key={i}
                  className="flex items-start gap-3.5"
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 + i * 0.1, duration: 0.5 }}
                >
                  <span className="w-5 h-5 rounded-full bg-teal/20 border border-teal/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                      <path d="M1 4L3.5 6.5L9 1" stroke="#00d4b6" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </span>
                  <p className="font-sans text-white/65 text-[0.86rem] leading-[1.6]">{term}</p>
                </motion.div>
              ))}
            </div>

            <Reveal className="mt-8" delay={0.2}>
              <Button variant="primary" size="lg" href="#book">
                Start Risk-Free
              </Button>
              <p className="font-sans text-white/22 text-[0.68rem] mt-2">+ 18% GST · ₹50K deposit to begin</p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
