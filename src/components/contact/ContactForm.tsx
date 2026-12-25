import { useState, type ChangeEvent, type FormEvent } from 'react'
import { CheckCircle2, AlertCircle } from 'lucide-react'
import { content, site } from '../../lib/config'
import { Button } from '../ui/Button'
import { FormField, fieldClasses } from './FormField'
import { emptyContactValues, validateContact, type ContactErrors, type ContactValues } from './validation'
import { submitContact, type SubmitResult } from './submitContact'

const copy = content.contactForm
const serviceOptions = [...content.services.items.map((item) => item.label), copy.fields.service.otherOption]

type Status = { state: 'idle' | 'submitting' | 'error' } | { state: 'success'; result: SubmitResult }

export function ContactForm() {
  const [values, setValues] = useState<ContactValues>(emptyContactValues)
  const [errors, setErrors] = useState<ContactErrors>({})
  const [status, setStatus] = useState<Status>({ state: 'idle' })

  const update = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = event.target
    const nextValue = type === 'checkbox' ? (event.target as HTMLInputElement).checked : value
    setValues((current) => ({ ...current, [name]: nextValue }))
    if (errors[name as keyof ContactValues]) setErrors((current) => ({ ...current, [name]: undefined }))
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextErrors = validateContact(values)
    setErrors(nextErrors)

    const firstInvalid = Object.keys(nextErrors)[0]
    if (firstInvalid) {
      event.currentTarget.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus()
      return
    }

    setStatus({ state: 'submitting' })
    try {
      const result = await submitContact(values)
      setStatus({ state: 'success', result })
    } catch {
      setStatus({ state: 'error' })
    }
  }

  const reset = () => {
    setValues(emptyContactValues)
    setErrors({})
    setStatus({ state: 'idle' })
  }

  if (status.state === 'success') {
    return (
      <div role="status" className="flex flex-col items-start gap-4 rounded-brand bg-surface-alt p-6">
        <CheckCircle2 className="size-8 text-primary" aria-hidden="true" />
        <div>
          <p className="font-heading text-lg font-bold">{copy.successTitle}</p>
          <p className="mt-1 text-sm leading-relaxed text-text-muted">
            {status.result === 'mailto' ? copy.mailtoSuccessMessage : copy.successMessage}
          </p>
        </div>
        <Button variant="outline" onClick={reset}>
          {copy.resetLabel}
        </Button>
      </div>
    )
  }

  const describedBy = (field: keyof ContactValues) => (errors[field] ? `contact-${field}-error` : undefined)

  return (
    <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <FormField id="contact-name" label={copy.fields.name.label} error={errors.name}>
          <input
            id="contact-name"
            name="name"
            autoComplete="name"
            value={values.name}
            onChange={update}
            placeholder={copy.fields.name.placeholder}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={describedBy('name')}
            className={fieldClasses(Boolean(errors.name))}
          />
        </FormField>
        <FormField id="contact-company" label={copy.fields.company.label}>
          <input
            id="contact-company"
            name="company"
            autoComplete="organization"
            value={values.company}
            onChange={update}
            placeholder={copy.fields.company.placeholder}
            className={fieldClasses(false)}
          />
        </FormField>
        <FormField id="contact-email" label={copy.fields.email.label} error={errors.email}>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={update}
            placeholder={copy.fields.email.placeholder}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={describedBy('email')}
            className={fieldClasses(Boolean(errors.email))}
          />
        </FormField>
        <FormField id="contact-phone" label={copy.fields.phone.label} error={errors.phone}>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={values.phone}
            onChange={update}
            placeholder={copy.fields.phone.placeholder}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={describedBy('phone')}
            className={fieldClasses(Boolean(errors.phone))}
          />
        </FormField>
      </div>

      <FormField id="contact-service" label={copy.fields.service.label} error={errors.service}>
        <select
          id="contact-service"
          name="service"
          value={values.service}
          onChange={update}
          aria-invalid={Boolean(errors.service)}
          aria-describedby={describedBy('service')}
          className={fieldClasses(Boolean(errors.service))}
        >
          <option value="" disabled>
            {copy.fields.service.placeholder}
          </option>
          {serviceOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </FormField>

      <FormField id="contact-message" label={copy.fields.message.label} error={errors.message}>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          value={values.message}
          onChange={update}
          placeholder={copy.fields.message.placeholder}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={describedBy('message')}
          className={`${fieldClasses(Boolean(errors.message))} resize-y`}
        />
      </FormField>

      <div className="flex flex-col gap-1.5">
        <label className="flex items-start gap-3 text-xs leading-relaxed text-text-muted">
          <input
            type="checkbox"
            name="consent"
            checked={values.consent}
            onChange={update}
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={describedBy('consent')}
            className="mt-0.5 size-4 shrink-0 accent-primary"
          />
          <span>
            {copy.fields.consent.label}{' '}
            <a href={site.legal.privacyHref} className="underline underline-offset-2 hover:text-primary">
              {site.legal.privacyLabel}
            </a>
          </span>
        </label>
        {errors.consent && (
          <p id="contact-consent-error" className="text-xs text-red-700">
            {errors.consent}
          </p>
        )}
      </div>

      {status.state === 'error' && (
        <p role="alert" className="flex items-start gap-2 rounded-brand bg-red-50 p-3 text-sm text-red-800">
          <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          {copy.errorMessage}
        </p>
      )}

      <Button type="submit" disabled={status.state === 'submitting'} className="mt-2 w-full sm:w-auto sm:self-start">
        {status.state === 'submitting' ? copy.submittingLabel : copy.submitLabel}
      </Button>
    </form>
  )
}
