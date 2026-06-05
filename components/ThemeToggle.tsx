'use client'
import { useTheme } from 'next-themes'
import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface Props {
  className?: string
  context?: 'dark' | 'light' | 'auto'
}

export default function ThemeToggle({ className = '', context = 'auto' }: Props) {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])
  if (!mounted) return <div className="w-[52px] h-[28px]" />

  const isDark = theme === 'dark'

  // When context is auto, infer from current theme
  const bg = context === 'dark' || (context === 'auto' && isDark)
    ? 'rgba(255,255,255,0.10)'
    : 'rgba(0,0,0,0.06)'
  const borderColor = context === 'dark' || (context === 'auto' && isDark)
    ? 'rgba(255,255,255,0.15)'
    : 'rgba(0,0,0,0.12)'

  return (
    <motion.button
      onClick={() => {
        document.documentElement.classList.add('theme-transition')
        setTheme(isDark ? 'light' : 'dark')
        setTimeout(() => document.documentElement.classList.remove('theme-transition'), 350)
      }}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDark ? 'Light mode' : 'Dark mode'}
      className={`relative w-[52px] h-[28px] rounded-full flex-shrink-0 cursor-pointer overflow-hidden ${className}`}
      style={{ background: bg, border: `1px solid ${borderColor}` }}
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.96 }}
      transition={{ duration: 0.15 }}
    >
      {/* Tinted track */}
      <motion.div
        className="absolute inset-0.5 rounded-full"
        animate={{ background: isDark ? 'rgba(0,180,154,0.18)' : 'rgba(251,191,36,0.18)' }}
        transition={{ duration: 0.3 }}
      />

      {/* Sliding thumb */}
      <motion.div
        className="absolute top-[4px] w-[20px] h-[20px] rounded-full flex items-center justify-center text-[11px] select-none"
        animate={{ left: isDark ? 4 : 28, background: isDark ? '#00b49a' : '#f59e0b' }}
        transition={{ type: 'spring', stiffness: 500, damping: 32 }}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={isDark ? 'moon' : 'sun'}
            initial={{ opacity: 0, rotate: -30, scale: 0.7 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={{ opacity: 0, rotate: 30, scale: 0.7 }}
            transition={{ duration: 0.18 }}
          >
            {isDark ? '🌙' : '☀️'}
          </motion.span>
        </AnimatePresence>
      </motion.div>
    </motion.button>
  )
}
