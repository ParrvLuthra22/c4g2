'use client'
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useTheme } from 'next-themes'
import Link from 'next/link'
import Button from '@/components/derma-kit/ui/Button'
import ThemeToggle from '@/components/ThemeToggle'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mounted, setMounted] = useState(false)
  const { resolvedTheme } = useTheme()

  useEffect(() => {
    setMounted(true)
    const handler = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  const isDark = !mounted || resolvedTheme !== 'light'

  const navBg = scrolled
    ? isDark
      ? 'bg-[#111110]/96 backdrop-blur-xl border-b border-white/[0.07] shadow-sm py-3'
      : 'bg-white/96 backdrop-blur-xl border-b border-[#e4e3de] shadow-sm py-3'
    : 'bg-[#111110]/60 backdrop-blur-md py-5'

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-[999] transition-all duration-300 ${navBg}`}
    >
      <div className="max-w-[1080px] mx-auto px-5 flex items-center justify-between">
        <Link href="/derma-kit" className="flex items-center">
          <img src="/logo.png" alt="CoolCliq" className="h-20 w-auto object-contain" />
        </Link>

        <div className="hidden sm:flex items-center gap-3">
          <ThemeToggle />
          <Button variant="primary" size="sm" href="/derma-kit/checkout">
            Get Kit — ₹249
          </Button>
        </div>

        {/* Mobile */}
        <div className="sm:hidden flex items-center gap-2">
          <ThemeToggle />
          <Button variant="primary" size="sm" href="/derma-kit/checkout" className="!text-[0.72rem] !px-4 !py-2">
            ₹249
          </Button>
        </div>
      </div>
    </motion.nav>
  )
}
