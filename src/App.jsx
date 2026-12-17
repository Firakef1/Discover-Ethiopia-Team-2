// ⚠️ SHARED FILE: every page is already wired up here.
// You should NOT need to edit this file. Build your pages inside your own
// folder in src/features/. If you really need a new route, ask the team first
// and keep the change to a single line so it doesn't cause merge conflicts.
import { Route, Routes } from 'react-router-dom'

import { Layout, NotFoundPage } from './features/layout'
import { HomePage } from './features/home'
import { AboutPage } from './features/about'
import { DestinationsPage, DestinationDetailPage } from './features/destinations'
import { TripPlannerPage } from './features/planner'
import { FoodCulturePage } from './features/culture'
import { EventsPage } from './features/events'
import { TravelToolsPage } from './features/tools'
import { GalleryPage } from './features/gallery'
import { ContactPage } from './features/contact'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        {/* Student 1: Layout, Home & About */}
        <Route index element={<HomePage />} />
        <Route path="about" element={<AboutPage />} />

        {/* Student 2: Destinations & Trip Planner */}
        <Route path="destinations" element={<DestinationsPage />} />
        <Route path="destinations/:slug" element={<DestinationDetailPage />} />
        <Route path="planner" element={<TripPlannerPage />} />

        {/* Student 3: Food & Culture, Events */}
        <Route path="culture" element={<FoodCulturePage />} />
        <Route path="events" element={<EventsPage />} />

        {/* Student 4: Travel Tools, Gallery & Contact */}
        <Route path="tools" element={<TravelToolsPage />} />
        <Route path="gallery" element={<GalleryPage />} />
        <Route path="contact" element={<ContactPage />} />

        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
