import { content } from '../../lib/config'
import { Button, buttonClasses } from '../ui/Button'
import { Container } from '../ui/Container'
import { useContactModal } from '../contact/ContactModalProvider'

const copy = content.hero

export function Hero() {
  const { openContact } = useContactModal()

  return (
    <section id="inicio" className="bg-surface">
      <Container className="grid gap-10 py-16 md:py-24 lg:grid-cols-12 lg:items-center lg:gap-12">
        <div className="animate-rise lg:col-span-7">
          <p className="eyebrow text-primary">{copy.eyebrow}</p>
          <h1 className="mt-5 text-balance text-4xl font-extrabold leading-[1.05] tracking-tight text-text-primary sm:text-5xl lg:text-6xl">
            {copy.titleLead}
            <br />
            <span className="text-primary">{copy.titleHighlight}</span>
          </h1>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button onClick={openContact}>{copy.primaryCta}</Button>
            <a href={copy.secondaryHref} className={buttonClasses('outline')}>
              {copy.secondaryCta}
            </a>
          </div>
        </div>
        <p
          className="animate-rise border-l-2 border-primary pl-6 text-pretty text-base leading-relaxed text-text-muted [animation-delay:150ms] md:text-lg lg:col-span-5"
        >
          {copy.description}
        </p>
      </Container>
    </section>
  )
}
