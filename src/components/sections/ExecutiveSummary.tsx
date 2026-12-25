import { Download, Mail } from 'lucide-react'
import { content, site } from '../../lib/config'
import { Container } from '../ui/Container'

const copy = content.summary

export function ExecutiveSummary() {
  const brochure = site.brochure
  const href = brochure.href || `mailto:${site.contact.email}?subject=${encodeURIComponent(brochure.label)}`
  const Icon = brochure.href ? Download : Mail

  return (
    <section aria-labelledby="summary-title" className="bg-surface-alt py-12 md:py-16">
      <Container className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="max-w-xl">
          <h2 id="summary-title" className="text-balance text-2xl font-bold tracking-tight md:text-3xl">
            {copy.title}
          </h2>
          <p className="mt-3 text-pretty text-sm leading-relaxed text-text-muted md:text-base">{copy.description}</p>
        </div>
        <a
          href={href}
          {...(brochure.href ? { download: true } : {})}
          className="group flex items-center gap-4 rounded-brand border border-border bg-surface px-6 py-5 transition-colors hover:border-primary md:min-w-72"
        >
          <Icon className="size-5 text-primary" aria-hidden="true" />
          <span className="flex flex-col">
            <span className="text-sm font-semibold text-text-primary group-hover:text-primary">{brochure.label}</span>
            <span className="eyebrow mt-1 text-[10px] text-text-muted">
              {brochure.href ? brochure.meta : copy.unavailableLabel}
            </span>
          </span>
        </a>
      </Container>
    </section>
  )
}
