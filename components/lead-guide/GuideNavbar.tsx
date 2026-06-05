'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useTheme } from 'next-themes'
import Link from 'next/link'
import ThemeToggle from '@/components/ThemeToggle'

export default function GuideNavbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mounted, setMounted] = useState(false)
  const { resolvedTheme } = useTheme()

  useEffect(() => {
    setMounted(true)
    const handler = () => setScrolled(window.scrollY > 48)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  const isDark = !mounted || resolvedTheme !== 'light'

  const navBg = scrolled
    ? isDark
      ? 'bg-[#0f0f0e]/96 backdrop-blur-xl border-b border-white/[0.07] shadow-sm'
      : 'bg-white/97 backdrop-blur-xl border-b border-black/[0.07] shadow-sm'
    : 'bg-[#0f0f0e]/55 backdrop-blur-md'

  function scrollToForm(e: React.MouseEvent) {
    e.preventDefault()
    document.getElementById('form')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-[999] transition-all duration-300 py-4 ${navBg}`}
    >
      <div className="max-w-[1040px] mx-auto px-6 flex items-center justify-between">
        <Link href="/" className="flex items-center opacity-90 hover:opacity-100 transition-opacity">
          <img src="/logo.png" alt="CoolCliq" className="h-16 w-auto object-contain" />
        </Link>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <motion.button
            onClick={scrollToForm}
            className="inline-flex items-center gap-2 text-white font-sans font-semibold rounded-lg cursor-pointer border-none"
            style={{ background: '#00b49a', fontSize: 13, padding: '10px 22px' }}
            whileHover={{ scale: 1.03, y: -1, boxShadow: '0 8px 24px rgba(0,169,143,.36)' }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.18 }}
          >
            Get Free Guide
          </motion.button>
        </div>
      </div>
    </motion.nav>
  )
}
