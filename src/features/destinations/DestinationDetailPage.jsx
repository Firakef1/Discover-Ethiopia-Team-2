import { Link, useParams } from 'react-router-dom'
import { getDestinationBySlug } from './data/destinations'

// Owner: Student 2 (Destinations & Trip Planner)
// TODO: hero image, description, facts (region, best time to visit), DestinationMap,
//       and an "Add to my trip" button (uses useTripPlan from ../planner).
export default function DestinationDetailPage() {
  const { slug } = useParams()
  const destination = getDestinationBySlug(slug)

  if (!destination) {
    return (
      <section style={{ padding: '4rem 1rem' }}>
        <h1>Destination not found</h1>
        <Link to="/destinations">Back to all destinations</Link>
      </section>
    )
  }

  return (
    <section style={{ padding: '4rem 1rem' }}>
      <h1>{destination.name}</h1>
      <p>{destination.description}</p>
    </section>
  )
}
