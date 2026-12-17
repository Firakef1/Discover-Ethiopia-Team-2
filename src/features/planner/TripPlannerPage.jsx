import { useTripPlan } from './hooks/useTripPlan'

// Owner: Student 2 (Destinations & Trip Planner)
// TODO: let visitors build a multi-day trip:
//  - add days, add destinations (../destinations) and events (../events) to a day
//  - reorder/remove items, show a summary, "clear trip" button
//  - everything is saved in the browser via useTripPlan (localStorage)
export default function TripPlannerPage() {
  const { days } = useTripPlan()
  return (
    <section style={{ padding: '4rem 1rem' }}>
      <h1>My Trip Planner</h1>
      <p>{days.length} day(s) planned.</p>
    </section>
  )
}
