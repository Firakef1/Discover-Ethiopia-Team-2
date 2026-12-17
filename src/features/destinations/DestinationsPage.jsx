import { Link } from 'react-router-dom'
import { destinations } from './data/destinations'

// Owner: Student 2 (Destinations & Trip Planner)
// TODO: header → SearchFilterBar → grid of DestinationCards (see docs/design/).
export default function DestinationsPage() {
  return (
    <section style={{ padding: '4rem 1rem' }}>
      <h1>Destinations</h1>
      <ul>
        {destinations.map((d) => (
          <li key={d.slug}>
            <Link to={`/destinations/${d.slug}`}>{d.name}</Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
