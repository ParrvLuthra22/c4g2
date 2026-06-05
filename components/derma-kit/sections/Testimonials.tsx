'use client'
import { motion } from 'framer-motion'
import { Reveal, RevealStagger, revealItem } from '@/components/derma-kit/ui/Reveal'
import { ScrollLineReveal } from '@/components/derma-kit/ui/WordReveal'
import Eyebrow from '@/components/derma-kit/ui/Eyebrow'
import Button from '@/components/derma-kit/ui/Button'

const testimonials = [
  {
    text: "Maine yeh kit acne campaign ke liye use ki. Sirf ek Meta ad chalaya aur 4 din mein 17 enquiries aaye. WhatsApp templates ne sab kuch easy kar diya — mujhe kuch likhna bhi nahi pada. Bohot kaam aaya! Pehle agency ko ₹25,000 deta tha har month. Ab ₹249 mein khud run karta hoon.",
    name: 'Dr. Rajesh Kumar',
    role: 'Dermatologist · Pune',
    initial: 'R',
  },
  {
    text: 'Hum pehle ek agency ko ₹22,000/month de rahe the for pigmentation campaigns. Is system se humne khud ads run kiye. Results actually behtar mile — paise bachaye aur control humhare haath mein raha. Receptionist script ne toh follow-up convert rate double kar diya honestly.',
    name: 'Dr. Priya Sharma',
    role: 'Skin & Laser Clinic · Delhi',
    initial: 'P',
  },
  {
    text: 'Mujhe lagta tha derma marketing bohot complicated hai. Yeh kit ne sab simplify kar diya. 30 minutes mein hair loss funnel set up, aur 11 PRP consultations usi hafte mein book ho gayi. At ₹249 this is just unreal value. My only regret is not finding this sooner.',
    name: 'Dr. Arjun Mehta',
    role: 'Hair & Skin Clinic · Bangalore',
    initial: 'A',
  },
  {
    text: 'The WhatsApp follow-up system alone was worth 10x the price. We were getting 40 leads a day and converting maybe 3–4. Now we convert 14–18 from the same leads. Same ads. Same budget. Just a system that actually follows up properly instead of letting leads go cold.',
    name: 'Dr. Sunita Krishnan',
    role: 'Multi-Location Derma · Chennai',
    initial: 'S',
  },
]

function AnimatedStars({ inViewDelay = 0 }: { inViewDelay?: number }) {
  return (
    <div className="flex gap-0.5 mb-3">
      {Array.from({ length: 5 }).map((_, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, scale: 0.3, rotate: -30 }}
          whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
          viewport={{ once: true }}
          transition={{
            delay: inViewDelay + i * 0.08,
            duration: 0.35,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="text-gold text-[0.95rem]"
        >
          ★
        </motion.span>
      ))}
    </div>
  )
}

export default function Testimonials() {
  return (
    <section className="bg-off dark:bg-[#0f0f0e] py-28 px-5">
      <div className="max-w-[1080px] mx-auto">
        <Reveal>
          <Eyebrow color="teal">// What Dermatologists Say</Eyebrow>
          <h2
            className="font-display font-extrabold text-ink leading-[1.05] tracking-[-0.04em]"
            style={{ fontSize: 'clamp(2rem, 5vw, 3.6rem)' }}
          >
            <ScrollLineReveal
              lines={[
                'They Were Skeptical Too.',
                <span key="2" className="text-teal">Then They Used It.</span>,
              ]}
            />
          </h2>
        </Reveal>

        <RevealStagger
          className="grid sm:grid-cols-2 gap-4 mt-12"
          stagger={0.1}
        >
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              variants={revealItem}
              whileHover={{ y: -4 }}
              className="bg-white dark:bg-[#1e1e1c] border-[1.5px] border-border dark:border-white/[0.07] hover:border-teal rounded-2xl p-7 transition-all duration-300 hover:shadow-[0_12px_32px_rgba(0,0,0,0.07)] cursor-default"
            >
              <AnimatedStars inViewDelay={0.05 * i} />
              <p className="text-[0.86rem] text-ink leading-[1.75] mb-5 italic">"{t.text}"</p>
              <div className="flex items-center gap-3 pt-4 border-t border-border">
                <div className="w-10 h-10 rounded-full bg-teal flex items-center justify-center font-display font-extrabold text-white text-[0.9rem]">
                  {t.initial}
                </div>
                <div>
                  <p className="font-display font-bold text-ink text-[0.85rem]">{t.name}</p>
                  <p className="text-[0.7rem] text-muted">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </RevealStagger>

        <Reveal className="mt-10 text-center" delay={0.15}>
          <Button variant="dark" size="lg" href="/derma-kit/checkout">
            Join Them — Get Kit at ₹249
          </Button>
        </Reveal>
      </div>
    </section>
  )
}
