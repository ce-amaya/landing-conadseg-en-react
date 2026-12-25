import { content } from '../../lib/config'
import { Container } from '../ui/Container'

const copy = content.experience

export function Experience() {
  return (
    <section id="experiencia" aria-labelledby="experience-title" className="bg-surface-alt py-16 md:py-24">
      <Container>
        <p className="eyebrow text-primary">{copy.eyebrow}</p>
        <h2
          id="experience-title"
          className="mt-4 max-w-3xl text-balance text-3xl font-bold tracking-tight md:text-4xl"
        >
          {copy.title}
        </h2>

        <ul className="mt-10 grid border-l border-t border-border bg-surface sm:grid-cols-2 lg:grid-cols-5">
          {copy.sectors.map((sector) => (
            <li key={sector.name} className="flex flex-col gap-2 border-b border-r border-border p-5">
              <span className="eyebrow text-[10px] text-primary">{sector.category}</span>
              <span className="font-heading text-lg font-semibold leading-snug">{sector.name}</span>
              <span className="text-xs leading-relaxed text-text-muted">{sector.detail}</span>
            </li>
          ))}
        </ul>

        <ul className="mt-6 grid gap-4 md:grid-cols-2">
          {copy.approaches.map((approach) => (
            <li key={approach.title} className="border-l-2 border-primary bg-surface p-6 md:p-8">
              <p className="eyebrow text-[10px] text-primary">{approach.label}</p>
              <h3 className="mt-3 text-lg font-semibold">{approach.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-text-muted">{approach.description}</p>
            </li>
          ))}
        </ul>

        <p className="mt-8 max-w-xl border-l border-border pl-4 text-sm italic leading-relaxed text-text-muted">
          {copy.footnote}
        </p>
      </Container>
    </section>
  )
}
