import { dishes } from './data/dishes'

// Owner: Student 3 (Food & Culture, Events)
// Sections (see docs/design/): intro → dishes grid (DishCard) → coffee ceremony steps → traditions
export default function FoodCulturePage() {
  return (
    <section style={{ padding: '4rem 1rem' }}>
      <h1>Food &amp; Culture</h1>
      <ul>
        {dishes.map((dish) => (
          <li key={dish.id}>{dish.name}</li>
        ))}
      </ul>
    </section>
  )
}
