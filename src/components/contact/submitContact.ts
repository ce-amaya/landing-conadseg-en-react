import { site } from '../../lib/config'
import type { ContactValues } from './validation'

export type SubmitResult = 'sent' | 'mailto'

/**
 * Sends the form to `site.contactForm.endpoint` (e.g. Formspree, a serverless function) when configured.
 * Without an endpoint it falls back to opening the visitor's mail client addressed to `site.contact.email`.
 */
export async function submitContact(values: ContactValues): Promise<SubmitResult> {
  const { endpoint, subjectPrefix } = site.contactForm

  if (endpoint) {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(values),
    })
    if (!response.ok) throw new Error(`Contact endpoint responded with ${response.status}`)
    return 'sent'
  }

  const subject = `${subjectPrefix} · ${values.service}`
  const body = [
    `Nombre: ${values.name}`,
    `Empresa: ${values.company || '—'}`,
    `Correo: ${values.email}`,
    `Teléfono: ${values.phone || '—'}`,
    `Servicio: ${values.service}`,
    '',
    values.message,
  ].join('\n')

  window.location.href = `mailto:${site.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  return 'mailto'
}
