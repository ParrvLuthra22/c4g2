import Link from 'next/link'

const links = [
  { label: 'Privacy Policy', href: '/privacy' },
  { label: 'Terms of Service', href: '/terms' },
  { label: 'Refund Policy', href: '/refund' },
]

export default function Footer() {
  return (
    <footer style={{ background: 'var(--page-bg)', borderTop: '1px solid var(--section-border)' }}>
      <div className="max-w-[1080px] mx-auto px-5 py-10 flex flex-col sm:flex-row items-center justify-between gap-5">
        <span className="flex items-center">
          <img src="/logo.png" alt="CoolCliq" className="h-16 w-auto" style={{ opacity: 0.55 }} />
        </span>
        <div className="flex items-center gap-6 flex-wrap justify-center">
          {links.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="font-sans text-[0.75rem] transition-colors duration-200 hover:text-teal"
              style={{ color: 'var(--tx-3)' }}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>

      <div style={{ borderTop: '1px solid var(--section-border)' }} className="px-5 py-6">
        <p
          className="max-w-[1080px] mx-auto font-sans text-[0.63rem] leading-[1.8] text-center"
          style={{ color: 'var(--tx-3)', opacity: 0.55 }}
        >
          This site is not a part of Facebook or Facebook Inc. NOT endorsed by Facebook.
          FACEBOOK is a trademark of FACEBOOK, Inc. Results mentioned are from real campaigns.
          Individual results may vary. All prices exclude GST.
          The System™ is a proprietary framework of CoolCliq.
          © 2026 CoolCliq · doctors.coolcliq.com
        </p>
      </div>
    </footer>
  )
}
