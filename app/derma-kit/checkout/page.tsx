'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function CheckoutPage() {
  const router = useRouter()
  const [form, setForm] = useState({ name: '', email: '', phone: '', clinicName: '', city: '' })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [loading, setLoading] = useState(false)
  const [serverError, setServerError] = useState('')

  const validate = () => {
    const e: Record<string, string> = {}
    if (!form.name.trim() || form.name.trim().length < 2) e.name = 'Enter your full name'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Enter a valid email'
    if (!/^(\+?91|0)?[6-9]\d{9}$/.test(form.phone.replace(/\s/g, ''))) e.phone = 'Enter a valid 10-digit mobile number'
    return e
  }

  const handleSubmit = async () => {
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length) return
    setLoading(true)
    setServerError('')
    try {
      const res = await fetch('/api/derma-kit/payment/initiate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json()
      if (!data.ok) throw new Error(data.message || 'Payment initiation failed')
      window.location.href = data.redirectUrl
    } catch (err: unknown) {
      setServerError(err instanceof Error ? err.message : 'Something went wrong. Please try again.')
      setLoading(false)
    }
  }

  const f = (k: keyof typeof form) => ({
    value: form[k],
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => setForm(p => ({ ...p, [k]: e.target.value })),
    onBlur: () => setErrors(p => ({ ...p, [k]: '' })),
  })

  const inputCls = (k: string) =>
    `w-full bg-dark3 border rounded-lg px-4 py-3 text-white text-[0.9rem] outline-none transition-all placeholder:text-white/25 focus:border-teal2 ${errors[k] ? 'border-danger' : 'border-white/10'}`

  return (
    <div className="min-h-screen bg-dark flex flex-col items-center justify-center px-5 py-20">
      <div className="w-full max-w-[480px]">
        <Link href="/derma-kit" className="font-display font-extrabold text-white/60 text-[1rem] hover:text-teal2 transition-colors block mb-8">
          ← CoolCliq
        </Link>

        <div className="bg-dark2 border border-white/[0.08] rounded-2xl p-7 sm:p-9">
          <div className="mb-6">
            <p className="font-display text-[0.6rem] tracking-[0.2em] uppercase text-teal2 font-bold mb-2">Secure Checkout</p>
            <h1 className="font-display font-extrabold text-white text-[1.6rem] leading-tight tracking-[-0.03em]">
              Get Instant Access
            </h1>
            <p className="text-white/40 text-[0.82rem] mt-1">Dermatologist Funnel Starter Kit · ₹249</p>
          </div>

          <div className="flex flex-col gap-4">
            <div>
              <label className="font-display text-[0.7rem] font-semibold tracking-[0.1em] uppercase text-white/50 block mb-1.5">Full Name *</label>
              <input {...f('name')} placeholder="Dr. Priya Sharma" className={inputCls('name')} />
              {errors.name && <p className="text-danger text-[0.72rem] mt-1">{errors.name}</p>}
            </div>
            <div>
              <label className="font-display text-[0.7rem] font-semibold tracking-[0.1em] uppercase text-white/50 block mb-1.5">Email *</label>
              <input {...f('email')} type="email" placeholder="doctor@clinic.com" className={inputCls('email')} />
              {errors.email && <p className="text-danger text-[0.72rem] mt-1">{errors.email}</p>}
            </div>
            <div>
              <label className="font-display text-[0.7rem] font-semibold tracking-[0.1em] uppercase text-white/50 block mb-1.5">WhatsApp / Mobile *</label>
              <input {...f('phone')} type="tel" placeholder="9876543210" className={inputCls('phone')} />
              {errors.phone && <p className="text-danger text-[0.72rem] mt-1">{errors.phone}</p>}
              <p className="text-white/25 text-[0.68rem] mt-1">Download link will be sent here too.</p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="font-display text-[0.7rem] font-semibold tracking-[0.1em] uppercase text-white/50 block mb-1.5">Clinic Name</label>
                <input {...f('clinicName')} placeholder="Optional" className={inputCls('clinicName')} />
              </div>
              <div>
                <label className="font-display text-[0.7rem] font-semibold tracking-[0.1em] uppercase text-white/50 block mb-1.5">City</label>
                <input {...f('city')} placeholder="Optional" className={inputCls('city')} />
              </div>
            </div>
          </div>

          {serverError && (
            <div className="mt-4 bg-[rgba(232,50,30,0.12)] border border-[rgba(232,50,30,0.3)] rounded-lg px-4 py-3 text-danger text-[0.82rem]">
              {serverError}
            </div>
          )}

          <button
            onClick={handleSubmit}
            disabled={loading}
            className={`mt-6 w-full bg-teal hover:bg-teal2 text-white font-display font-bold text-[0.92rem] py-4 rounded-lg transition-all duration-200 hover:shadow-[0_10px_30px_rgba(0,169,143,0.4)] hover:-translate-y-0.5 ${loading ? 'opacity-60 cursor-not-allowed' : ''}`}
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeOpacity="0.3" />
                  <path d="M12 2 A10 10 0 0 1 22 12" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                </svg>
                Redirecting to PhonePe…
              </span>
            ) : (
              'Pay ₹249 Securely →'
            )}
          </button>

          <div className="mt-4 flex flex-wrap justify-center gap-3 text-[0.65rem] text-white/25">
            <span>🔒 PhonePe Secure</span>
            <span>⚡ Instant Delivery</span>
            <span>🛡️ 30-Day Guarantee</span>
          </div>
        </div>
      </div>
    </div>
  )
}
