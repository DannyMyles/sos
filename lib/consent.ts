/**
 * The visitor's cookie choice. The only optional storage on the site is
 * remembering booking details (name/phone) on the device: "accepted" allows
 * it, "rejected" stops it and clears anything saved. No choice yet = not saved.
 */
export type Consent = 'accepted' | 'rejected'

export const CONSENT_KEY = 'soa-cookie-consent'
export const CONSENT_EVENT = 'soa-consent-change'
/** Fired to reopen the cookie banner (e.g. from the footer's "Cookie settings"). */
export const OPEN_CONSENT_EVENT = 'soa-consent-open'

export function getConsent(): Consent | null {
  try {
    const v = window.localStorage.getItem(CONSENT_KEY)
    return v === 'accepted' || v === 'rejected' ? v : null
  } catch {
    return null
  }
}

export function setConsent(value: Consent) {
  try {
    window.localStorage.setItem(CONSENT_KEY, value)
    if (value === 'rejected') window.localStorage.removeItem('soa-contact-details')
  } catch {
    /* storage unavailable */
  }
  window.dispatchEvent(new Event(CONSENT_EVENT))
}
