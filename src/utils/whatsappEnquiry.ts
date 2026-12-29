
export const WHATSAPP_NUMBER = '919959898895'

export function isValidIndianMobile(phone: string): boolean {
  const cleanedPhone = phone.replace(/[\s()-]/g, '')

  return /^(?:\+?91)?[6-9]\d{9}$/.test(cleanedPhone)
}

export function openWhatsAppEnquiry(message: string): void {
  const url =
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`

  // Open WhatsApp in the current tab.
  // Do not redirect or refresh the website afterwards.
  window.location.assign(url)
}
