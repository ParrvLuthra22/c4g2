'use client'
import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Reveal } from '@/components/derma-kit/ui/Reveal'
import { ScrollLineReveal } from '@/components/derma-kit/ui/WordReveal'
import Eyebrow from '@/components/derma-kit/ui/Eyebrow'
import Button from '@/components/derma-kit/ui/Button'

export default function SavingsCalculator() {
  const [agencyFee, setAgencyFee] = useState(20000)
  const [animatedSavings, setAnimatedSavings] = useState(0)

  const yearly = agencyFee * 12
  const savings = yearly - 249

  // Animate the savings counter when slider moves
  useEffect(() => {
    const start = animatedSavings
    const end = savings
    const duration = 350
    const startTime = performance.now()

    const tick = (now: number) => {
      const t = Math.min((now - startTime) / duration, 1)
      const ease = 1 - Math.pow(1 - t, 3)
      setAnimatedSavings(start + (end - start) * ease)
      if (t < 1) requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [savings])

  return (
    <section className="bg-white dark:bg-[#111110] py-28 px-5 relative overflow-hidden">
      <div className="max-w-[1080px] mx-auto">
        <Reveal>
          <Eyebrow color="teal">// Do The Math</Eyebrow>
          <h2
            className="font-display font-extrabold text-ink leading-[1.05] tracking-[-0.04em]"
            style={{ fontSize: 'clamp(2rem, 5vw, 3.6rem)' }}
          >
            <ScrollLineReveal
              lines={[
                'How Much You',
                <span key="2" className="text-teal">Save in Year 1.</span>,
              ]}
            />
          </h2>
          <p className="text-ink3 text-[0.9rem] mt-3 max-w-[520px]">
            Slide it. Watch the math do the talking. Most clinics save more in their first month than this kit costs in total.
          </p>
        </Reveal>

        <Reveal className="mt-12" delay={0.1}>
          <div className="bg-gradient-to-br from-dark via-dark2 to-dark3 rounded-3xl p-8 sm:p-12 relative overflow-hidden border border-white/[0.06]">
            {/* Floating glow */}
            <div
              className="glow-orb absolute -top-32 -right-32 w-[400px] h-[400px] rounded-full pointer-events-none"
              style={{ background: 'radial-gradient(circle, rgba(0,201,171,0.15) 0%, transparent 70%)' }}
            />

            <div className="relative grid md:grid-cols-2 gap-10 items-center">
              {/* Slider */}
              <div>
                <p className="font-display text-[0.62rem] tracking-[0.2em] uppercase text-white/40 font-bold mb-3">
                  Your Monthly Agency Spend
                </p>
                <div className="font-display font-extrabold text-white text-[2.4rem] sm:text-[3rem] leading-none tracking-[-0.04em] mb-5">
                  ₹{agencyFee.toLocaleString('en-IN')}
                  <span className="text-[0.95rem] font-medium text-white/40 ml-2">/ month</span>
                </div>

                <input
                  type="range"
                  min={5000}
                  max={80000}
                  step={1000}
                  value={agencyFee}
                  onChange={(e) => setAgencyFee(Number(e.target.value))}
                  className="w-full accent-teal2 cursor-pointer"
                  style={{
                    background: `linear-gradient(to right, #00a98f 0%, #00c9ab ${
                      ((agencyFee - 5000) / 75000) * 100
                    }%, rgba(255,255,255,0.1) ${
                      ((agencyFee - 5000) / 75000) * 100
                    }%, rgba(255,255,255,0.1) 100%)`,
                    height: '6px',
                    borderRadius: '4px',
                    WebkitAppearance: 'none',
                    appearance: 'none',
                  }}
                />

                <div className="flex justify-between mt-2 text-[0.65rem] text-white/30 font-mono">
                  <span>₹5,000</span>
                  <span>₹80,000</span>
                </div>

                <p className="text-[0.72rem] text-white/35 mt-5 leading-[1.6]">
                  Drag the slider to match your current monthly agency spend. We'll calculate what you save.
                </p>
              </div>

              {/* Results */}
              <div className="space-y-4">
                <div className="bg-white/[0.04] rounded-xl p-5 border border-white/[0.06]">
                  <p className="font-display text-[0.55rem] tracking-[0.2em] uppercase text-white/35 font-bold mb-1">
                    Yearly Agency Cost
                  </p>
                  <p className="font-display font-extrabold text-danger2 text-[1.6rem] leading-none">
                    ₹{yearly.toLocaleString('en-IN')}
                  </p>
                </div>

                <div className="bg-white/[0.04] rounded-xl p-5 border border-white/[0.06]">
                  <p className="font-display text-[0.55rem] tracking-[0.2em] uppercase text-white/35 font-bold mb-1">
                    Funnel Kit Cost
                  </p>
                  <p className="font-display font-extrabold text-white/85 text-[1.6rem] leading-none">
                    ₹249 <span className="text-[0.8rem] text-white/40 font-medium">/ lifetime</span>
                  </p>
                </div>

                <motion.div
                  key={agencyFee}
                  initial={{ scale: 0.96, opacity: 0.8 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.4 }}
                  className="bg-gradient-to-br from-teal/20 to-teal/5 rounded-xl p-5 border border-teal/30"
                >
                  <p className="font-display text-[0.55rem] tracking-[0.2em] uppercase text-teal2 font-bold mb-1">
                    You Save in Year 1
                  </p>
                  <p className="font-display font-extrabold text-teal2 text-[2.4rem] leading-none tracking-[-0.03em]">
                    ₹{Math.round(animatedSavings).toLocaleString('en-IN')}
                  </p>
                </motion.div>
              </div>
            </div>

            <div className="relative mt-8 text-center">
              <Button variant="primary" size="lg" href="/derma-kit/checkout" breathing>
                Save ₹{Math.round(animatedSavings).toLocaleString('en-IN')} — Get The Kit
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
