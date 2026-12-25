import { type MouseEvent, type Ref } from 'react'
import { X } from 'lucide-react'
import { content } from '../../lib/config'
import { ContactForm } from './ContactForm'

const copy = content.contactForm

export function ContactModal({ ref }: { ref: Ref<HTMLDialogElement> }) {
  const closeOnBackdrop = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget) event.currentTarget.close()
  }

  return (
    <dialog
      ref={ref}
      aria-labelledby="contact-modal-title"
      onClick={closeOnBackdrop}
      className="m-auto w-[calc(100%-2rem)] max-w-xl rounded-brand bg-surface p-0 text-text-primary shadow-2xl"
    >
      <div className="max-h-[90vh] overflow-y-auto p-6 md:p-8">
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            <h2 id="contact-modal-title" className="text-balance text-2xl font-bold tracking-tight">
              {copy.title}
            </h2>
            <p className="mt-2 text-pretty text-sm leading-relaxed text-text-muted">{copy.description}</p>
          </div>
          <form method="dialog">
            <button
              type="submit"
              className="rounded-brand p-2 text-text-muted transition-colors hover:bg-surface-alt hover:text-text-primary"
            >
              <X className="size-5" aria-hidden="true" />
              <span className="sr-only">{copy.closeLabel}</span>
            </button>
          </form>
        </div>
        <ContactForm />
      </div>
    </dialog>
  )
}
