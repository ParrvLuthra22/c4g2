import type { Metadata } from 'next'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'

export const metadata: Metadata = {
  title: 'Privacy Policy — CoolCliq',
  description: 'How CoolCliq collects, uses, and protects your personal information.',
}

export default function PrivacyPolicy() {
  return (
    <>
      <Navbar />
      <main
        className="relative min-h-screen overflow-hidden"
        style={{ background: 'var(--page-bg)' }}
      >
        {/* Ambient glow — teal top-left */}
        <div
          className="pointer-events-none absolute top-[-12%] left-[-8%] w-[55%] h-[55%] rounded-full opacity-40"
          style={{ background: 'radial-gradient(ellipse at center, rgba(0,180,154,0.14) 0%, transparent 65%)' }}
        />
        <div
          className="pointer-events-none absolute top-[45%] right-[-10%] w-[40%] h-[60%] rounded-full opacity-30"
          style={{ background: 'radial-gradient(ellipse at center, rgba(0,212,182,0.08) 0%, transparent 65%)' }}
        />

        <div
          className="relative z-10 max-w-3xl mx-auto px-6 pt-36 pb-24 space-y-10"
          style={{ color: 'var(--tx-2)' }}
        >
          {/* Header */}
          <div className="pb-8 mb-2" style={{ borderBottom: '1px solid var(--card-border)' }}>
            <div className="inline-flex items-center gap-2 mb-4">
              <div className="w-5 h-px bg-teal" />
              <span className="font-sans text-[11px] font-semibold tracking-[0.2em] uppercase text-teal">
                Legal
              </span>
            </div>
            <h1
              className="font-clash font-bold tracking-tight mb-3"
              style={{ fontSize: 'clamp(2.4rem,6vw,3.5rem)', color: 'var(--tx-primary)' }}
            >
              Privacy Policy
            </h1>
            <p className="font-sans text-sm" style={{ color: 'var(--tx-3)' }}>Last updated: June 2026</p>
          </div>

          <PolicySection title="Introduction">
            <p className="leading-relaxed">
              CoolCliQ Pvt. Ltd. values your privacy and is committed to protecting your personal information.
              This Privacy Policy explains how we collect, use, and protect information shared through our website, forms, and services.
            </p>
          </PolicySection>

          <PolicySection title="Information We Collect">
            <Card>
              <p className="mb-4 font-medium" style={{ color: 'var(--tx-primary)' }}>We may collect:</p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                {['Name', 'Email address', 'Phone number', 'Company information', 'Business details', 'Payment information', 'Communication records'].map(item => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-teal flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mb-4 font-medium pt-5" style={{ color: 'var(--tx-primary)', borderTop: '1px solid var(--card-border)' }}>
                We may also collect technical information such as:
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {['Browser type', 'Device information', 'IP address', 'Website usage data'].map(item => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: 'rgba(0,180,154,0.4)' }} />
                    {item}
                  </li>
                ))}
              </ul>
            </Card>
          </PolicySection>

          <PolicySection title="How We Use Information">
            <p className="mb-4 leading-relaxed">We use collected information to:</p>
            <ul className="space-y-2.5">
              {['Provide services', 'Improve operations', 'Communicate with users', 'Process payments', 'Provide customer support', 'Improve website experience', 'Share service-related updates'].map(item => (
                <li key={item} className="flex items-center gap-3" style={{ color: 'var(--tx-primary)' }}>
                  <span className="text-teal font-bold text-sm">✓</span> {item}
                </li>
              ))}
            </ul>
          </PolicySection>

          <PolicySection title="Data Protection">
            <Highlight>
              We take reasonable steps to protect your information from unauthorized access, misuse, or disclosure.
              However, no online platform can guarantee complete security.
            </Highlight>
          </PolicySection>

          <PolicySection title="Third-Party Services">
            <p className="mb-4 leading-relaxed">We may use third-party tools and platforms for:</p>
            <div className="flex flex-wrap gap-2 mb-4">
              {['Payments', 'Analytics', 'Communication', 'Automation', 'Hosting'].map(tag => (
                <Tag key={tag}>{tag}</Tag>
              ))}
            </div>
            <p className="text-sm" style={{ color: 'var(--tx-3)' }}>
              These third-party services may collect and process information according to their own privacy policies.
            </p>
          </PolicySection>

          <PolicySection title="Cookies">
            <p className="leading-relaxed">
              Our website may use cookies and analytics tools to improve user experience and understand website performance.
              Users may disable cookies through browser settings if preferred.
            </p>
          </PolicySection>

          <PolicySection title="Information Sharing">
            <p className="mb-4 leading-relaxed">We do not sell personal information to third parties. Information may only be shared:</p>
            <ul className="space-y-2.5">
              {['When required for service delivery', 'With trusted service providers', 'If required by law'].map(item => (
                <li key={item} className="flex items-center gap-3">
                  <span className="w-1.5 h-1.5 rounded-full flex-shrink-0 bg-teal opacity-70" />
                  <span style={{ color: 'var(--tx-primary)' }}>{item}</span>
                </li>
              ))}
            </ul>
          </PolicySection>

          <PolicySection title="User Rights">
            <p className="mb-4 leading-relaxed">Users may request:</p>
            <ul className="space-y-2.5">
              {['Access to personal information', 'Correction of inaccurate information', 'Deletion of personal data where applicable'].map(item => (
                <li key={item} className="flex items-center gap-3">
                  <span className="w-1.5 h-1.5 rounded-full flex-shrink-0 bg-teal opacity-70" />
                  <span style={{ color: 'var(--tx-primary)' }}>{item}</span>
                </li>
              ))}
            </ul>
          </PolicySection>

          <PolicySection title="Policy Updates">
            <p className="leading-relaxed">
              CoolCliQ Pvt. Ltd. may update this Privacy Policy from time to time without prior notice.
              Updated versions will be available on the website.
            </p>
          </PolicySection>

          <ContactSection />
        </div>
      </main>
      <Footer />
    </>
  )
}

