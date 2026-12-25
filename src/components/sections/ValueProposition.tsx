import { content } from '../../lib/config'
import { Container } from '../ui/Container'

const copy = content.valueProposition

export function ValueProposition() {
  return (
    <section id="propuesta" aria-labelledby="value-title" className="bg-dark-section py-16 text-text-on-dark md:py-24">
      <Container>
        <p className="eyebrow text-accent-on-dark">{copy.eyebrow}</p>
        <h2 id="value-title" className="mt-4 text-balance text-3xl font-bold tracking-tight md:text-4xl">
          {copy.title}
        </h2>
        <p className="mt-5 max-w-2xl text-pretty text-base leading-relaxed text-text-on-dark-muted md:text-lg">
          {copy.description}
        </p>

        <ol className="mt-14 grid gap-x-12 gap-y-10 md:grid-cols-2">
          {copy.items.map((item, index) => (
            <li key={item.title} className="border-t border-border-on-dark pt-6">
              <span className="font-heading text-xs font-bold text-accent-on-dark">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-3 text-lg font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-text-on-dark-muted">{item.description}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  )
}
