import { events } from './data/events'

// Owner: Student 3 (Food & Culture, Events)
// TODO: a toggle between CalendarView and ListView, plus a category filter.
export default function EventsPage() {
  return (
    <section style={{ padding: '4rem 1rem' }}>
      <h1>Events &amp; Festivals</h1>
      <ul>
        {events.map((event) => (
          <li key={event.id}>
            {event.name}: {event.date}
          </li>
        ))}
      </ul>
    </section>
  )
}
