/**
 * GET /api/derma-kit/payment/status?txn=<merchantTransactionId>
 *
 * Used by the /derma-kit/payment/processing page to check whether payment is done.
 * - Calls PhonePe status API
 * - Updates the local Order row if state has changed
 * - Returns simplified status to the client
 */

import { NextRequest, NextResponse } from 'next/server'

import { prisma } from '@/lib/prisma'
import { checkPaymentStatus } from '@/lib/phonepe'

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const txn = searchParams.get('txn')

  if (!txn) {
    return NextResponse.json(
      { ok: false, error: 'MISSING_TXN' },
      { status: 400 }
    )
  }

  try {
    const order = await prisma.order.findUnique({
      where: { merchantTransactionId: txn },
    })

    if (!order) {
      return NextResponse.json(
        { ok: false, error: 'ORDER_NOT_FOUND' },
        { status: 404 }
      )
    }

    // If already terminal, return cached state — no need to hit PhonePe
    if (order.status === 'SUCCESS' || order.status === 'FAILED') {
      return NextResponse.json({
        ok: true,
        status: order.status,
        amount: order.amount,
        merchantTransactionId: order.merchantTransactionId,
        downloadLink: order.status === 'SUCCESS' ? order.downloadLink : undefined,
      })
    }

    // Otherwise, query PhonePe live
    const ppStatus = await checkPaymentStatus(txn)

    let newStatus: string = order.status
    const updates: Record<string, unknown> = {
      rawResponse: JSON.stringify(ppStatus.raw),
      responseCode: ppStatus.code,
    }

    if (ppStatus.status === 'SUCCESS') {
      newStatus = 'SUCCESS'
      updates.status = 'SUCCESS'
      updates.paidAt = new Date()
      updates.phonepeTransactionId = ppStatus.data?.transactionId
      updates.paymentInstrument = ppStatus.data?.paymentInstrument?.type
      updates.downloadLink = process.env.DOWNLOAD_URL || null
      updates.deliveredAt = new Date()
    } else if (ppStatus.status === 'FAILED') {
      newStatus = 'FAILED'
      updates.status = 'FAILED'
    }

    if (newStatus !== order.status || Object.keys(updates).length > 0) {
      await prisma.order.update({
        where: { id: order.id },
        data: updates,
      })
    }

    return NextResponse.json({
      ok: true,
      status: newStatus,
      amount: order.amount,
      merchantTransactionId: order.merchantTransactionId,
      downloadLink: newStatus === 'SUCCESS' ? (updates.downloadLink as string | null) || order.downloadLink : undefined,
    })
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : 'Unknown error'
    console.error('[derma-kit/payment/status] error:', err)
    return NextResponse.json(
      { ok: false, error: 'SERVER_ERROR', message: msg },
      { status: 500 }
    )
  }
}
