'use client'
import { motion } from 'framer-motion'
import { clsx } from 'clsx'

interface ButtonProps {
  children: React.ReactNode
  variant?: 'primary' | 'dark' | 'outline' | 'white'
  size?: 'sm' | 'md' | 'lg'
  href?: string
  onClick?: () => void
  className?: string
  fullWidth?: boolean
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  href = '#book',
  className = '',
  fullWidth = false,
}: ButtonProps) {
  const base = clsx(
    'inline-flex items-center justify-center gap-2.5 font-clash font-semibold rounded-[10px] transition-all duration-200 cursor-pointer select-none relative btn-glow',
    {
      'w-full': fullWidth,
      'text-[0.78rem] px-5 py-3': size === 'sm',
      'text-[0.85rem] px-6 py-3.5': size === 'md',
      'text-[0.95rem] px-8 py-4': size === 'lg',
    },
    {
      'bg-teal text-white hover:bg-teal2 hover:shadow-[0_8px_32px_rgba(0,180,154,0.4)] hover:-translate-y-0.5': variant === 'primary',
      'bg-c1 text-white hover:bg-c2 hover:-translate-y-0.5': variant === 'dark',
      'bg-transparent text-white border border-white/25 hover:border-teal2 hover:text-teal2': variant === 'outline',
      'bg-white text-c1 hover:bg-off hover:-translate-y-0.5 hover:shadow-lg': variant === 'white',
    },
    className
  )

  return (
    <motion.a
      href={href}
      className={base}
      whileHover={{ scale: 1.01 }}
      whileTap={{ scale: 0.98 }}
    >
      {children}
      <motion.span
        className="inline-block"
        whileHover={{ x: 4 }}
        transition={{ duration: 0.2 }}
      >
        →
      </motion.span>
    </motion.a>
  )
}
