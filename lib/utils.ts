import { clsx, type ClassValue } from 'clsx'

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs)
}

export function formatINR(paise: number): string {
  const rupees = paise / 100
  return `₹${rupees.toLocaleString('en-IN')}`
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

export function isValidIndianPhone(phone: string): boolean {
  // 10-digit Indian mobile, optionally starting with +91/91/0
  const cleaned = phone.replace(/[\s-]/g, '')
  return /^(\+?91|0)?[6-9]\d{9}$/.test(cleaned)
}

export function normalizePhone(phone: string): string {
  const cleaned = phone.replace(/[\s-]/g, '')
  // remove leading +91 / 91 / 0
  return cleaned.replace(/^(\+?91|0)/, '')
}
