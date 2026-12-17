import { Link } from 'react-router-dom'
import { footerColumns } from '../data/navLinks'

// TODO (Student 1): build this from docs/design/footer-*.png
//  - logo + tagline, link columns, GitHub link, copyright, "Back to top"
export default function Footer() {
  return (
    <footer style={{ padding: '2rem 1rem' }}>
      {footerColumns.map((column) => (
        <div key={column.title}>
          <strong>{column.title}</strong>
          {column.links.map((link) => (
            <Link key={link.to} to={link.to} style={{ display: 'block' }}>
              {link.label}
            </Link>
          ))}
        </div>
      ))}
      <p>© {new Date().getFullYear()} Discover Ethiopia</p>
    </footer>
  )
}
