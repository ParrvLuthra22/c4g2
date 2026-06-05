import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Fill Your Skin Clinic — Dermatologist Funnel Kit | CoolCliq',
  description:
    'The complete Dermatologist Funnel Starter Kit — Meta ad scripts, WhatsApp follow-up sequences, CRM setup, receptionist scripts. One-time ₹299. Built for Indian dermatologists.',
  keywords: [
    'dermatologist marketing',
    'skin clinic ads',
    'derma funnel',
    'patient acquisition',
    'medical marketing India',
  ],
  openGraph: {
    title: 'Fill Your Skin Clinic — ₹249 Funnel Kit',
    description: 'Stop paying ₹20,000/month to agencies. Get the complete system for ₹249.',
    type: 'website',
    locale: 'en_IN',
  },
  robots: { index: true, follow: true },
}

export default function DermaKitLayout({
  children,
}: {
  children: React.ReactNode
}) {
  // Inherits fonts from root layout (Fraunces + Geist already loaded globally)
  return <>{children}</>
}
