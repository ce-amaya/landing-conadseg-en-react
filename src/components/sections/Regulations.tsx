import { content } from '../../lib/config'
import { Container } from '../ui/Container'

const copy = content.regulations

export function Regulations() {
  return (
    <section
      id="normatividad"
      aria-labelledby="regulations-title"
      className="border-b border-border-on-dark bg-dark-section py-14 text-text-on-dark md:py-20"
    >
      <Container>
        <h2 id="regulations-title" className="eyebrow text-text-on-dark-muted">
          {copy.eyebrow}
        </h2>
        <div className="mt-6 flex flex-col gap-3">
          {copy.groups.map((group) => (
            <ul key={group.label} aria-label={group.label} className="flex flex-wrap gap-2">
              {group.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-brand border border-border-on-dark px-3 py-1.5 text-xs font-semibold text-text-on-dark"
                >
                  {tag}
                </li>
              ))}
            </ul>
          ))}
        </div>
        <p className="mt-10 max-w-2xl text-pretty text-lg leading-relaxed md:text-xl">
          {copy.textLead} <span className="font-semibold text-accent-on-dark">{copy.textHighlight}</span> —{' '}
          {copy.textTail}
        </p>
      </Container>
    </section>
  )
}
