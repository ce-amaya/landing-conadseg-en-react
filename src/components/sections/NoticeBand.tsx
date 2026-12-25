import { ArrowRight } from 'lucide-react'
import { content } from '../../lib/config'
import { Container } from '../ui/Container'

const copy = content.notice

export function NoticeBand() {
  return (
    <aside aria-label={copy.label} className="border-y border-border bg-surface-alt">
      <Container className="flex flex-col gap-2 py-4 sm:flex-row sm:items-center sm:gap-6">
        <span className="eyebrow shrink-0 text-primary">{copy.label}</span>
        <p className="flex-1 text-sm font-medium text-text-primary">{copy.text}</p>
        <a
          href={copy.linkHref}
          className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-primary hover:text-primary-hover"
        >
          {copy.linkLabel}
          <ArrowRight className="size-4" aria-hidden="true" />
        </a>
      </Container>
    </aside>
  )
}
