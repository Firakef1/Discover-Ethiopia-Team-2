// Owner: Student 2. Other features import this read-only.
//
// DATA CONTRACT: every destination MUST have these fields
// (Home and the Trip Planner depend on them, so don't rename them without telling the team):
// {
//   slug: string              URL id → /destinations/lalibela
//   name: string
//   region: string            e.g. 'Amhara'
//   category: 'history' | 'nature' | 'adventure' | 'culture' | 'city'
//   rating: number            e.g. 4.9 (shown with a star on the card)
//   duration: string          suggested stay, e.g. '2–3 days'
//   summary: string           one sentence, used on cards
//   description: string       longer text for the detail page
//   image: string             file in /public, e.g. '/images/destinations/lalibela.jpg'
//   coordinates: [lat, lng]   for the map
//   bestTimeToVisit: string
// }
//
// TODO: add the other 6 from the design (docs/design/destinations-desktop.png):
// Axum, Lake Tana & Bahir Dar, Bale Mountains, Harar, Omo Valley, Addis Ababa
// and put the photos in public/images/destinations/.
export const destinations = [
  {
    slug: 'lalibela',
    name: 'Lalibela',
    region: 'Amhara',
    category: 'history',
    rating: 4.9,
    duration: '2–3 days',
    summary: 'Rock-hewn churches of the 12th century carved from living red volcanic stone.',
    description: 'TODO',
    image: '/images/destinations/lalibela.jpg',
    coordinates: [12.0317, 39.0473],
    bestTimeToVisit: 'October – March',
  },
  {
    slug: 'simien-mountains',
    name: 'Simien Mountains',
    region: 'Amhara',
    category: 'nature',
    rating: 4.9,
    duration: '3–4 days',
    summary: 'Dramatic highland escarpments, endemic Gelada baboons, and Ras Dashen peak.',
    description: 'TODO',
    image: '/images/destinations/simien-mountains.jpg',
    coordinates: [13.2333, 38.0667],
    bestTimeToVisit: 'October – March',
  },
  {
    slug: 'danakil-depression',
    name: 'Danakil Depression',
    region: 'Afar',
    category: 'adventure',
    rating: 4.8,
    duration: '3–4 days',
    summary: 'Acidic sulfur springs, vast salt flats, and the glowing lava lake of Erta Ale.',
    description: 'TODO',
    image: '/images/destinations/danakil-depression.jpg',
    coordinates: [14.2417, 40.3],
    bestTimeToVisit: 'November – March',
  },
  {
    slug: 'gondar',
    name: 'Gondar',
    region: 'Amhara',
    category: 'history',
    rating: 4.7,
    duration: '1–2 days',
    summary: '17th-century royal stone castles, painted churches, and Fasilides Bath.',
    description: 'TODO',
    image: '/images/destinations/gondar.jpg',
    coordinates: [12.6075, 37.4692],
    bestTimeToVisit: 'October – March (Timket in January!)',
  },
]

export function getDestinationBySlug(slug) {
  return destinations.find((d) => d.slug === slug)
}
