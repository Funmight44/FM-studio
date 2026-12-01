import { NavLink } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

export default function NotFound() {
  return (
    <main className="not-found">
      <span className="eyebrow">404 · A little off course</span>
      <h1>
        This page took
        <br />
        <em>a different path.</em>
      </h1>
      <NavLink to="/" className="button button-dark">
        Back to the beginning <ArrowRight size={16} />
      </NavLink>
    </main>
  )
}
