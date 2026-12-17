// Owner: Student 3. Other features import this read-only.
//
// DATA CONTRACT:
// {
//   id: string
//   name: string
//   date: 'YYYY-MM-DD'        start date (Gregorian calendar)
//   endDate?: 'YYYY-MM-DD'    optional, for multi-day events
//   location: string
//   category: 'religious' | 'cultural' | 'national'
//   description: string
//   image: string             file in /public, e.g. '/images/events/timket.jpg'
// }
//
// TODO: double-check the dates (some move each year) and add more events
// (Enkutatash, Fasika, Genna, Ashenda, Sidama Fichee…).
export const events = [
  {
    id: 'timket',
    name: 'Timket — Ethiopian Epiphany',
    date: '2027-01-19',
    endDate: '2027-01-20',
    location: 'Gondar & Lalibela',
    category: 'religious',
    description:
      "Thousands gather at dawn around Fasilides' Bath in white cotton robes as gilded tabots are blessed beneath embroidered umbrellas.",
    image: '/images/events/timket.jpg',
  },
  {
    id: 'meskel',
    name: 'Meskel',
    date: '2027-09-28',
    location: 'Meskel Square, Addis Ababa',
    category: 'religious',
    description: 'TODO',
    image: '/images/events/meskel.jpg',
  },
  {
    id: 'irreecha',
    name: 'Irreecha',
    date: '2027-10-03',
    location: 'Hora Arsadi, Bishoftu',
    category: 'cultural',
    description: 'TODO',
    image: '/images/events/irreecha.jpg',
  },
]
