'use client'
import { useEffect, useRef } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { Suspense } from 'react'

function ProcessingInner() {
  const router = useRouter()
  const params = useSearchParams()
  const txn = params.get('txn')
  const attempts = useRef(0)

  useEffect(() => {
    if (!txn) { router.replace('/derma-kit/payment/failure?reason=missing_txn'); return }
    const poll = async () => {
      try {
        const res = await fetch(`/api/derma-kit/payment/status?txn=${txn}`)
        const data = await res.json()
        if (data.status === 'SUCCESS') {
          router.replace(`/derma-kit/payment/success?txn=${txn}&dl=${encodeURIComponent(data.downloadLink || '')}`)
          return
        }
        if (data.status === 'FAILED') {
          router.replace(`/derma-kit/payment/failure?txn=${txn}`)
          return
        }
        attempts.current++
        if (attempts.current < 24) setTimeout(poll, 2500)
        else router.replace(`/derma-kit/payment/failure?txn=${txn}&reason=timeout`)
      } catch {
        attempts.current++
        if (attempts.current < 24) setTimeout(poll, 3000)
      }
    }
    const t = setTimeout(poll, 2000)
    return () => clearTimeout(t)
  }, [txn, router])

  return (
    <div className="min-h-screen bg-dark flex flex-col items-center justify-center px-5 text-center">
      <div className="w-16 h-16 rounded-full border-4 border-teal/30 border-t-teal2 animate-spin mb-6" />
      <h1 className="font-display font-bold text-white text-[1.5rem] tracking-tight mb-2">Confirming your payment…</h1>
      <p className="text-white/40 text-[0.85rem]">Please don&apos;t close this tab. This usually takes under 10 seconds.</p>
    </div>
  )
}

export default function ProcessingPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-dark" />}>
      <ProcessingInner />
    </Suspense>
  )
}
