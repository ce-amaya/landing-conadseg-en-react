import { content } from '../../lib/config'

export type ContactValues = {
  name: string
  company: string
  email: string
  phone: string
  service: string
  message: string
  consent: boolean
}

export type ContactErrors = Partial<Record<keyof ContactValues, string>>

export const emptyContactValues: ContactValues = {
  name: '',
  company: '',
  email: '',
  phone: '',
  service: '',
  message: '',
  consent: false,
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE_PATTERN = /^[+\d][\d\s()-]{6,19}$/

export function validateContact(values: ContactValues): ContactErrors {
  const messages = content.contactForm.errors
  const errors: ContactErrors = {}

  if (!values.name.trim()) errors.name = messages.required
  if (!values.email.trim()) errors.email = messages.required
  else if (!EMAIL_PATTERN.test(values.email.trim())) errors.email = messages.email
  if (values.phone.trim() && !PHONE_PATTERN.test(values.phone.trim())) errors.phone = messages.phone
  if (!values.service) errors.service = messages.required
  if (values.message.trim().length < 10) errors.message = values.message.trim() ? messages.messageLength : messages.required
  if (!values.consent) errors.consent = messages.consent

  return errors
}
