import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <section style={{ padding: '4rem 1rem', textAlign: 'center' }}>
      <h1>Page not found</h1>
      <Link to="/">Back to home</Link>
    </section>
  )
}
