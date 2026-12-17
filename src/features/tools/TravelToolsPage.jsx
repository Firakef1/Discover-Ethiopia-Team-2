import WeatherWidget from './components/WeatherWidget'
import CurrencyConverter from './components/CurrencyConverter'
import Phrasebook from './components/Phrasebook'

// Owner: Student 4 (Travel Tools, Gallery & Contact)
export default function TravelToolsPage() {
  return (
    <section style={{ padding: '4rem 1rem' }}>
      <h1>Travel Tools</h1>
      <WeatherWidget />
      <CurrencyConverter />
      <Phrasebook />
    </section>
  )
}
