// Links shown in the navbar (see docs/design/navbar-desktop.png).
// The logo links to "/", and "My Trip" is a separate button that goes to /planner.
// The paths must match the routes in src/App.jsx.
export const navLinks = [
  { to: '/destinations', label: 'Destinations' },
  { to: '/culture', label: 'Culture' },
  { to: '/events', label: 'Events' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/tools', label: 'Tools' },
  { to: '/about', label: 'About' },
]

// Footer columns (see docs/design/footer-desktop.png).
export const footerColumns = [
  {
    title: 'Explore',
    links: [
      { to: '/destinations', label: 'Destinations' },
      { to: '/culture', label: 'Culture' },
      { to: '/events', label: 'Events' },
      { to: '/gallery', label: 'Gallery' },
    ],
  },
  {
    title: 'Plan',
    links: [
      { to: '/planner', label: 'My Trip' },
      { to: '/tools', label: 'Travel Tools' },
      { to: '/contact', label: 'Contact' },
    ],
  },
  {
    title: 'Team',
    links: [{ to: '/about', label: 'About us' }],
  },
]
