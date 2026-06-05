import { cn } from '@/lib/utils'

interface EyebrowProps {
  children: React.ReactNode
  color?: 'teal' | 'red' | 'teal2'
  className?: string
}

export default function Eyebrow({ children, color = 'teal', className = '' }: EyebrowProps) {
  const colors = {
    teal: 'text-teal',
    red: 'text-danger',
    teal2: 'text-teal2',
  }
  return (
    <p
      className={cn(
        'font-display text-[0.62rem] font-bold tracking-[0.25em] uppercase mb-3.5',
        colors[color],
        className
      )}
    >
      {children}
    </p>
  )
}
