import Link from 'next/link'

const links = [
  { label: 'Privacy Policy', href: '/privacy' },
  { label: 'Terms of Service', href: '/terms' },
  { label: 'Refund Policy', href: '/refund' }
]

export default function Footer() {
  return (
    <footer className="bg-dark border-t border-white/[0.06] px-5 pt-12 pb-8">
      <div className="max-w-[1080px] mx-auto flex flex-col sm:flex-row sm:justify-between sm:items-center gap-5">
        <Link href="/derma-kit" className="flex items-center">
          <img src="/logo.png" alt="CoolCliq" className="h-16 w-auto opacity-45 grayscale mix-blend-screen" />
        </Link>
        <nav className="flex flex-wrap gap-6">
          {links.map((l) => (
            <Link
              key={l.label}
              href={l.href}
              className="text-[0.78rem] text-white/30 hover:text-teal2 transition-colors"
            >
              {l.label}
            </Link>
          ))}
        </nav>
      </div>

      <p className="max-w-[1080px] mx-auto mt-8 text-[0.6rem] text-white/16 leading-[1.75]">
        © 2026 CoolCliq Solutions · clinics.coolcliqsolutions.com/dermatologist · This is a digital product.
        Results mentioned are from real campaigns. Individual results vary based on implementation, budget, and market.
        Money-back guarantee valid for 30 days after purchase upon showing implementation proof.
        This site is not affiliated with Meta or Google.
      </p>
    </footer>
  )
}
