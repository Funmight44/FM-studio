import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import Navbar from './Navbar.jsx'

export default function Header() {
  const [open, setOpen] = useState(false)
  const closeMenu = () => setOpen(false)
  return (
    <header className="header">
      <NavLink to="/" className="wordmark" onClick={closeMenu}>
        FM<span>•</span> STUDIO
      </NavLink>
      <button
        className="menu-toggle"
        onClick={() => setOpen(!open)}
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
      >
        {open ? <X /> : <Menu />}
      </button>
      <Navbar open={open} onNavigate={closeMenu} />
    </header>
  )
}
