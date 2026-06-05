'use client'
import { useSearchParams } from 'next/navigation'
import { Suspense } from 'react'
import Link from 'next/link'

function SuccessInner() {
  const params = useSearchParams()
  const dl = params.get('dl') || ''

  return (
    <div className="min-h-screen bg-dark flex flex-col items-center justify-center px-5 text-center">
      <div className="w-20 h-20 rounded-full bg-teal/20 border-2 border-teal flex items-center justify-center text-[2rem] mb-6">✓</div>
      <div className="font-display text-[0.6rem] tracking-[0.2em] uppercase text-teal2 font-bold mb-3">Payment Successful</div>
      <h1 className="font-display font-extrabold text-white text-[2rem] leading-tight tracking-tight mb-3">
        You&apos;re in! 🎉
      </h1>
      <p className="text-white/50 text-[0.9rem] max-w-[420px] leading-[1.7] mb-8">
        Your Dermatologist Funnel Starter Kit is ready. Download it below and check your email &amp; WhatsApp for the link.
      </p>

      {dl ? (
        <a
          href={dl}
          className="inline-flex items-center gap-2 bg-teal hover:bg-teal2 text-white font-display font-bold text-[0.92rem] px-8 py-4 rounded-lg transition-all hover:shadow-[0_10px_30px_rgba(0,169,143,0.4)] hover:-translate-y-0.5 mb-4"
        >
          ⬇ Download Your Kit
        </a>
      ) : (
        <div className="bg-dark2 border border-white/10 rounded-xl px-6 py-5 mb-4 text-[0.85rem] text-white/60 max-w-[380px]">
          Your download link has been sent to your email and WhatsApp. Check both — it arrives within 2 minutes.
        </div>
      )}

      <p className="text-white/25 text-[0.72rem] mb-8">
        Need help? WhatsApp us at the number in your confirmation email.
      </p>

      <Link href="/derma-kit" className="text-white/35 text-[0.8rem] hover:text-teal2 transition-colors">
        ← Back to home
      </Link>
    </div>
  )
}

export default function SuccessPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-dark" />}>
      <SuccessInner />
    </Suspense>
  )
}
