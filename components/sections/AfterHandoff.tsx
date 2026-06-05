'use client'
import { motion } from 'framer-motion'
import { Reveal } from '@/components/ui/Reveal'
import Eyebrow from '@/components/ui/Eyebrow'
import Button from '@/components/ui/Button'
import { ScrollWordReveal } from '@/components/ui/WordReveal'

const steps = [
  {
    icon: '📚',
    title: 'Full Documentation',
    desc: 'Every ad setup, automation flow, script, and process — documented in simple language. Your team can follow it without calling us.',
    dark: false,
  },
  {
    icon: '🎥',
    title: 'Recorded Walkthrough Session',
    desc: "We sit with your founder or key team. Walk through every part of The System™ live. Record the full session. You keep it forever.",
    dark: false,
  },
  {
    icon: '🔑',
    title: 'Full Ownership Transfer',
    desc: 'Ad accounts, CRM, automations, pages, scripts — all transferred to you. We leave. The System stays.',
    dark: false,
  },
  {
    icon: '🔄',
    title: 'Optional: We Keep Managing It',
    desc: '₹30,000/month + GST. No contract. No pressure. Totally optional. The system works either way.',
    dark: true,
  },
]

export default function AfterHandoff() {
  return (
    <section className="bg-off dark:bg-[#0f0f0e] py-28 px-5">
      <div className="max-w-[1080px] mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Left — Copy */}
          <Reveal>
            <Eyebrow light>// What Happens After</Eyebrow>
            <h2
              className="font-clash font-bold leading-[1.06] tracking-[-1px] text-c1 dark:text-white"
              style={{ fontSize: 'clamp(1.8rem, 4.5vw, 3rem)' }}
            >
              <ScrollWordReveal text="The Best Part?" stagger={0.06} />
              <br />
              <ScrollWordReveal text="You Don't Stay" stagger={0.05} delay={0.2} />
              <br />
              <span className="text-teal">
                <ScrollWordReveal text="Dependent Forever." stagger={0.05} delay={0.38} />
              </span>
            </h2>
            <p className="font-sans text-t2 dark:text-white/55 text-[0.9rem] mt-5 leading-[1.78] max-w-[420px]">
              After 90 days, everything is yours. Your team runs it. Or we can keep managing it. Totally your choice.
            </p>
            <div className="mt-8">
              <Button variant="dark" size="md" href="#book">
                Book Free Strategy Call
              </Button>
            </div>
          </Reveal>

          {/* Right — Steps */}
          <div className="flex flex-col gap-3.5">
            {steps.map((step, i) => (
              <motion.div
                key={i}
                className={`flex gap-4 items-start rounded-2xl p-6 border transition-all duration-300 group cursor-default ${
                  step.dark
                    ? 'bg-c1 border-dashed border-teal/25'
                    : 'bg-white border-black/[0.07] hover:border-teal/30 hover:shadow-md'
                }`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.55 }}
              >
                <div className={`w-11 h-11 rounded-full flex items-center justify-center flex-shrink-0 text-[1.1rem] border ${
                  step.dark ? 'bg-teal/10 border-teal/25' : 'bg-teal/[0.08] border-teal/20'
                }`}>
                  {step.icon}
                </div>
                <div>
                  <h4 className={`font-clash font-semibold text-[0.9rem] mb-1.5 ${step.dark ? 'text-white' : 'text-c1'}`}>
                    {step.title}
                  </h4>
                  <p className={`font-sans text-[0.78rem] leading-[1.62] ${step.dark ? 'text-white/38' : 'text-t2'}`}>
                    {step.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
