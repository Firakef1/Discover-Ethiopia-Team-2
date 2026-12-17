// Owner: Student 3
// DATA CONTRACT: { id, name, amharicName, description, shortDescription, image, isVegetarian }
// `shortDescription` is the one-liner used on the Home page (docs/design/home-taste-of-ethiopia.png).
// TODO: add more (shiro, kitfo, tibs, firfir, beyaynetu…) and photos in public/images/culture/.
export const dishes = [
  {
    id: 'injera',
    name: 'Injera',
    amharicName: 'እንጀራ',
    description: 'A spongy, slightly sour flatbread made from teff. The base of almost every meal.',
    shortDescription: 'Spongy teff flatbread shared at every meal',
    image: '/images/culture/injera.jpg',
    isVegetarian: true,
  },
  {
    id: 'doro-wat',
    name: 'Doro Wat',
    amharicName: 'ዶሮ ወጥ',
    description: 'A rich, spicy chicken stew with berbere and boiled eggs, served on holidays.',
    shortDescription: 'Slow-simmered berbere chicken stew',
    image: '/images/culture/doro-wat.jpg',
    isVegetarian: false,
  },
]
