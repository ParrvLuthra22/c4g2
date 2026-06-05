'use client'
import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useTheme } from 'next-themes'
import Button from '@/components/ui/Button'
import Link from 'next/link'
import ThemeToggle from '@/components/ThemeToggle'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  const { resolvedTheme } = useTheme()

  useEffect(() => {
    setMounted(true)
    const handler = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  const isDark = !mounted || resolvedTheme !== 'light'

  const links = [
    { label: 'The System', href: '#system' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'Results', href: '#results' },
  ]

  // Background logic:
  //   not-scrolled → always a dark semi-opaque pill so the logo never disappears
  //   scrolled dark → fully opaque dark
  //   scrolled light → fully opaque white
  const navBg = scrolled
    ? isDark
      ? 'bg-[#111110]/95 backdrop-blur-xl border-b border-white/[0.07] shadow-sm py-3'
      : 'bg-white/96 backdrop-blur-xl border-b border-black/[0.07] shadow-sm py-3'
    : 'bg-[#111110]/60 backdrop-blur-md py-5'

  const linkColor = scrolled
    ? isDark ? 'text-white/65 hover:text-white' : 'text-t2 hover:text-teal'
    : 'text-white/60 hover:text-white'

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-[999] transition-all duration-300 ${navBg}`}
    >
      <div className="max-w-[1080px] mx-auto px-5 flex items-center justify-between">
        {/* Logo */}
        <motion.a href="/" className="flex items-center" whileHover={{ scale: 1.02 }}>
          <img src="/logo.png" alt="CoolCliq" className="h-20 w-auto object-contain" />
        </motion.a>

        {/* Nav Links — Desktop */}
        <div className="hidden md:flex items-center gap-7">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className={`font-sans text-[0.83rem] font-medium transition-colors duration-200 ${linkColor}`}
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* CTAs — Desktop */}
        <div className="hidden sm:flex items-center gap-3">
          <ThemeToggle />
          <Button variant="primary" size="sm" href="#book">
            Book Free Call
          </Button>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-1 text-white"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          <motion.span className="w-5 h-0.5 bg-current block"
            animate={{ rotate: mobileOpen ? 45 : 0, y: mobileOpen ? 6 : 0 }} />
          <motion.span className="w-5 h-0.5 bg-current block"
            animate={{ opacity: mobileOpen ? 0 : 1 }} />
          <motion.span className="w-5 h-0.5 bg-current block"
            animate={{ rotate: mobileOpen ? -45 : 0, y: mobileOpen ? -6 : 0 }} />
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#111110] border-t border-white/[0.06] overflow-hidden"
          >
            <div className="px-5 py-6 flex flex-col gap-5">
              {links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="font-clash text-[1rem] font-semibold text-white/70 hover:text-white transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <div className="flex items-center gap-3">
                <ThemeToggle />
                <Button variant="primary" size="md" href="#book">
                  Book Free Call
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
