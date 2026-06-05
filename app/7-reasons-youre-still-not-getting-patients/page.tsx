import type { Metadata } from 'next'
import GuideNavbar from '@/components/lead-guide/GuideNavbar'
import GuideHero from '@/components/lead-guide/GuideHero'
import GuideForm from '@/components/lead-guide/GuideForm'

export const metadata: Metadata = {
  title: '7 Reasons Your Clinic Is Losing Patients After Paying For Ads — CoolCliq',
  description:
    'Free guide for clinic owners — find out exactly why your ads aren\'t bringing patients, and how to fix it.',
  openGraph: {
    title: '7 Reasons Your Clinic Is Losing Patients After Paying For Ads',
    description: 'Free guide for clinic owners — find out exactly why your ads aren\'t bringing patients, and how to fix it.',
    type: 'website',
    locale: 'en_IN',
  },
  robots: { index: true, follow: true },
}

export default function SevenReasonsPage() {
  return (
    <>
      <GuideNavbar />
      <main>
        <GuideHero />
        <GuideForm />
      </main>
    </>
  )
}
