import type { Metadata } from 'next'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'

export const metadata: Metadata = {
  title: 'Terms of Service — CoolCliq',
  description: 'Terms governing use of CoolCliq services.',
}

export default function TermsOfService() {
  return (
    <>
      <Navbar />
      <main
        className="relative min-h-screen overflow-hidden"
        style={{ background: 'var(--page-bg)' }}
      >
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
          <div className="pb-8 mb-2" style={{ borderBottom: '1px solid var(--card-border)' }}>
            <div className="inline-flex items-center gap-2 mb-4">
              <div className="w-5 h-px bg-teal" />
              <span className="font-sans text-[11px] font-semibold tracking-[0.2em] uppercase text-teal">Legal</span>
            </div>
            <h1
              className="font-clash font-bold tracking-tight mb-3"
              style={{ fontSize: 'clamp(2.4rem,6vw,3.5rem)', color: 'var(--tx-primary)' }}
            >
              Terms of Service
            </h1>
            <p className="font-sans text-sm" style={{ color: 'var(--tx-3)' }}>Last updated: June 2026</p>
          </div>

          <PS title="Introduction">
            <p className="leading-relaxed">Welcome to CoolCliQ Pvt. Ltd.</p>
            <p className="leading-relaxed">
              By accessing our website or using our services, you agree to comply with these Terms of Service.
            </p>
            <p className="leading-relaxed">
              If you do not agree with these terms, please do not use our website or services.
            </p>
          </PS>

          <PS title="Our Services">
            <p className="mb-4 leading-relaxed">CoolCliQ provides services related to:</p>
            <div className="flex flex-wrap gap-2 mb-4">
              {['AI systems', 'Workflow automation', 'Operational systems', 'Business consulting', 'Technology direction', 'Product launch support', 'Execution systems', 'Operational intelligence', 'Custom business solutions'].map(tag => (
                <Tag key={tag}>{tag}</Tag>
              ))}
            </div>
            <p className="text-sm" style={{ color: 'var(--tx-3)' }}>Services may change, improve, or expand over time.</p>
          </PS>

          <PS title="User Responsibility">
            <p className="mb-4 leading-relaxed">By using our services, you agree:</p>
            <ul className="space-y-2.5">
              {['To provide accurate information', 'Not to misuse our services or website', 'Not to copy, resell, or distribute our work without permission', 'Not to use our services for illegal activities'].map(item => (
                <li key={item} className="flex items-center gap-3" style={{ color: 'var(--tx-primary)' }}>
                  <span className="text-teal font-bold text-sm flex-shrink-0">✓</span> {item}
                </li>
              ))}
            </ul>
          </PS>

          <PS title="Payments">
            <p className="mb-4 leading-relaxed">
              Payments for services, consulting, subscriptions, projects, or digital solutions must be completed as agreed before work begins unless stated otherwise in writing.
            </p>
            <Highlight>
              All payments are non-refundable unless explicitly mentioned otherwise for a specific service or written agreement.
            </Highlight>
          </PS>

          <PS title="Project Timelines">
            <p className="mb-4 leading-relaxed">Project timelines may vary depending on:</p>
            <ul className="space-y-2.5 mb-4">
              {['Project complexity', 'Client communication', 'Approvals', 'Third-party tools or platforms', 'Technical requirements'].map(item => (
                <li key={item} className="flex items-center gap-3">
                  <span className="w-1.5 h-1.5 rounded-full flex-shrink-0 bg-teal opacity-70" />
                  <span style={{ color: 'var(--tx-primary)' }}>{item}</span>
                </li>
              ))}
            </ul>
            <p className="text-sm" style={{ color: 'var(--tx-3)' }}>
              CoolCliQ is not responsible for delays caused by incomplete client information or delayed approvals.
            </p>
          </PS>

          <PS title="Intellectual Property">
            <p className="mb-4 leading-relaxed">
              All strategies, workflows, systems, designs, documents, dashboards, content, and materials created by CoolCliQ remain the intellectual property of CoolCliQ unless transferred through a written agreement.
            </p>
            <Card>
              Clients may not reuse, resell, copy, or distribute our work without permission.
            </Card>
          </PS>

          <PS title="Third-Party Platforms">
            <p className="mb-4 leading-relaxed">
              Some services may involve third-party platforms, software, APIs, hosting providers, payment gateways, or external tools.
            </p>
            <p className="mb-4 leading-relaxed">CoolCliQ is not responsible for:</p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {['Outages', 'Platform policy changes', 'Technical failures', 'Third-party limitations', 'External service disruptions'].map(item => (
                <li key={item} className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: 'rgba(0,180,154,0.4)' }} />
                  {item}
                </li>
              ))}
            </ul>
          </PS>

          <PS title="Limitation of Liability">
            <p className="mb-4 leading-relaxed">CoolCliQ Pvt. Ltd. will not be responsible for:</p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
              {['Indirect losses', 'Business losses', 'Operational disruptions', 'Loss of revenue', 'Data loss', 'Delays caused by external systems'].map(item => (
                <li key={item} className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: 'rgba(0,180,154,0.4)' }} />
                  {item}
                </li>
              ))}
            </ul>
            <p className="text-sm" style={{ color: 'var(--tx-3)' }}>All services are provided on a best-effort basis.</p>
          </PS>

          <PS title="Service Refusal">
            <p className="leading-relaxed">
              CoolCliQ reserves the right to refuse service, cancel projects, terminate access, or discontinue services at any time if necessary.
            </p>
          </PS>

          <PS title="Policy Updates">
            <p className="leading-relaxed">
              These Terms may be updated at any time without prior notice. Updated versions will be available on the website.
            </p>
          </PS>

          <ContactSection />
        </div>
      </main>
      <Footer />
    </>
  )
}

function PS({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="space-y-4">
      <h2 className="font-clash text-[1.35rem] font-semibold" style={{ color: 'var(--tx-primary)' }}>{title}</h2>
      {children}
    </section>
  )
}

function Card({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-xl p-5 leading-relaxed" style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)', color: 'var(--tx-primary)' }}>
      {children}
    </div>
  )
}

function Highlight({ children }: { children: React.ReactNode }) {
  return (
    <p className="rounded-xl p-5 leading-relaxed" style={{ background: 'rgba(0,180,154,0.06)', border: '1px solid rgba(0,180,154,0.18)', color: 'var(--tx-primary)' }}>
      {children}
    </p>
  )
}

function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="px-3 py-1 rounded-full font-sans text-[0.82rem]" style={{ border: '1px solid var(--card-border)', background: 'var(--card-bg)', color: 'var(--tx-2)' }}>
      {children}
    </span>
  )
}

function ContactSection() {
  return (
    <section className="space-y-4 pt-10 mt-6" style={{ borderTop: '1px solid var(--card-border)' }}>
      <h2 className="font-clash text-[1.35rem] font-semibold" style={{ color: 'var(--tx-primary)' }}>Contact</h2>
      <div className="rounded-xl p-6" style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)' }}>
        <p className="mb-1 font-semibold" style={{ color: 'var(--tx-primary)' }}>CoolCliQ Pvt. Ltd.</p>
        <p>Email:{' '}<a href="mailto:grow@coolcliq.in" className="text-teal hover:text-teal2 transition-colors duration-200">grow@coolcliq.in</a></p>
      </div>
    </section>
  )
}
