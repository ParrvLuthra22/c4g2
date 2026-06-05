'use client'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import Link from 'next/link'

interface ButtonProps {
  children: React.ReactNode
  variant?: 'primary' | 'dark' | 'outline' | 'red' | 'white'
  size?: 'sm' | 'md' | 'lg'
  href?: string
  onClick?: () => void
  className?: string
  fullWidth?: boolean
  loading?: boolean
  disabled?: boolean
  breathing?: boolean
  type?: 'button' | 'submit'
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  href,
  onClick,
  className = '',
  fullWidth = false,
  loading = false,
  disabled = false,
  breathing = false,
  type = 'button',
}: ButtonProps) {
  const base = cn(
    'inline-flex items-center justify-center gap-2.5 font-display font-semibold rounded-lg transition-all duration-200 select-none relative btn-glow',
    {
      'w-full': fullWidth,
      'text-[0.78rem] px-5 py-3': size === 'sm',
      'text-[0.85rem] px-7 py-3.5': size === 'md',
      'text-[0.95rem] px-9 py-4': size === 'lg',
    },
    {
      'bg-teal text-white hover:bg-teal2 hover:shadow-[0_10px_30px_rgba(0,169,143,0.4)] hover:-translate-y-0.5': variant === 'primary',
      'bg-ink text-white hover:bg-ink2 hover:-translate-y-0.5': variant === 'dark',
      'bg-transparent text-white border-2 border-white/25 hover:border-teal2 hover:text-teal2': variant === 'outline',
      'bg-danger text-white hover:bg-danger2 hover:shadow-[0_10px_30px_rgba(232,50,30,0.4)] hover:-translate-y-0.5': variant === 'red',
      'bg-white text-ink hover:bg-off hover:-translate-y-0.5 hover:shadow-lg': variant === 'white',
    },
    breathing && 'breathe',
    disabled && 'opacity-50 cursor-not-allowed pointer-events-none',
    className
  )

  const content = (
    <>
      {loading ? (
        <span className="flex items-center gap-2">
          <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeOpacity="0.3" />
            <path d="M12 2 A10 10 0 0 1 22 12" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
          </svg>
          Processing…
        </span>
      ) : (
        <>
          {children}
          <motion.span className="inline-block" whileHover={{ x: 4 }} transition={{ duration: 0.2 }}>
            →
          </motion.span>
        </>
      )}
    </>
  )

  if (href) {
    return (
      <Link href={href} className={base}>
        {content}
      </Link>
    )
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={base}
      whileHover={!disabled && !loading ? { scale: 1.01 } : undefined}
      whileTap={!disabled && !loading ? { scale: 0.98 } : undefined}
    >
      {content}
    </motion.button>
  )
}
