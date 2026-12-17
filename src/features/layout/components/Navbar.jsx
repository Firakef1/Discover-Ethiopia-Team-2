import { Link, NavLink } from 'react-router-dom'
import { navLinks } from '../data/navLinks'
import ThemeToggle from './ThemeToggle'

// TODO (Student 1): build this from docs/design/navbar-*.png
//  - logo on the left, links in the middle, theme toggle + "My Trip" button on the right
//  - highlight the active link (NavLink gives you `isActive`)
//  - on phones, collapse the links into a hamburger menu
export default function Navbar() {
  return (
    <header>
      <nav style={{ display: 'flex', gap: '1rem', padding: '1rem', flexWrap: 'wrap' }}>
        <Link to="/">
          <strong>Discover Ethiopia</strong>
        </Link>
        {navLinks.map((link) => (
          <NavLink key={link.to} to={link.to}>
            {link.label}
          </NavLink>
        ))}
        <ThemeToggle />
        <Link to="/planner">My Trip</Link>
      </nav>
    </header>
  )
}
