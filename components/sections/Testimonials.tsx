'use client'
import { motion } from 'framer-motion'
import { Reveal, RevealStagger, revealItem } from '@/components/ui/Reveal'
import Eyebrow from '@/components/ui/Eyebrow'
import Button from '@/components/ui/Button'
import ScarcityBar from '@/components/ui/ScarcityBar'
import { ScrollWordReveal } from '@/components/ui/WordReveal'

const testimonials = [
  {
    stars: 5,
    text: "Honestly didn't expect this much. For the first time in 3 years, everything felt organised. Leads came in, follow-ups happened automatically, and my front desk actually knew what to say. I stopped micromanaging the whole thing.",
    name: 'Dr. Radhika M.',
    role: 'Skin Clinic Owner · Pune',
    initial: 'R',
  },
  {
    stars: 5,
    text: 'The follow-up system alone changed our consultation numbers. We were getting 30–40 leads a day and converting maybe 3–4. Now we\'re converting 12–15. Same leads. Just a better system behind them.',
    name: 'Ajay V.',
    role: 'Ayurveda Clinic Director · Bangalore',
    initial: 'A',
  },
  {
    stars: 5,
    text: "We finally understood where leads were going cold. Nobody had shown us this before. The CRM made it so clear — leads were dropping at the follow-up stage. Once that was fixed, revenue went up almost immediately.",
    name: 'Sunita K.',
    role: 'Hair Clinic Founder · Delhi',
    initial: 'S',
  },
  {
    stars: 5,
    text: "It stopped feeling like random marketing. Before this, I had no idea what was working. Now I open one dashboard and I can see exactly what's happening — which campaign, which lead stage, what my team needs to do next.",
    name: 'Dr. Mohan B.',
    role: 'Wellness Practice · Mumbai',
    initial: 'M',
  },
]

const colors = ['bg-teal', 'bg-c3', 'bg-teal/70', 'bg-c2']

export default function Testimonials() {
  return (
    <section className="bg-white dark:bg-[#111110] py-28 px-5">
      <div className="max-w-[1080px] mx-auto">
        <Reveal>
          <Eyebrow light>// Real Feedback</Eyebrow>
          <h2
            className="font-clash font-bold leading-[1.06] tracking-[-1px] text-c1 dark:text-white"
            style={{ fontSize: 'clamp(2rem, 5vw, 3.2rem)' }}
          >
            <ScrollWordReveal text="What Clinic Owners" stagger={0.05} />
            <br />
            <ScrollWordReveal text="Actually Say." stagger={0.05} delay={0.2} className="text-teal" />
          </h2>
          <p className="font-sans text-t2 dark:text-white/55 text-[0.9rem] mt-3">
            From actual calls with founders after using The System™.
          </p>
        </Reveal>

        <RevealStagger className="grid sm:grid-cols-2 gap-5 mt-12" stagger={0.1}>
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              variants={revealItem}
              className="border border-black/[0.08] dark:border-white/[0.07] hover:border-teal/25 rounded-2xl p-7 transition-all duration-300 hover:shadow-lg flex flex-col gap-5 group cursor-default"
            >
              {/* Stars */}
              <div className="flex gap-1">
                {Array.from({ length: t.stars }).map((_, si) => (
                  <span key={si} className="text-gold text-[0.85rem]">★</span>
                ))}
              </div>

              {/* Quote */}
              <p className="font-sans text-t1 dark:text-white/70 text-[0.86rem] leading-[1.75] flex-1">
                "{t.text}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-black/[0.06] dark:border-white/[0.07]">
                <div className={`w-9 h-9 rounded-full ${colors[i]} flex items-center justify-center font-clash font-bold text-white text-[0.85rem]`}>
                  {t.initial}
                </div>
                <div>
                  <p className="font-clash font-semibold text-c1 dark:text-white text-[0.85rem]">{t.name}</p>
                  <p className="font-sans text-t3 dark:text-white/35 text-[0.72rem]">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </RevealStagger>

        {/* Scarcity + CTA */}
        <Reveal className="mt-12 flex flex-col items-center gap-5">
          <ScarcityBar
            filled={2}
            total={3}
            label="⚠ 2 of 3 spots filled this month — 1 remaining"
          />
          <Button variant="dark" size="md" href="#book">
            Book Free Strategy Call
          </Button>
        </Reveal>
      </div>
    </section>
  )
}
