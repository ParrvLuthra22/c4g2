/**
 * POST /api/derma-kit/payment/webhook
 *
 * PhonePe's server-to-server callback.
 *
 * Headers expected:
 *   X-VERIFY: sha256(base64Payload + saltKey) + ### + saltIndex
 *
 * Body shape:
 *   { response: "<base64-encoded JSON>" }
 *
 * Behaviour:
 *   - Verify signature; reject if invalid
 *   - Persist raw event for audit
 *   - Update the corresponding Order
 *   - Respond 200 quickly (PhonePe retries on non-200)
 */

import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { verifyWebhookSignature, decodeWebhookPayload } from '@/lib/phonepe'

interface PhonePeWebhookPayload {
  merchantId?: string
  merchantTransactionId?: string
  transactionId?: string
  amount?: number
  state?: 'COMPLETED' | 'FAILED' | 'PENDING' | string
  responseCode?: string
  paymentInstrument?: {
    type?: string
    utr?: string
  }
}

export async function POST(req: NextRequest) {
  try {
    const xVerify = req.headers.get('x-verify') || req.headers.get('X-VERIFY') || ''
    const rawBody = await req.json().catch(() => null) as { response?: string } | null

    if (!rawBody?.response || !xVerify) {
      return NextResponse.json(
        { ok: false, error: 'INVALID_PAYLOAD' },
        { status: 400 }
      )
    }

    // ─── 1. Verify signature ───
    const isValid = verifyWebhookSignature(rawBody.response, xVerify)
    if (!isValid) {
      // Persist invalid attempts for audit
      await prisma.webhookEvent.create({
        data: {
          eventType: 'INVALID_SIGNATURE',
          payload: JSON.stringify(rawBody),
          processed: false,
        },
      })
      return NextResponse.json(
        { ok: false, error: 'INVALID_SIGNATURE' },
        { status: 401 }
      )
    }

    // ─── 2. Decode payload ───
    const decoded = decodeWebhookPayload(rawBody.response) as
      | { data?: PhonePeWebhookPayload; code?: string; message?: string }
      | null

    const data = decoded?.data
    const code = decoded?.code

    // ─── 3. Store webhook event for audit ───
    await prisma.webhookEvent.create({
      data: {
        merchantTransactionId: data?.merchantTransactionId || null,
        eventType: code || 'UNKNOWN',
        payload: JSON.stringify(decoded),
        processed: false,
      },
    })

    // ─── 4. Find and update order ───
    if (!data?.merchantTransactionId) {
      return NextResponse.json({ ok: true, message: 'No txn ID; ignored' })
    }

    const order = await prisma.order.findUnique({
      where: { merchantTransactionId: data.merchantTransactionId },
    })

    if (!order) {
      console.warn('[derma-kit/webhook] Order not found for txn:', data.merchantTransactionId)
      return NextResponse.json({ ok: true, message: 'Order not found' })
    }

    const updates: Record<string, unknown> = {
      rawResponse: JSON.stringify(decoded),
      responseCode: code,
      phonepeTransactionId: data.transactionId,
      paymentInstrument: data.paymentInstrument?.type,
    }

    if (code === 'PAYMENT_SUCCESS' || data.state === 'COMPLETED') {
      // Only flip to SUCCESS once
      if (order.status !== 'SUCCESS') {
        updates.status = 'SUCCESS'
        updates.paidAt = new Date()
        updates.downloadLink = process.env.DOWNLOAD_URL || null
        updates.deliveredAt = new Date()
        // TODO: send delivery email here if SMTP_HOST is configured
      }
    } else if (
      code === 'PAYMENT_ERROR' ||
      code === 'PAYMENT_DECLINED' ||
      data.state === 'FAILED'
    ) {
      if (order.status !== 'FAILED') {
        updates.status = 'FAILED'
      }
    }

    await prisma.order.update({
      where: { id: order.id },
      data: updates,
    })

    return NextResponse.json({ ok: true })
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : 'Unknown error'
    console.error('[derma-kit/payment/webhook] error:', err)
    // Return 200 anyway to prevent endless PhonePe retries on parsing errors
    return NextResponse.json(
      { ok: false, error: 'SERVER_ERROR', message: msg },
      { status: 500 }
    )
  }
}
