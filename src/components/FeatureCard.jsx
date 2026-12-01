export default function FeatureCard({ number, title, description }) {
  return (
    <article className="value-card">
      <span>{number}</span>
      <h3>{title}</h3>
      <p>{description}</p>
    </article>
  )
}
