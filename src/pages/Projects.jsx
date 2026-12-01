import { NavLink } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { useGsapAnimations } from '../hooks/useGsapAnimations.js'
import ProjectGrid from '../components/ProjectCard.jsx'

export default function Projects() {
  const root = useGsapAnimations()
  return (
    <main ref={root} className="page-main">
      <section className="page-hero">
        <span className="eyebrow" data-reveal>
          Selected work · 2023—25
        </span>
        <h1 data-reveal>
          Made with
          <br />
          <em>intention.</em>
        </h1>
        <p data-reveal>
          A collection of collaborations rooted in curiosity, care and the belief that
          good design makes a difference.
        </p>
      </section>
      <section className="all-projects section-pad">
        <ProjectGrid />
        <div className="projects-note" data-reveal>
          <span className="eyebrow">Something in the works?</span>
          <NavLink to="/contact" className="text-link">
            Let’s make it together <ArrowRight size={16} />
          </NavLink>
        </div>
      </section>
    </main>
  )
}
