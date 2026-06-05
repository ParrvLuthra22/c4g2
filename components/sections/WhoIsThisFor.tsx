'use client'
import { motion } from 'framer-motion'
import { Reveal, RevealStagger, revealItem } from '@/components/ui/Reveal'
import Eyebrow from '@/components/ui/Eyebrow'
import Button from '@/components/ui/Button'
import { ScrollWordReveal } from '@/components/ui/WordReveal'

const forYou = [
  { icon: '🏥', title: 'Clinics Serious About Growth', desc: "You want systems, not just leads. You're ready to invest properly." },
  { icon: '💰', title: 'Already Spending on Marketing', desc: '₹1L+/month on Meta or Google. Serious budget, serious intent.' },
  { icon: '🔄', title: 'Tired of Agency Dependency', desc: 'Paying monthly forever with nothing to own. Ready to change that.' },
  { icon: '⚙️', title: 'Wanting Better Systems', desc: 'You know the chaos. You want automation and clarity.' },
  { icon: '📈', title: 'Wanting Smarter Operations', desc: 'Less manual work. Better patient flow. Your team working sharper.' },
]

const notForYou = [
  'Cheap lead hunting with tiny budgets',
  'You want a "quick fix" overnight',
  "You're not serious about scaling",
  'No one internally to manage after handoff',
  "You're not ready to put in your side of the work",
]

const specialties = [
  'Dermatology', 'Plastic Surgery', 'Chiropractors', 'Ayurveda',
  'Hair Transplant', 'Skin Clinics', 'Wellness Hospitals',
]

export default function WhoIsThisFor() {
  return (
    <section className="bg-c1 py-24 px-5">
      <div className="max-w-[1080px] mx-auto">
        <Reveal>
          <Eyebrow>// Is This For You?</Eyebrow>
          <h2
            className="font-clash font-bold leading-[1.06] tracking-[-1px] text-white"
            style={{ fontSize: 'clamp(2rem, 5vw, 3.2rem)' }}
          >
            Built For<br />
            <span className="text-teal2">Serious Clinics.</span>
          </h2>
          <p className="font-sans text-white/28 text-[0.9rem] mt-3">
            We're selective. This model only works when both sides are fully committed.
          </p>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-12 mt-12">
          {/* For You */}
          <div>
            <RevealStagger className="flex flex-col gap-3" stagger={0.07}>
              {forYou.map((item, i) => (
                <motion.div
                  key={i}
                  variants={revealItem}
                  className="flex gap-4 items-start"
                >
                  <span className="text-[1.1rem] mt-0.5 flex-shrink-0">{item.icon}</span>
                  <div>
                    <h4 className="font-clash font-semibold text-white text-[0.88rem] mb-1">{item.title}</h4>
                    <p className="font-sans text-white/38 text-[0.77rem] leading-[1.55]">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </RevealStagger>

            <Reveal className="mt-8" delay={0.1}>
              <Button variant="primary" size="md" href="#book">
                This Is Me — Book Now
              </Button>
              <p className="font-sans text-white/22 text-[0.68rem] mt-2">⚠ 1 spot remaining this month</p>
            </Reveal>
          </div>

          {/* Not For You */}
          <Reveal delay={0.15} direction="right">
            <div>
              <p className="font-clash text-[0.6rem] font-bold tracking-[2.5px] uppercase text-white/20 mb-4">
                This is NOT for you if
              </p>
              <div className="flex flex-col gap-2.5 mb-8">
                {notForYou.map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <span className="text-danger/70 font-bold mt-0.5 flex-shrink-0">✕</span>
                    <span className="font-sans text-white/40 text-[0.82rem]">{item}</span>
                  </div>
                ))}
              </div>

              {/* Specialties */}
              <div className="bg-white/[0.03] border border-white/[0.07] rounded-2xl p-5">
                <p className="font-clash text-[0.6rem] font-bold tracking-[2.5px] uppercase text-white/22 mb-4">
                  Specialties We Work With
                </p>
                <div className="flex flex-wrap gap-2">
                  {specialties.map((s, i) => (
                    <span
                      key={i}
                      className="font-sans text-[0.73rem] text-white/50 bg-white/[0.05] border border-white/[0.07] px-3.5 py-1.5 rounded-full"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
