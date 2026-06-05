'use client'
import { motion } from 'framer-motion'

interface ScarcitySlotsProps {
  gone?: number
  total?: number
  size?: 'sm' | 'md'
  className?: string
}

export default function ScarcitySlots({
  gone = 2,
  total = 5,
  size = 'md',
  className = '',
}: ScarcitySlotsProps) {
  return (
    <div className={`flex gap-2 ${className}`}>
      {Array.from({ length: total }).map((_, i) => (
        <motion.div
          key={i}
          className={`rounded-full ${
            size === 'sm' ? 'h-1.5 w-7' : 'h-[7px] w-9'
          } ${
            i < gone
              ? 'bg-danger slot-pulse'
              : 'bg-[rgba(232,50,30,0.18)] border border-[rgba(232,50,30,0.3)]'
          }`}
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: i * 0.08, ease: 'easeOut' }}
        />
      ))}
    </div>
  )
}
