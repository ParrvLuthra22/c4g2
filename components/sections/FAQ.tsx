'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Reveal } from '@/components/ui/Reveal'
import Eyebrow from '@/components/ui/Eyebrow'
import Button from '@/components/ui/Button'
import { ScrollWordReveal } from '@/components/ui/WordReveal'

const faqs = [
  {
    q: 'Will it break after you leave?',
    a: "Everything is documented. Recorded. Explained to your team in a live walkthrough. Plus 30 days of support after handoff. You're fully covered. We've never had a client come back confused.",
  },
  {
    q: 'Why ₹3 Lakh?',
    a: 'Most clinics spend ₹5–6 Lakh a year on retainers and own nothing at the end. This is a one-time build you keep and run forever. One decent cosmetic procedure covers the engagement. The maths is simple.',
  },
  {
    q: 'What if I want you to manage after 3 months?',
    a: '₹30,000/month + GST. No long contract. We manage everything. But the system runs perfectly without us — that\'s the whole point of how we build it.',
  },
  {
    q: 'Why only 3 builds per month?',
    a: '3 done right beats 10 done badly. Each build gets our full team\'s attention every week. More than 3 and quality drops. We\'d rather do fewer things properly than rush through everything.',
  },
  {
    q: 'Why is ₹1 Lakh/month minimum ad spend required?',
    a: "Below ₹1L/month there isn't enough data to optimise. Campaigns can't exit the testing phase before the month ends. The system needs fuel to perform the way it's designed to. Less budget = less data = slow results.",
  },
  {
    q: 'How does the ₹50K refund work exactly?',
    a: "Simple. If we haven't shown results and delivered your complete system by Month 3 — you ask for it back and we send it. No forms. No complicated conditions. No awkward conversations. We've never had to do it yet. But the option is always yours.",
  },
]

function FAQItem({ faq, i }: { faq: typeof faqs[0]; i: number }) {
  const [open, setOpen] = useState(false)

  return (
    <motion.div
      className="border-b border-black/[0.07] dark:border-white/[0.07] last:border-none"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: i * 0.06, duration: 0.5 }}
    >
      <button
        className="w-full flex items-center justify-between gap-4 py-5 text-left group"
        onClick={() => setOpen(!open)}
      >
        <span className={`font-clash font-semibold text-[0.95rem] leading-snug transition-colors duration-200 ${open ? 'text-teal' : 'text-c1 dark:text-white group-hover:text-teal'}`}>
          {faq.q}
        </span>
        <span
          className={`w-7 h-7 rounded-full border flex-shrink-0 flex items-center justify-center font-clash font-bold text-[1rem] transition-all duration-300 ${
            open
              ? 'bg-teal border-teal text-white rotate-45'
              : 'border-black/15 text-t3 group-hover:border-teal group-hover:text-teal'
          }`}
        >
          +
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <p className="font-sans text-t2 dark:text-white/55 text-[0.86rem] leading-[1.78] pb-5 max-w-[640px]">
              {faq.a}
            </p>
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
        <div className="grid md:grid-cols-[1fr_1.6fr] gap-16 items-start">
          {/* Left */}
          <Reveal>
            <Eyebrow light>// Questions</Eyebrow>
            <h2
              className="font-clash font-bold leading-[1.06] tracking-[-1px] text-c1 dark:text-white"
              style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)' }}
            >
              Before You{' '}
              <span className="text-teal">Book.</span>
            </h2>
            <p className="font-sans text-t2 dark:text-white/55 text-[0.88rem] mt-4 leading-[1.75]">
              Honest answers. No fluff.
            </p>
            <div className="mt-8">
              <Button variant="dark" size="md" href="#book">
                Still Have Questions?
              </Button>
            </div>
          </Reveal>

          {/* FAQ Items */}
          <div className="mt-2">
            {faqs.map((faq, i) => (
              <FAQItem key={i} faq={faq} i={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
