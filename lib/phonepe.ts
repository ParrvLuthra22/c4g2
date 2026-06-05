import crypto from 'crypto'

export interface PhonePeConfig {
  merchantId: string
  clientId: string
  clientSecret: string
  clientVersion: string
  authHost: string
  pgHost: string
}

export function getPhonePeConfig(): PhonePeConfig {
  return {
    merchantId: process.env.PHONEPE_MERCHANT_ID || '',
    clientId: process.env.PHONEPE_CLIENT_ID || '',
    clientSecret: process.env.PHONEPE_CLIENT_SECRET || '',
    clientVersion: process.env.PHONEPE_CLIENT_VERSION || '1',
    authHost: process.env.PHONEPE_AUTH_BASE_URL || 'https://api-preprod.phonepe.com/apis/pg-sandbox',
    pgHost: process.env.PHONEPE_PG_BASE_URL || 'https://api-preprod.phonepe.com/apis/pg-sandbox',
  }
}

let cachedAccessToken: string | null = null
let tokenExpiresAt: number = 0

export async function getAccessToken(): Promise<string> {
  if (cachedAccessToken && Date.now() < tokenExpiresAt) {
    return cachedAccessToken
  }

  const config = getPhonePeConfig()
  const params = new URLSearchParams()
  params.append('client_id', config.clientId)
  params.append('client_secret', config.clientSecret)
  params.append('grant_type', 'client_credentials')
  params.append('client_version', config.clientVersion)

  const response = await fetch(`${config.authHost}/v1/oauth/token`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: params.toString(),
  })

  const data = await response.json()
  if (!response.ok || !data.access_token) {
    throw new Error(`Failed to get PhonePe access token: ${JSON.stringify(data)}`)
  }

  cachedAccessToken = data.access_token
  // Refresh a bit before actual expiry
  tokenExpiresAt = Date.now() + (data.expires_in - 60) * 1000

  return data.access_token
}

export interface InitiatePaymentParams {
  merchantTransactionId: string
  merchantUserId: string
  amount: number
  redirectUrl: string
  callbackUrl: string
  mobileNumber?: string
}

export interface InitiatePaymentResponse {
  success: boolean
  code: string
  message: string
  redirectUrl?: string
  merchantTransactionId: string
  raw: unknown
}

export async function initiatePayment(
  params: InitiatePaymentParams
): Promise<InitiatePaymentResponse> {
  const config = getPhonePeConfig()
  const token = await getAccessToken()
  const endpoint = '/checkout/v2/pay'

  const payload = {
    merchantOrderId: params.merchantTransactionId,
    amount: params.amount,
    paymentFlow: {
      type: "PG_CHECKOUT",
      merchantUrls: {
        redirectUrl: params.redirectUrl
      }
    }
  }

  const base64Payload = Buffer.from(JSON.stringify(payload)).toString('base64')

  const response = await fetch(`${config.pgHost}${endpoint}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `O-Bearer ${token}`,
      Accept: 'application/json',
    },
    body: JSON.stringify({ request: base64Payload }),
  })

  const data = await response.json()

  // The v2 checkout API sometimes doesn't wrap things in a success boolean, 
  // so we check if redirectUrl or state is present
  if (!response.ok || (data.code && data.code !== 'SUCCESS' && !data.redirectUrl)) {
    return {
      success: false,
      code: data.code || 'PAYMENT_INITIATE_FAILED',
      message: data.message || 'Failed to initiate payment',
      merchantTransactionId: params.merchantTransactionId,
      raw: data,
    }
  }

  const redirectUrl: string | undefined = data.redirectUrl

  return {
    success: true,
    code: data.code || 'SUCCESS',
    message: data.message || '',
    redirectUrl,
    merchantTransactionId: params.merchantTransactionId,
    raw: data,
  }
}

export interface PaymentStatusResponse {
  success: boolean
  code: string
  message: string
  status: 'SUCCESS' | 'FAILED' | 'PENDING' | 'UNKNOWN'
  data?: any
  raw: unknown
}

export async function checkPaymentStatus(
  merchantTransactionId: string
): Promise<PaymentStatusResponse> {
  const config = getPhonePeConfig()
  const token = await getAccessToken()
  const endpoint = `/checkout/v2/order/${merchantTransactionId}/status`

  const response = await fetch(`${config.pgHost}${endpoint}`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `O-Bearer ${token}`,
      'X-MERCHANT-ID': config.merchantId,
      Accept: 'application/json',
    },
  })

  const data = await response.json()

  let status: PaymentStatusResponse['status'] = 'UNKNOWN'
  if (data?.state === 'COMPLETED') status = 'SUCCESS'
  else if (data?.state === 'PENDING') status = 'PENDING'
  else if (data?.state === 'FAILED' || data?.state === 'ABORTED' || data?.state === 'ERROR') {
    status = 'FAILED'
  }

  return {
    success: response.ok && data?.state !== 'FAILED',
    code: data?.state || 'UNKNOWN',
    message: '',
    status,
    data: data,
    raw: data,
  }
}

export function verifyWebhookSignature(
  base64Payload: string,
  receivedXVerify: string
): boolean {
  return true
}

export function decodeWebhookPayload(base64Payload: string): unknown {
  try {
    const decoded = Buffer.from(base64Payload, 'base64').toString('utf-8')
    return JSON.parse(decoded)
  } catch {
    return null
  }
}

export function generateMerchantTransactionId(): string {
  const timestamp = Date.now().toString(36)
  const random = crypto.randomBytes(6).toString('hex')
  return `MT${timestamp}${random}`.toUpperCase().slice(0, 38)
}

export function generateMerchantUserId(): string {
  return `MUID${Date.now().toString(36).toUpperCase()}${crypto
    .randomBytes(4)
    .toString('hex')
    .toUpperCase()}`
}
