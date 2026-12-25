import { ContactModalProvider } from './components/contact/ContactModalProvider'
import { Navbar } from './components/layout/Navbar'
import { Footer } from './components/layout/Footer'
import { Hero } from './components/sections/Hero'
import { NoticeBand } from './components/sections/NoticeBand'
import { Services } from './components/sections/Services'
import { Experience } from './components/sections/Experience'
import { ValueProposition } from './components/sections/ValueProposition'
import { ExecutiveSummary } from './components/sections/ExecutiveSummary'
import { Regulations } from './components/sections/Regulations'
import { FinalCta } from './components/sections/FinalCta'

export default function App() {
  return (
    <ContactModalProvider>
      <Navbar />
      <main>
        <Hero />
        <NoticeBand />
        <Services />
        <Experience />
        <ValueProposition />
        <ExecutiveSummary />
        <Regulations />
        <FinalCta />
      </main>
      <Footer />
    </ContactModalProvider>
  )
}
