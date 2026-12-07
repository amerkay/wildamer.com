import type { ClassValue } from 'clsx'
import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// UTM tags let Plentisome's analytics count visits sent from this site
export function plentisomeUrl(path = '/') {
  const url = new URL(path, 'https://plentisome.org')
  url.searchParams.set('utm_source', 'wildamer.com')
  url.searchParams.set('utm_medium', 'referral')
  return url.href
}
