import { NavLink } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="footer">
      <NavLink to="/" className="wordmark">
        FM<span>•</span> STUDIO
      </NavLink>
      <span>Independent by nature. Intentional by design.</span>
      <a href="mailto:hello@fm.studio">
        hello@fm.studio <ArrowUpRight size={14} />
      </a>
      <span>copyright @ 2026 Funmight</span>
    </footer>
  )
}
