import { useState } from 'react'

const STORAGE_KEY = 'discover-ethiopia:trip-plan'

// Shape of the saved plan:
//   days: [{ id: string, title: string, items: [{ type: 'destination' | 'event', id: string }] }]
//
// TODO (Student 2):
//  1. Initialise state from localStorage: useState(() => JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? [])
//  2. Save to localStorage whenever `days` changes (useEffect).
//  3. Implement addDay, removeDay, addItem(dayId, item), removeItem(dayId, itemId), clearTrip.
export function useTripPlan() {
  const [days, setDays] = useState([])

  return { days, setDays, storageKey: STORAGE_KEY }
}
