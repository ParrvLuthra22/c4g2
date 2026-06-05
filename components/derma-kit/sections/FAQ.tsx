'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Reveal } from '@/components/derma-kit/ui/Reveal'
import { ScrollLineReveal } from '@/components/derma-kit/ui/WordReveal'
import Eyebrow from '@/components/derma-kit/ui/Eyebrow'
import Button from '@/components/derma-kit/ui/Button'

const faqs = [
  {
    q: 'Is this a course? How long will it take?',
    a: 'This is NOT a course. There are no videos to watch, no modules to sit through. Every page is a ready-to-deploy asset. Funnel maps, ad scripts, WhatsApp templates, receptionist scripts — you copy, paste, and launch. Most dermatologists run their first ad within 30 minutes of downloading.',
  },
  {
    q: 'Do I need marketing or technical experience?',
    a: 'No. The setup guides in Module 08 walk you through Facebook Lead Form, WhatsApp Business, and GoHighLevel CRM step by step. If you can follow numbered instructions, you can implement this. Your receptionist can set it up without any help.',
  },
  {
    q: 'Will this work if I focus on a specific treatment (acne, hair loss, laser)?',
    a: "Yes — that's exactly what the 5 treatment variant funnels are for. You get separate customised versions for Acne, Pigmentation, Anti-Aging, Hair Loss/PRP, and Laser/Cosmetic. Same 5-step system, different offer, ad hook, and first WhatsApp message for each.",
  },
  {
    q: 'I already use an agency. Is this still relevant?',
    a: 'Absolutely. In fact, this kit helps you audit what your agency is actually doing and gives you the benchmark numbers to hold them accountable. Most clinic owners who buy this end up reducing their agency dependency within 60 days. At ₹299, the audit value alone is worth it.',
  },
  {
    q: 'How does the money-back guarantee work?',
    a: "Use the kit. Follow the 30-day step-by-step action plan. If you don't see a measurable improvement in patient enquiries within 30 days of implementing everything — WhatsApp us and we refund your ₹299 completely. No conditions, no questions, no forms. We've never had to refund anyone. But the guarantee is unconditional.",
  },
  {
    q: 'How do I receive the kit after payment?',
    a: "Instantly. As soon as payment is confirmed on PhonePe, you'll receive a download link on your registered email and WhatsApp number. No waiting. No delays.",
  },
  {
    q: 'Is ₹299 the full price? Any hidden fees?',
    a: '₹299 is the full, complete, total, absolute price. No upsells. No subscriptions. No hidden fees. Lifetime access to everything — all 9 modules, the bonus, and any future updates. One payment. Done.',
  },
]

function FAQItem({ q, a, index }: { q: string; a: string; index: number }) {
  const [open, setOpen] = useState(false)
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ delay: index * 0.04, duration: 0.5 }}
      className="border-b border-border"
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full text-left py-5 flex justify-between items-center gap-4 font-sans text-[0.92rem] font-medium text-ink hover:text-teal transition-colors duration-200"
        aria-expanded={open}
      >
        <span>{q}</span>
        <motion.span
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.3 }}
          className="text-teal text-[1.2rem] flex-shrink-0 leading-none font-light"
        >
          +
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <p className="text-[0.87rem] text-ink3 leading-[1.8] pb-5 pr-8">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function FAQ() {
  return (
    <section className="bg-white dark:bg-[#111110] py-28 px-5">
      <div className="max-w-[1080px] mx-auto">
        <Reveal>
          <Eyebrow color="teal">// Questions</Eyebrow>
          <h2
            className="font-display font-extrabold text-ink leading-[1.05] tracking-[-0.04em]"
            style={{ fontSize: 'clamp(2rem, 5vw, 3.6rem)' }}
          >
            <ScrollLineReveal
              lines={[
                <span key="1">
                  Before You <span className="text-teal">Buy.</span>
                </span>,
              ]}
            />
          </h2>
          <p className="text-ink3 text-[0.9rem] mt-3">Honest answers. No fluff.</p>
        </Reveal>

        <div className="max-w-[720px] mt-10">
          {faqs.map((f, i) => (
            <FAQItem key={i} q={f.q} a={f.a} index={i} />
          ))}
        </div>

        <Reveal className="mt-10" delay={0.1}>
          <Button variant="dark" size="lg" href="/derma-kit/checkout">
            Still Unsure? The Guarantee Covers You.
          </Button>
        </Reveal>
      </div>
    </section>
  )
}
