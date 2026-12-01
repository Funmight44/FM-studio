import { useEffect } from 'react'
import { NavLink } from 'react-router-dom'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import gsap from 'gsap'
import { useGsapAnimations } from '../hooks/useGsapAnimations.js'
import Hero from '../components/Hero.jsx'
import Button from '../components/Button.jsx'
import ProjectGrid from '../components/ProjectCard.jsx'
import AnimatedSection from '../components/AnimatedSection.jsx'

export default function Home() {
  const root = useGsapAnimations()
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const ctx = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: 'power3.out' } })
        .from('.hero-kicker', { y: 18, opacity: 0, duration: 0.7 })
        .from('.hero-title .line', { yPercent: 105, duration: 1, stagger: 0.13 }, '-=.35')
        .from('.hero-copy', { y: 20, opacity: 0, duration: 0.7 }, '-=.45')
        .from(
          '.hero-actions .button',
          { y: 16, opacity: 0, duration: 0.55, stagger: 0.14 },
          '-=.35',
        )
        .from(
          '.hero-glow',
          { scale: 0.75, opacity: 0, duration: 1.1, stagger: 0.16 },
          '-=.75',
        )
    }, root)
    return () => ctx.revert()
  }, [root])
  return (
    <main ref={root}>
      <Hero />
      <section className="intro section-pad">
        <div className="intro-aside" data-reveal>
          <span className="eyebrow">A different pace</span>
          <span className="big-index">01</span>
        </div>
        <div className="intro-main" data-reveal>
          <h2>
            Good work begins
            <br />
            with <em>paying attention.</em>
          </h2>
          <p>
            We’re a small creative studio working at the intersection of strategy, design
            and technology. We partner with people who care about the details — and the
            bigger picture.
          </p>
          <NavLink to="/about" className="text-link">
            Get to know us <ArrowRight size={16} />
          </NavLink>
        </div>
      </section>
      <section className="work section-pad">
        <AnimatedSection eyebrow="Selected work · 2023—25" title="Made with intention." />
        <ProjectGrid limit={2} />
        <NavLink to="/projects" className="button button-outline">
          See all projects <ArrowRight size={16} />
        </NavLink>
      </section>
      <section className="home-cta">
        <span className="eyebrow" data-reveal>
          Have a good one in mind?
        </span>
        <h2 data-reveal>
          Let’s make
          <br />
          <em>something matter.</em>
        </h2>
        <Button to="/contact" variant="light" data-reveal>
          Start a conversation <ArrowUpRight size={16} />
        </Button>
        <span className="cta-mark">FM</span>
      </section>
    </main>
  )
}
