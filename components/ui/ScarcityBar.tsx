'use client'
import { motion } from 'framer-motion'

interface ScarcityBarProps {
  filled?: number
  total?: number
  label?: string
  className?: string
}

export default function ScarcityBar({
  filled = 2,
  total = 3,
  label,
  className = '',
}: ScarcityBarProps) {
  return (
    <div className={`flex flex-col items-center gap-3 bg-[rgba(255,61,46,0.1)] border border-[rgba(255,61,46,0.28)] rounded-xl px-6 py-4 text-center ${className}`}>
      {label && (
        <p className="font-clash text-[0.82rem] font-semibold text-[#ff6655]">
          {label}
        </p>
      )}
      <div className="flex gap-2">
        {Array.from({ length: total }).map((_, i) => (
          <motion.div
            key={i}
            className={`h-[7px] w-9 rounded-full ${i < filled ? 'bg-danger slot-pulse' : 'bg-[rgba(255,61,46,0.18)] border border-[rgba(255,61,46,0.3)]'}`}
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.1, ease: 'easeOut' }}
          />
        ))}
      </div>
    </div>
  )
}
