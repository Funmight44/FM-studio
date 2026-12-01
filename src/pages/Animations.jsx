import { useEffect, useState } from 'react'
import { ArrowUpRight, Sparkles } from 'lucide-react'
import { useGsapAnimations } from '../hooks/useGsapAnimations.js'

export default function Animations() {
  const root = useGsapAnimations()
  const [count, setCount] = useState(0)
  useEffect(() => {
    const t = setTimeout(() => setCount(24), 500)
    return () => clearTimeout(t)
  }, [])
  return (
    <main ref={root} className="page-main">
      <section className="page-hero">
        <span className="eyebrow" data-reveal>
          Thoughtful motion studies
        </span>
        <h1 data-reveal>
          Movement with
          <br />
          <em>meaning.</em>
        </h1>
        <p data-reveal>
          Motion can guide, reveal and delight. Here are a few ways we use it to make
          digital feel a little more alive.
        </p>
      </section>
      <section className="motion-list section-pad">
        <article className="motion-row" data-reveal>
          <div>
            <span className="eyebrow">01 · Scroll reveal</span>
            <h2>
              Things unfold
              <br />
              <em>in their own time.</em>
            </h2>
            <p>
              Elements arrive as you move through the page, creating a natural rhythm
              without ever getting in your way.
            </p>
          </div>
          <div className="motion-demo demo-reveal">
            <span className="demo-orbit orbit-one" />
            <span className="demo-orbit orbit-two" />
            <span className="demo-dot" />
            <span className="demo-label">A little anticipation</span>
          </div>
        </article>
        <article className="motion-row reverse" data-reveal>
          <div>
            <span className="eyebrow">02 · A living number</span>
            <h2>
              Small details,
              <br />
              <em>big picture.</em>
            </h2>
            <p>A quiet count up brings a little energy to a meaningful milestone.</p>
          </div>
          <div className="motion-demo demo-count">
            <span className="eyebrow">Projects made together</span>
            <strong>
              {count}
              <i>+</i>
            </strong>
            <span>and counting, with care</span>
          </div>
        </article>
        <article className="motion-row" data-reveal>
          <div>
            <span className="eyebrow">03 · Responsive hover</span>
            <h2>
              A little give
              <br />
              <em>and take.</em>
            </h2>
            <p>
              Small, tactile responses help every interaction feel considered. Try the
              card.
            </p>
          </div>
          <div className="motion-demo demo-hover">
            <div className="hover-card">
              <Sparkles size={22} />
              <span>A moment of delight</span>
              <ArrowUpRight size={17} />
            </div>
          </div>
        </article>
        <article className="motion-row reverse" data-reveal>
          <div>
            <span className="eyebrow">04 · Sequenced entrance</span>
            <h2>
              One thing
              <br />
              <em>leads to another.</em>
            </h2>
            <p>A little choreography makes an introduction feel like an invitation.</p>
          </div>
          <div className="motion-demo demo-sequence">
            <span>First, a thought.</span>
            <span>Then, a feeling.</span>
            <span>Finally, a connection.</span>
          </div>
        </article>
      </section>
    </main>
  )
}
