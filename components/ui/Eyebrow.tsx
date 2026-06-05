import clsx from 'clsx'

interface EyebrowProps {
  children: React.ReactNode
  light?: boolean
  className?: string
}

export default function Eyebrow({ children, light = false, className = '' }: EyebrowProps) {
  return (
    <p className={clsx(
      'font-clash text-[0.6rem] font-bold tracking-[3px] uppercase mb-3.5',
      light ? 'text-teal' : 'text-teal2',
      className
    )}>
      {children}
    </p>
  )
}
