import type { Metadata } from 'next'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'

export const metadata: Metadata = {
  title: 'Refund Policy — CoolCliq',
  description: 'CoolCliq refund and cancellation policy.',
}

export default function RefundPolicy() {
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
              Refund Policy
            </h1>
            <p className="font-sans text-sm" style={{ color: 'var(--tx-3)' }}>Last updated: June 2026</p>
          </div>

          <PS title="General Policy">
            <p className="leading-relaxed">
              At CoolCliQ Pvt. Ltd., we focus on delivering customized business solutions, AI systems, workflow automation, operational systems, technology direction, and consulting services.
            </p>
            <Card>
              Due to the nature of digital services and customized work, all payments made are non-refundable unless explicitly mentioned otherwise for a specific service or written agreement.
            </Card>
          </PS>

          <PS title="Eligibility For Refund">
            <p className="mb-4 leading-relaxed">Refunds may only be considered if:</p>
            <ul className="space-y-2.5 mb-4">
              {['Payment was made incorrectly', 'Duplicate payment was charged', 'Service was not started by our team'].map(item => (
                <li key={item} className="flex items-center gap-3">
                  <span className="w-1.5 h-1.5 rounded-full flex-shrink-0 bg-teal opacity-70" />
                  <span style={{ color: 'var(--tx-primary)' }}>{item}</span>
                </li>
              ))}
            </ul>
            <p className="text-sm" style={{ color: 'var(--tx-3)' }}>Any approved refund will be processed within 7–14 business days.</p>
          </PS>

          <PS title="Non-Refundable Services">
            <p className="mb-4 leading-relaxed">The following services are generally non-refundable:</p>
            <div className="flex flex-wrap gap-2">
              {['Consulting sessions', 'Strategy work', 'AI systems setup', 'Workflow automation', 'Operational systems', 'Product launch services', 'Custom solutions', 'Digital deliverables', 'Setup and implementation services'].map(tag => (
                <Tag key={tag}>{tag}</Tag>
              ))}
            </div>
          </PS>

          <PS title="Project Delays">
            <p className="mb-4 leading-relaxed">Refunds will not be provided for delays caused by:</p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {['Delayed client communication', 'Pending approvals', 'Incomplete information', 'Third-party platform issues', 'Technical limitations outside our control'].map(item => (
                <li key={item} className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: 'rgba(255,61,46,0.5)' }} />
                  {item}
                </li>
              ))}
            </ul>
          </PS>

          <PS title="Cancellation">
            <p className="leading-relaxed">
              Clients may cancel future services at any time. However, work already completed or currently in progress will not be refunded.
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
    <div className="rounded-xl p-5 mt-2 leading-relaxed" style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)', color: 'var(--tx-primary)' }}>
      {children}
    </div>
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
