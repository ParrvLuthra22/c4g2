'use client'
import { motion } from 'framer-motion'
import { Reveal } from '@/components/derma-kit/ui/Reveal'
import { ScrollLineReveal } from '@/components/derma-kit/ui/WordReveal'
import Eyebrow from '@/components/derma-kit/ui/Eyebrow'
import Button from '@/components/derma-kit/ui/Button'

const steps = [
  { n: '01', title: 'Attract', desc: 'Right Meta ad. Right hook. Acne, pigmentation, hair loss — stops the scroll. We give you the exact scripts.' },
  { n: '02', title: 'Capture', desc: 'Free Skin Consultation captures the lead via WhatsApp or form. No expensive software from day one.' },
  { n: '03', title: 'Nurture', desc: '7 WhatsApp templates auto-follow-up, educate, and guide leads toward booking without you chasing anyone.' },
  { n: '04', title: 'Convert', desc: 'With the right sequence, patients book. Confirmation messages reduce no-shows by 50%+.' },
  { n: '05', title: 'Retain', desc: 'Session reminders, Google review requests. Patients complete full courses — your highest ROI activity.' },
]

export default function FunnelSteps() {
  return (
    <section className="bg-off dark:bg-[#0f0f0e] py-28 px-5">
      <div className="max-w-[1080px] mx-auto">
        <Reveal>
          <Eyebrow color="teal">// The System</Eyebrow>
          <h2
            className="font-display font-extrabold text-ink dark:text-white leading-[1.05] tracking-[-0.04em]"
            style={{ fontSize: 'clamp(2rem, 5vw, 3.6rem)' }}
          >
            <ScrollLineReveal
              lines={[
                'The 5-Step Funnel That',
                <span key="2" className="text-teal">Fills Skin Clinics.</span>,
              ]}
            />
          </h2>
          <p className="text-ink3 text-[0.9rem] mt-3 max-w-[520px]">
            The same framework used by growing dermatology practices across India to build stable,
            predictable patient intake — no agency required.
          </p>
        </Reveal>

        {/* Funnel steps */}
        <div className="flex flex-col sm:flex-row gap-0 mt-12 relative">
          {/* Connecting line (drawn animated) */}
          <motion.div
            className="hidden sm:block absolute top-6 left-12 right-12 h-0.5 bg-gradient-to-r from-teal via-teal/60 to-teal/10"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: 'left' }}
          />
          <motion.div
            className="sm:hidden absolute top-12 left-6 bottom-12 w-0.5 bg-gradient-to-b from-teal to-teal/10"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: 'top' }}
          />

          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: i * 0.12, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="flex-1 flex sm:flex-col gap-3.5 sm:items-center sm:text-center pb-7 sm:pb-0 sm:px-3 relative"
            >
              <div className="w-12 h-12 rounded-full bg-teal flex items-center justify-center flex-shrink-0 relative z-10 font-display font-extrabold text-white text-[1rem]">
                {step.n}
              </div>
              <div>
                <h4 className="font-display font-bold text-[0.92rem] text-ink mb-1.5">
                  {step.title}
                </h4>
                <p className="text-[0.78rem] text-ink3 leading-[1.55]">{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <Reveal className="mt-12 text-center" delay={0.1}>
          <Button variant="dark" size="lg" href="/derma-kit/checkout">
            I Want This Funnel — ₹299
          </Button>
          <p className="text-[0.72rem] text-muted mt-2.5">
            ⚠ 23 spots at ₹299. After that, price returns to ₹1,999.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
