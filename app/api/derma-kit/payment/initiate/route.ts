/**
 * POST /api/derma-kit/payment/initiate
 *
 * Body: { name, email, phone, clinicName?, city? }
 *
 * 1. Validate buyer info
 * 2. Create Order row in DB (status=PENDING)
 * 3. Call PhonePe initiatePayment
 * 4. Update order status → INITIATED
 * 5. Return redirect URL to client
 */

import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { prisma } from '@/lib/prisma'
import {
  initiatePayment,
  generateMerchantTransactionId,
  generateMerchantUserId,
} from '@/lib/phonepe'
import { normalizePhone } from '@/lib/utils'

const InitiateSchema = z.object({
  name: z.string().trim().min(2, 'Name is too short').max(80),
  email: z.string().trim().toLowerCase().email('Invalid email'),
  phone: z
    .string()
    .trim()
    .regex(/^(\+?91|0)?[6-9]\d{9}$/, 'Invalid Indian mobile number'),
  clinicName: z.string().trim().max(120).optional().or(z.literal('')),
  city: z.string().trim().max(60).optional().or(z.literal('')),
})

export async function POST(req: NextRequest) {
  try {
    // ─── 1. Parse + validate body ───
    const body = await req.json()
    const parsed = InitiateSchema.safeParse(body)
    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error: 'VALIDATION_ERROR',
          details: parsed.error.flatten(),
        },
        { status: 400 }
      )
    }
    const { name, email, phone, clinicName, city } = parsed.data
    const normalizedPhone = normalizePhone(phone)

    // ─── 2. Build IDs and config ───
    const merchantTransactionId = generateMerchantTransactionId()
    const merchantUserId = generateMerchantUserId()
    const amount = parseInt(process.env.PRODUCT_PRICE_PAISE || '24900', 10)

    const appUrl = process.env.NEXT_PUBLIC_APP_URL?.replace(/\/$/, '') || ''
    if (!appUrl) {
      return NextResponse.json(
        { ok: false, error: 'CONFIG_ERROR', message: 'NEXT_PUBLIC_APP_URL is not set' },
        { status: 500 }
      )
    }

    const redirectUrl = `${appUrl}/derma-kit/payment/processing?txn=${merchantTransactionId}`
    const callbackUrl = `${appUrl}/api/derma-kit/payment/webhook`

    // ─── 3. Create order row (PENDING) ───
    const order = await prisma.order.create({
      data: {
        merchantTransactionId,
        merchantUserId,
        buyerName: name,
        buyerEmail: email,
        buyerPhone: normalizedPhone,
        clinicName: clinicName || null,
        city: city || null,
        amount,
        status: 'PENDING',
      },
    })

    // ─── 4. Call PhonePe initiate ───
    const phonepeResp = await initiatePayment({
      merchantTransactionId,
      merchantUserId,
      amount,
      redirectUrl,
      callbackUrl,
      mobileNumber: normalizedPhone,
    })

    // ─── 5. Update order with PhonePe response ───
    if (!phonepeResp.success || !phonepeResp.redirectUrl) {
      await prisma.order.update({
        where: { id: order.id },
        data: {
          status: 'FAILED',
          rawResponse: JSON.stringify(phonepeResp.raw),
          responseCode: phonepeResp.code,
        },
      })
      return NextResponse.json(
        {
          ok: false,
          error: 'PHONEPE_ERROR',
          code: phonepeResp.code,
          message: phonepeResp.message || 'Payment initiation failed',
        },
        { status: 502 }
      )
    }

    await prisma.order.update({
      where: { id: order.id },
      data: {
        status: 'INITIATED',
        rawResponse: JSON.stringify(phonepeResp.raw),
        responseCode: phonepeResp.code,
      },
    })

    return NextResponse.json({
      ok: true,
      merchantTransactionId,
      redirectUrl: phonepeResp.redirectUrl,
    })
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : 'Unknown error'
    console.error('[derma-kit/payment/initiate] error:', err)
    return NextResponse.json(
      { ok: false, error: 'SERVER_ERROR', message: msg },
      { status: 500 }
    )
  }
}
