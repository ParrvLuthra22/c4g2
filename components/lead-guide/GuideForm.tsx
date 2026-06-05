'use client'

import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

const ease = [0.22, 1, 0.36, 1] as const

function fadeUp(delay = 0, distance = 28) {
  return {
    initial: { opacity: 0, y: distance },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-80px' },
    transition: { duration: 0.8, delay, ease },
  }
}


const trust = ['100% Free', 'Instant Delivery', 'No Spam', 'Made for India']

interface FormData { name: string; clinic: string; phone: string; email: string; city: string }
type FieldKey = keyof FormData

export default function GuideForm() {
  const [form, setForm] = useState<FormData>({ name: '', clinic: '', phone: '', email: '', city: '' })
  const [errors, setErrors] = useState<Partial<Record<FieldKey, boolean>>>({})
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const reduced = useReducedMotion()

  function validate(): boolean {
    const newErrors: Partial<Record<FieldKey, boolean>> = {}
    let valid = true
    ;(['name', 'clinic', 'phone', 'email', 'city'] as FieldKey[]).forEach((k) => {
      if (!form[k].trim()) { newErrors[k] = true; valid = false }
    })
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) { newErrors.email = true; valid = false }
    setErrors(newErrors)
    return valid
  }

  async function handleSubmit() {
    if (!validate()) return
    setLoading(true)
    try {
      await fetch('/api/lead-guide', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, source: 'CoolCliq — 7 Reasons Guide', ts: new Date().toISOString() }),
      })
    } catch { /* continue to success */ }
    setTimeout(() => { setLoading(false); setSuccess(true) }, 1500)
  }

  function clearError(k: FieldKey) { setErrors((p) => ({ ...p, [k]: false })) }

  return (
    <section
      id="form"
      className="relative px-6 pt-24 pb-32 overflow-hidden"
      style={{ background: 'var(--surface)' }}
    >
      {/* Top gradient bar */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, #00b49a 35%, #00d4b6 65%, transparent)' }}
      />

      {/* Subtle dot texture */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: 'radial-gradient(circle, rgba(0,169,143,.025) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      <div className="relative max-w-[1040px] mx-auto z-[1]">

        {/* Section header */}
        <motion.div {...fadeUp(0)} className="text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-5">
            <div className="w-6 h-px bg-teal" />
            <span className="font-sans text-[11px] font-semibold tracking-[0.22em] uppercase text-teal">
              Your Free Guide Awaits
            </span>
            <div className="w-6 h-px bg-teal" />
          </div>
          <h2
            className="font-sans font-bold leading-[1.08] tracking-tight"
            style={{ fontSize: 'clamp(34px,5vw,52px)', letterSpacing: '-0.03em', color: 'var(--tx-primary)' }}
          >
            Fill the form.{' '}
            <span className="font-display italic font-black text-teal">Instantly</span> yours.
          </h2>
          <p
            className="mt-4 font-sans leading-[1.85] mx-auto"
            style={{ fontSize: 'clamp(15px,2vw,16px)', maxWidth: 520, color: 'var(--tx-2)' }}
          >
            Enter your details and we&rsquo;ll send the full 8-page visual guide straight to your inbox — plus a note on which of the 7 reasons is most likely hitting your clinic.
          </p>
        </motion.div>


        {/* Form card */}
        <motion.div {...fadeUp(0.2, 36)} className="max-w-[580px] mx-auto">
          <div
            className="rounded-[24px] overflow-hidden"
            style={{
              background: 'var(--card-bg)',
              border: '1px solid var(--card-border)',
              boxShadow: '0 32px 80px rgba(0,0,0,.10), 0 4px 16px rgba(0,0,0,.05)',
            }}
          >
            {/* Card header — always dark */}
            <div className="relative px-8 pt-7 pb-6 overflow-hidden" style={{ background: '#141412' }}>
              <div
                className="absolute top-0 left-0 right-0 h-[3px]"
                style={{ background: 'linear-gradient(90deg, #00b49a, #00d4b6)' }}
              />
              <div className="font-sans text-[10px] font-bold tracking-[0.2em] uppercase text-teal2 mb-2">
                CoolCliq™ · Free Guide
              </div>
              <div className="font-display text-[22px] font-bold text-white tracking-tight leading-snug mb-1">
                Get The PDF — Free
              </div>
              <div className="font-sans text-[13px] mb-4" style={{ color: 'rgba(255,255,255,.38)' }}>
                Delivered to your inbox in under 2 minutes
              </div>
              <div
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg font-sans text-[11px] font-semibold border"
                style={{ background: 'rgba(232,50,30,.10)', borderColor: 'rgba(232,50,30,.22)', color: '#ff8877' }}
              >
                <span className="w-[5px] h-[5px] rounded-full dot-pulse" style={{ background: '#e8321e' }} />
                847 clinic owners already downloaded this week
              </div>
            </div>

            {/* Form body */}
            <div className="px-8 py-7">
              {success ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
                  className="text-center py-10 px-4"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.6, delay: 0.1, ease: [0.34, 1.56, 0.64, 1] }}
                    className="text-[48px] mb-4"
                  >
                    ✉️
                  </motion.div>
                  <div className="font-display text-[24px] font-bold tracking-tight mb-2" style={{ color: 'var(--tx-primary)' }}>
                    Guide Is On Its Way!
                  </div>
                  <p className="font-sans text-[14.5px] leading-[1.75]" style={{ color: 'var(--tx-2)' }}>
                    Check your inbox — the PDF will arrive within 2 minutes.<br />
                    <strong className="text-teal font-semibold">Also check WhatsApp</strong> for a quick note from us.<br /><br />
                    Talk soon,<br />Team CoolCliq™
                  </p>
                </motion.div>
              ) : (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                    <FormField label="Your Name" error={errors.name}>
                      <Input
                        type="text" placeholder="Dr. Priya Sharma" autoComplete="name"
                        value={form.name} error={errors.name}
                        onChange={(v) => { setForm((p) => ({ ...p, name: v })); clearError('name') }}
                      />
                    </FormField>
                    <FormField label="Clinic Name" error={errors.clinic}>
                      <Input
                        type="text" placeholder="Sharma Skin Clinic"
                        value={form.clinic} error={errors.clinic}
                        onChange={(v) => { setForm((p) => ({ ...p, clinic: v })); clearError('clinic') }}
                      />
                    </FormField>
                  </div>

                  <FormField label="WhatsApp Number" error={errors.phone} className="mb-4">
                    <Input
                      type="tel" placeholder="+91 98765 43210" autoComplete="tel"
                      value={form.phone} error={errors.phone}
                      onChange={(v) => { setForm((p) => ({ ...p, phone: v })); clearError('phone') }}
                    />
                  </FormField>

                  <FormField label="Email Address" error={errors.email} className="mb-4">
                    <Input
                      type="email" placeholder="drpriya@example.com" autoComplete="email"
                      value={form.email} error={errors.email}
                      onChange={(v) => { setForm((p) => ({ ...p, email: v })); clearError('email') }}
                    />
                  </FormField>

                  <FormField label="City" error={errors.city} className="mb-6">
                    <Input
                      type="text" placeholder="Mumbai, Delhi, Bangalore…"
                      value={form.city} error={errors.city}
                      onChange={(v) => { setForm((p) => ({ ...p, city: v })); clearError('city') }}
                    />
                  </FormField>

                  <motion.button
                    type="button"
                    onClick={handleSubmit}
                    disabled={loading}
                    className="w-full flex items-center justify-center gap-2.5 text-white font-sans font-semibold rounded-xl border-none cursor-pointer disabled:opacity-70 disabled:pointer-events-none"
                    style={{
                      background: '#00b49a',
                      fontSize: 'clamp(14px,1.8vw,16px)',
                      padding: '16px 24px',
                      boxShadow: '0 6px 24px rgba(0,169,143,.28)',
                    }}
                    whileHover={!loading ? { scale: 1.02, y: -1, boxShadow: '0 10px 32px rgba(0,169,143,.42)' } : undefined}
                    whileTap={!loading ? { scale: 0.98 } : undefined}
                    transition={{ duration: 0.2 }}
                  >
                    {loading ? (
                      <svg className="animate-spin h-[15px] w-[15px]" viewBox="0 0 24 24" fill="none">
                        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeOpacity="0.3" />
                        <path d="M12 2 A10 10 0 0 1 22 12" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                      </svg>
                    ) : (
                      <>
                        Send Me The Free Guide
                        <motion.span
                          animate={{ x: [0, 4, 0] }}
                          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
                        >
                          →
                        </motion.span>
                      </>
                    )}
                  </motion.button>

                  <p className="text-center font-sans text-[11.5px] mt-4 leading-[1.6]" style={{ color: 'var(--tx-3)' }}>
                    No spam. We never share your details. Unsubscribe any time.
                  </p>

                  {/* Trust pills */}
                  <div
                    className="flex flex-wrap justify-center gap-2 mt-5 pt-5"
                    style={{ borderTop: '1px solid var(--card-border)' }}
                  >
                    {trust.map((t) => (
                      <div
                        key={t}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-full font-sans text-[11.5px]"
                        style={{ background: 'var(--surface)', color: 'var(--tx-3)', border: '1px solid var(--card-border)' }}
                      >
                        <span className="w-[5px] h-[5px] rounded-full bg-teal" />
                        {t}
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  )
}

/* ── Sub-components ── */

function FormField({ label, error, children, className = '' }: {
  label: string; error?: boolean; children: React.ReactNode; className?: string
}) {
  return (
    <div className={className}>
      <label
        className="block font-sans text-[11px] font-semibold tracking-[0.08em] uppercase mb-2"
        style={{ color: 'var(--tx-primary)' }}
      >
        {label} <span style={{ color: '#00b49a' }}>*</span>
      </label>
      {children}
    </div>
  )
}

function Input({
  type, placeholder, autoComplete, value, error, onChange,
}: {
  type: string; placeholder: string; autoComplete?: string
  value: string; error?: boolean; onChange: (v: string) => void
}) {
  return (
    <input
      type={type}
      placeholder={placeholder}
      autoComplete={autoComplete}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full px-4 py-3.5 rounded-xl font-sans text-[14.5px] outline-none transition-all duration-200"
      style={{
        border: `1.5px solid ${error ? '#ff3d2e' : 'var(--card-border)'}`,
        background: 'var(--page-bg)',
        color: 'var(--tx-primary)',
      }}
      onFocus={(e) => { e.currentTarget.style.borderColor = '#00b49a'; e.currentTarget.style.boxShadow = '0 0 0 4px rgba(0,169,143,0.09)' }}
      onBlur={(e) => { e.currentTarget.style.borderColor = error ? '#ff3d2e' : 'var(--card-border)'; e.currentTarget.style.boxShadow = 'none' }}
    />
  )
}
