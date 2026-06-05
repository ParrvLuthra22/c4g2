'use client'
import { motion } from 'framer-motion'
import { Reveal, RevealStagger, revealItem } from '@/components/ui/Reveal'
import Eyebrow from '@/components/ui/Eyebrow'
import Button from '@/components/ui/Button'
import ScarcityBar from '@/components/ui/ScarcityBar'
import { ScrollWordReveal } from '@/components/ui/WordReveal'

const pillars = [
  { letter: 'S', title: 'Setup', desc: 'Built from scratch for your clinic. Ads, landing pages, tracking — every piece properly configured.' },
  { letter: 'Y', title: 'Your Audience', desc: 'Creatives and copy built around patient psychology. We speak to the right people, the right way.' },
  { letter: 'S', title: 'Speed', desc: 'AI follows up in under 2 minutes. Always. No lead slips through the cracks ever again.' },
  { letter: 'T', title: 'Track', desc: 'Every rupee. Every lead. Every stage. Full visibility in one reporting dashboard.' },
  { letter: 'E', title: 'Educate', desc: 'We teach, document, and record everything. Your team knows how to run it all.' },
  { letter: 'M', title: 'Move On', desc: 'After 90 days, it\'s fully yours. Manage it yourself or let us keep running it.' },
]

export default function TheSystem() {
  return (
    <section id="system" className="bg-white dark:bg-[#111110] py-28 px-5">
      <div className="max-w-[1080px] mx-auto">
        <Reveal>
          <Eyebrow light>// The System™</Eyebrow>
          <h2
            className="font-clash font-bold leading-[1.06] tracking-[-1px] text-c1 dark:text-white"
            style={{ fontSize: 'clamp(2rem, 5vw, 3.2rem)' }}
          >
            <ScrollWordReveal text="Built To Make Clinics" stagger={0.05} />
            <br />
            <ScrollWordReveal text="Run Smarter." stagger={0.05} delay={0.25} className="text-teal" />
          </h2>
          <p className="font-sans text-t2 dark:text-white/55 text-[0.92rem] mt-4 max-w-[480px] leading-[1.78]">
            Six pillars. One engine. Fully yours after 90 days. Simple. But brutally effective.
          </p>
        </Reveal>

        {/* SYSTEM Pillars */}
        <RevealStagger className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-14" stagger={0.08}>
          {pillars.map((pillar, i) => (
            <motion.div
              key={i}
              variants={revealItem}
              className="group border border-black/[0.08] dark:border-white/[0.07] hover:border-teal rounded-2xl p-6 transition-all duration-300 hover:shadow-[0_0_0_3px_rgba(0,180,154,0.08)] cursor-default"
            >
              <div className="flex items-center gap-3 mb-4">
                <span
                  className="font-clash font-bold text-[2.4rem] leading-none tracking-[-2px] bg-gradient-to-br from-teal2 to-teal bg-clip-text text-transparent"
                >
                  {pillar.letter}
                </span>
                <span className="h-px flex-1 bg-black/[0.07] group-hover:bg-teal/30 transition-colors" />
                <span className="font-clash font-bold text-[0.68rem] tracking-[1px] uppercase text-t3">
                  0{i + 1}
                </span>
              </div>
              <h3 className="font-clash font-semibold text-c1 dark:text-white text-[1.05rem] mb-2">{pillar.title}</h3>
              <p className="font-sans text-t2 dark:text-white/50 text-[0.78rem] leading-[1.6]">{pillar.desc}</p>
            </motion.div>
          ))}
        </RevealStagger>

        {/* Scarcity + CTA */}
        <Reveal className="mt-12 flex flex-col items-center gap-5 text-center">
          <ScarcityBar
            filled={2}
            total={3}
            label="⚠ Only 3 System builds per month — 2 spots gone"
          />
          <Button variant="primary" size="lg" href="#book">
            Claim The Last Spot
          </Button>
        </Reveal>
      </div>
    </section>
  )
}
