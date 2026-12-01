import { ArrowUpRight } from 'lucide-react'
import { useGsapAnimations } from '../hooks/useGsapAnimations.js'
import ContactForm from '../components/ContactForm.jsx'

export default function Contact() {
  const root = useGsapAnimations()
  return (
    <main ref={root} className="page-main">
      <section className="contact-layout section-pad">
        <div className="contact-intro">
          <span className="eyebrow" data-reveal>
            Good things start somewhere
          </span>
          <h1 data-reveal>
            Let's talk
            <br />
            <em>about it.</em>
          </h1>
          <p data-reveal>
            Have a project, a question or a half-formed idea? We'd love to hear what
            you're thinking.
          </p>
          <a className="contact-email" href="mailto:hello@fm.studio" data-reveal>
            hello@fm.studio <ArrowUpRight size={17} />
          </a>
          <div className="contact-hours" data-reveal>
            <span className="eyebrow">Usually around</span>
            <span>Lagos, Nigeria · WAT (UTC+1)</span>
          </div>
        </div>
        <ContactForm />
      </section>
    </main>
  )
}
