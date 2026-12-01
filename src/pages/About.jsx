import { NavLink } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { useGsapAnimations } from '../hooks/useGsapAnimations.js'
import AnimatedSection from '../components/AnimatedSection.jsx'
import FeatureCard from '../components/FeatureCard.jsx'

export default function About() {
  const root = useGsapAnimations()
  return (
    <main ref={root} className="page-main">
      <section className="page-hero">
        <span className="eyebrow" data-reveal>
          Small studio, open minds
        </span>
        <h1 data-reveal>
          We believe in
          <br />
          <em>the in-between.</em>
        </h1>
        <p data-reveal>
          Between feeling and function. Between a good idea and a thing people love.
          That's where we do our best work.
        </p>
      </section>
      <section className="about-split section-pad">
        <div className="about-image" data-reveal>
          <img
            src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1100&q=85"
            alt="Thoughtful and light filled creative studio workspace"
            loading="lazy"
          />
        </div>
        <div className="about-copy" data-reveal>
          <span className="eyebrow">What we're here for</span>
          <h2>
            Make the useful
            <br />
            feel <em>beautiful.</em>
          </h2>
          <p>
            FM STUDIO is a creative digital studio built around a simple belief: the best
            work comes from care. Care for the people on the other side of the screen, for
            the teams making the work, and for every small decision in between.
          </p>
          <p>
            We stay intentionally small, work collaboratively, and leave room for
            curiosity. Our sweet spot is helping thoughtful brands find their voice and
            make it real.
          </p>
          <NavLink to="/contact" className="text-link">
            Work with us <ArrowRight size={16} />
          </NavLink>
        </div>
      </section>
      <section className="values section-pad">
        <AnimatedSection eyebrow="How we work" title="Good things take care." />
        <div className="value-grid" data-stagger>
          {[
            [
              '01',
              'Stay curious',
              'Ask better questions. Listen closely. Leave space for the unexpected.',
            ],
            [
              '02',
              'Keep it human',
              'Make things clear, useful and full of life. People are the point.',
            ],
            [
              '03',
              'Sweat the details',
              'The small choices add up. We give each one the attention it deserves.',
            ],
          ].map(([number, title, description]) => (
            <FeatureCard
              key={number}
              number={number}
              title={title}
              description={description}
            />
          ))}
        </div>
      </section>
    </main>
  )
}
