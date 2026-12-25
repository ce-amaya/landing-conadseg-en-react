import { ArrowRight } from 'lucide-react'
import { content } from '../../lib/config'
import { Container } from '../ui/Container'
import { useContactModal } from '../contact/ContactModalProvider'

const copy = content.services

export function Services() {
  const { openContact } = useContactModal()

  return (
    <section id="servicios" aria-labelledby="services-title" className="bg-surface py-16 md:py-24">
      <Container>
        <h2 id="services-title" className="text-balance text-3xl font-bold tracking-tight md:text-4xl">
          {copy.title}
        </h2>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {copy.items.map((item) => (
            <li
              key={item.label}
              className="group flex flex-col gap-5 rounded-brand border border-border bg-surface p-6 transition-colors hover:border-primary"
            >
              <h3 className="self-start rounded-brand bg-dark-section px-3 py-2 font-heading text-xs font-bold uppercase leading-snug tracking-[0.08em] text-text-on-dark transition-colors group-hover:bg-primary">
                {item.label}
              </h3>
              <p className="flex-1 text-sm leading-relaxed text-text-muted">{item.description}</p>
              <button
                type="button"
                onClick={openContact}
                className="inline-flex items-center gap-1 self-start border-b border-primary pb-1 text-xs font-semibold text-text-primary transition-colors hover:text-primary"
              >
                {copy.linkLabel}
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
