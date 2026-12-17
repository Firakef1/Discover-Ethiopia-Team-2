// Public API of the `destinations` feature (Student 2).
// Home (Student 1) and the Trip Planner read `destinations` from here.
export { default as DestinationsPage } from './DestinationsPage'
export { default as DestinationDetailPage } from './DestinationDetailPage'
export { destinations, getDestinationBySlug } from './data/destinations'
