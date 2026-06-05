'use client'
import Link from 'next/link'

export default function FailurePage() {
  return (
    <div className="min-h-screen bg-dark flex flex-col items-center justify-center px-5 text-center">
      <div className="w-20 h-20 rounded-full bg-danger/10 border-2 border-danger flex items-center justify-center text-[2rem] mb-6">✕</div>
      <div className="font-display text-[0.6rem] tracking-[0.2em] uppercase text-danger font-bold mb-3">Payment Failed</div>
      <h1 className="font-display font-extrabold text-white text-[2rem] leading-tight tracking-tight mb-3">
        Something went wrong
      </h1>
      <p className="text-white/50 text-[0.9rem] max-w-[400px] leading-[1.7] mb-8">
        Your payment was not completed. No amount has been charged. You can try again — it usually works on the next attempt.
      </p>
      <Link
        href="/derma-kit/checkout"
        className="inline-flex items-center gap-2 bg-teal hover:bg-teal2 text-white font-display font-bold text-[0.92rem] px-8 py-4 rounded-lg transition-all hover:shadow-[0_10px_30px_rgba(0,169,143,0.4)] hover:-translate-y-0.5 mb-4"
      >
        Try Again →
      </Link>
      <Link href="/derma-kit" className="text-white/35 text-[0.8rem] hover:text-teal2 transition-colors block mt-4">
        ← Back to home
      </Link>
    </div>
  )
}
