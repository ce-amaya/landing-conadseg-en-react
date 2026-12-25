import { content } from '../../lib/config'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'
import { useContactModal } from '../contact/ContactModalProvider'

const copy = content.finalCta

export function FinalCta() {
  const { openContact } = useContactModal()

  return (
    <section aria-labelledby="final-cta-title" className="bg-primary py-16 text-on-primary md:py-24">
      <Container>
        <h2
          id="final-cta-title"
          className="text-balance text-4xl font-extrabold leading-[1.05] tracking-tight md:text-5xl"
        >
          {copy.titleLead}
          <br />
          {copy.titleTail}
        </h2>
        <p className="mt-5 max-w-xl text-pretty text-base leading-relaxed text-on-primary/85 md:text-lg">
          {copy.description}
        </p>
        <Button variant="inverse" onClick={openContact} className="mt-8">
          {copy.ctaLabel}
        </Button>
      </Container>
    </section>
  )
}
