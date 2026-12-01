import { ArrowRight, ArrowUpRight } from 'lucide-react'
import Button from './Button.jsx'
import AnimatedText from './AnimatedText.jsx'

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-glow hero-glow-one" aria-hidden="true" />
      <div className="hero-glow hero-glow-two" aria-hidden="true" />
      <div className="hero-content">
        <span className="eyebrow hero-kicker">
          <i /> FM STUDIO — CREATIVE DIGITAL STUDIO
        </span>
        <AnimatedText className="hero-title">
          <span className="line">
            <span>We turn ideas</span>
          </span>
          <span className="line">
            <span>
              into <em>experiences.</em>
            </span>
          </span>
        </AnimatedText>
        <p className="hero-copy">
          We create engaging digital experiences through creative design, interactive
          development, and purposeful motion.
        </p>
        <div className="hero-actions">
          <Button to="/projects" variant="dark">
            Explore our work <ArrowUpRight size={17} />
          </Button>
          <Button to="/about" variant="text">
            Discover our studio <ArrowRight size={16} />
          </Button>
        </div>
      </div>
      <div className="hero-bottom">
        <span>Independent creative studio · Lagos & everywhere</span>
        <span className="hero-index">DESIGN · DIGITAL · MOTION</span>
      </div>
    </section>
  )
}
