'use client'
import { motion } from 'framer-motion'
import { Reveal, RevealStagger, revealItem } from '@/components/derma-kit/ui/Reveal'
import { ScrollLineReveal } from '@/components/derma-kit/ui/WordReveal'
import Eyebrow from '@/components/derma-kit/ui/Eyebrow'
import Button from '@/components/derma-kit/ui/Button'

const problems = [
  {
    icon: '💸',
    title: 'Agency Fees, Zero Returns',
    desc: 'Paying ₹20,000–₹40,000/month to an agency that sends 3–4 unqualified leads who price-shop and never book. No transparency. No accountability.',
  },
  {
    icon: '🥶',
    title: 'Leads That Go Cold',
    desc: 'A patient enquires about acne treatment. Your team replies once. Then silence. Without a follow-up system, they book with the clinic down the road.',
  },
  {
    icon: '🎲',
    title: 'Random Ad Spending',
    desc: 'Boosting posts with no strategy. ₹500–₹1,000 a day disappears with nothing to show — no qualified leads, no bookings, no idea what went wrong.',
  },
  {
    icon: '👻',
    title: 'One-Visit Patients',
    desc: 'Patients come for one consultation, take the prescription, and disappear. No system to bring them back for the full treatment course they actually need.',
  },
  {
    icon: '🎢',
    title: 'Unpredictable Patient Flow',
    desc: 'Summer packed, winter empty. No predictability. No control. Just hoping referrals keep the lights on and next month is better.',
  },
  {
    icon: '😵',
    title: 'Marketing Overwhelm',
    desc: "Instagram reels, funnels, WhatsApp, Google Ads — where do you even start? Everything assumes you're a full-time marketer. You're a dermatologist.",
  },
]

export default function Problem() {
  return (
    <section className="bg-white dark:bg-[#111110] py-28 px-5">
      <div className="max-w-[1080px] mx-auto">
        <Reveal>
          <Eyebrow color="red">// The Real Problem</Eyebrow>
          <h2
            className="font-display font-extrabold text-ink dark:text-white leading-[1.05] tracking-[-0.04em]"
            style={{ fontSize: 'clamp(2rem, 5vw, 3.6rem)' }}
          >
            <ScrollLineReveal
              lines={[
                'Your Skin Clinic Is Losing',
                <span key="2" className="text-danger">Patients Every Day.</span>,
              ]}
            />
          </h2>
          <p className="text-ink3 dark:text-white/55 text-[0.95rem] leading-[1.78] mt-4 max-w-[560px]">
            Not because your dermatology isn't world-class. Because there's no consistent system to attract, follow up, and convert new patients. Sound familiar?
          </p>
        </Reveal>

        <RevealStagger
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 mt-12"
          stagger={0.08}
        >
          {problems.map((p, i) => (
            <motion.div
              key={i}
              variants={revealItem}
              whileHover={{ y: -4 }}
              className="group bg-off dark:bg-[#1e1e1c] border-[1.5px] border-transparent hover:border-danger hover:bg-white rounded-2xl p-6 transition-all duration-300 cursor-default hover:shadow-[0_12px_32px_rgba(232,50,30,0.08)] relative overflow-hidden"
            >
              {/* Hover accent corner */}
              <motion.div
                className="absolute top-0 right-0 w-12 h-12 pointer-events-none"
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
              >
                <div className="absolute top-3 right-3 w-2 h-2 rounded-full bg-danger" />
              </motion.div>

              <div className="text-[1.7rem] mb-3">{p.icon}</div>
              <h4 className="font-display font-bold text-[0.95rem] text-ink dark:text-white mb-2 leading-snug">
                {p.title}
              </h4>
              <p className="text-[0.8rem] text-ink3 dark:text-white/50 leading-[1.65]">{p.desc}</p>
            </motion.div>
          ))}
        </RevealStagger>

        <Reveal className="mt-12 text-center" delay={0.1}>
          <p className="font-display font-extrabold text-[1.2rem] text-ink dark:text-white mb-4">
            There's a better way. And it costs ₹249.
          </p>
          <Button variant="primary" size="lg" href="/derma-kit/checkout">
            Get The System — ₹249
          </Button>
        </Reveal>
      </div>
    </section>
  )
}
