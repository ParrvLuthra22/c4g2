'use client'
import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Button from '@/components/derma-kit/ui/Button'

export default function StickyBuyBar() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const handler = () => setShow(window.scrollY > 600)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-0 left-0 right-0 z-[998] bg-[rgba(21,21,19,0.97)] backdrop-blur-xl border-t border-white/[0.08] px-5 py-3 flex items-center justify-between gap-3"
        >
          <div className="flex flex-col">
            <span className="font-display font-extrabold text-white text-[1.3rem] tracking-[-0.03em] leading-none">
              ₹249 <span className="text-[0.7rem] text-teal2 font-semibold">only</span>
            </span>
            <span className="text-[0.7rem] text-white/35 line-through">₹1,999</span>
          </div>
          <Button variant="primary" size="md" href="/derma-kit/checkout">
            Get Instant Access
          </Button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