/* ── Shared sub-components ── */

function PolicySection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="space-y-4">
      <h2 className="font-clash text-[1.35rem] font-semibold" style={{ color: 'var(--tx-primary)' }}>
        {title}
      </h2>
      {children}
    </section>
  )
}

function Card({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="rounded-2xl p-6"
      style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)' }}
    >
      {children}
    </div>
  )
}

function Highlight({ children }: { children: React.ReactNode }) {
  return (
    <p
      className="rounded-xl p-5 leading-relaxed"
      style={{
        background: 'rgba(0,180,154,0.06)',
        border: '1px solid rgba(0,180,154,0.18)',
        color: 'var(--tx-primary)',
      }}
    >
      {children}
    </p>
  )
}

function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span
      className="px-3 py-1 rounded-full font-sans text-[0.82rem]"
      style={{ border: '1px solid var(--card-border)', background: 'var(--card-bg)', color: 'var(--tx-2)' }}
    >
      {children}
    </span>
  )
}

function ContactSection() {
  return (
    <section className="space-y-4 pt-10 mt-6" style={{ borderTop: '1px solid var(--card-border)' }}>
      <h2 className="font-clash text-[1.35rem] font-semibold" style={{ color: 'var(--tx-primary)' }}>
        Contact
      </h2>
      <div className="rounded-xl p-6" style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)' }}>
        <p className="mb-1 font-semibold" style={{ color: 'var(--tx-primary)' }}>CoolCliQ Pvt. Ltd.</p>
        <p>
          Email:{' '}
          <a href="mailto:grow@coolcliq.in" className="text-teal hover:text-teal2 transition-colors duration-200">
            grow@coolcliq.in
          </a>
        </p>
      </div>
    </section>
  )
}
