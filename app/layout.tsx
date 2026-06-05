import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'CoolCliq — The System™ for Healthcare Clinics',
  description: 'Stop running random marketing. Build a complete patient acquisition system for your clinic. AI-powered follow-ups, full ad management, CRM setup, and complete handoff in 90 days.',
  openGraph: {
    title: 'CoolCliq — The System™ for Healthcare Clinics',
    description: 'The complete patient acquisition system. Built once. Yours forever.',
    type: 'website',
  },
}

import ScrollToTop from '@/components/ScrollToTop'
import Providers from '@/components/Providers'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
              new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
              j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
              'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
              })(window,document,'script','dataLayer','GTM-THD28GGF');
            `,
          }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* Collab4Growth fonts */}
        <link
          href="https://api.fontshare.com/v2/css?f[]=clash-display@400,500,600,700&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&display=swap"
          rel="stylesheet"
        />
        {/* DermaKit fonts — Fraunces (editorial display) + Geist (body) */}
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght,SOFT,WONK@9..144,400..800,30..100,0..1&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Geist:wght@300..800&family=Geist+Mono:wght@400..600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">
        <noscript
          dangerouslySetInnerHTML={{
            __html: `<iframe src="https://www.googletagmanager.com/ns.html?id=GTM-THD28GGF" height="0" width="0" style="display:none;visibility:hidden"></iframe>`,
          }}
        />
        <Providers>
          <ScrollToTop />
          {children}
        </Providers>
      </body>
    </html>
  )
}
