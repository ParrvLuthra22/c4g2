import { NextRequest, NextResponse } from 'next/server'
import FormData from 'form-data'
import Mailgun from 'mailgun.js'

export async function POST(req: NextRequest) {
  try {
    const data = await req.json()
    console.log('[lead-guide] new lead:', data)

    console.log('[lead-guide] Mailgun Key loaded:', !!process.env.MAILGUN_API_KEY)

    // Setup Mailgun
    const mailgun = new Mailgun(FormData)
    const mg = mailgun.client({
      username: 'api',
      key: process.env.MAILGUN_API_KEY as string,
      url: 'https://api.mailgun.net',
    })

    const domain = process.env.MAILGUN_DOMAIN || 'mail.coolcliq.in'
    const fromEmail = process.env.MAILGUN_FROM_EMAIL || `Mailgun Sandbox <postmaster@${domain}>`

    console.log('[lead-guide] Sending Mailgun with Config:', {
      domain,
      from: fromEmail,
      keyPrefix: process.env.MAILGUN_API_KEY ? process.env.MAILGUN_API_KEY.substring(0, 5) : 'MISSING',
      url: 'https://api.mailgun.net',
    })

    // Send email using user's template
    const mgResponse = await mg.messages.create(domain, {
      from: fromEmail,
      subject: 'Hello Coolcliq',
      text: 'Congratulations Coolcliq, you just sent an email with Mailgun! You are truly awesome!',
    })

    console.log('[lead-guide] Mailgun response:', mgResponse)

    return NextResponse.json({ ok: true })
  } catch (error) {
    console.error('[lead-guide] Error:', error)
    return NextResponse.json({ ok: false }, { status: 400 })
  }
}
