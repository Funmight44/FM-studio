import { NavLink } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'

const links = [
   ['Home', '/'],
  ['About', '/about'],
  ['Animations', '/animations'],
  ['Projects', '/projects'],
]

export default function Navbar({ open, onNavigate }) {
  return (
    <nav className={open ? 'nav open' : 'nav'} aria-label="Main navigation">
      {links.map(([label, path]) => (
        <NavLink
          key={path}
          to={path}
          onClick={onNavigate}
          className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
        >
          {label}
        </NavLink>
      ))}
      <NavLink className="nav-cta" to="/contact" onClick={onNavigate}>
        Let’s talk <ArrowUpRight size={15} />
      </NavLink>
    </nav>
  )
}
