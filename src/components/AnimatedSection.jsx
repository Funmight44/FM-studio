export default function AnimatedSection({ eyebrow, title, children }) {
  return (
    <div className="section-intro" data-reveal>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {children && <p>{children}</p>}
    </div>
  )
}
