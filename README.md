# 🇪🇹 Discover Ethiopia

A modern travel and culture website showing the best of Ethiopia: its places, food, festivals and people.
Built by a team of 4 with React, Git and GitHub.

## 🚀 Getting started

```bash
git clone <this-repo-url>
cd <repo-folder>
npm install
npm run dev        # → http://localhost:5173
```

| Command           | What it does                           |
| ----------------- | -------------------------------------- |
| `npm run dev`     | Start the dev server with hot reload   |
| `npm run build`   | Build the production site into `dist/` |
| `npm run preview` | Preview the production build           |
| `npm run lint`    | Check your code with ESLint            |
| `npm run format`  | Format every file with Prettier        |

VS Code will suggest the recommended extensions: **Prettier**, **ESLint**, **Tailwind CSS IntelliSense**.

## 🎨 The design

Everything you build should match the design in **[`docs/design/`](docs/design/)**:

- `*.png`: screenshots of each page and section (light and dark mode)
- `html/*.html`: the original Stitch exports. Open them in your browser and use **DevTools → Inspect** to see the exact sizes, colours and spacing.

> The photos in the exports don't load (they are private to the designer's account). Find your own (see "Images" below).

## 👥 Who owns what

The site is split into **4 parts, one per student**. You only edit files inside **your own folders**.
That way, four people can work at the same time without merge conflicts.

| Part                                   | Owner     | Your folders                                                                             | Pages                                              |
| -------------------------------------- | --------- | ---------------------------------------------------------------------------------------- | -------------------------------------------------- |
| **1. Layout, Home & About**            | Student 1 | `src/features/layout`, `src/features/home`, `src/features/about`, `src/styles/theme.css` | `/`, `/about`, navbar, footer, dark mode           |
| **2. Destinations & Trip Planner**     | Student 2 | `src/features/destinations`, `src/features/planner`                                      | `/destinations`, `/destinations/:slug`, `/planner` |
| **3. Food & Culture, Events**          | Student 3 | `src/features/culture`, `src/features/events`                                            | `/culture`, `/events`                              |
| **4. Travel Tools, Gallery & Contact** | Student 4 | `src/features/tools`, `src/features/gallery`, `src/features/contact`                     | `/tools`, `/gallery`, `/contact`                   |

## 🗂️ Project structure

```
├── docs/design/                 Design screenshots + original Stitch HTML: build what you see here
├── public/images/<feature>/     Photos for each feature
└── src/
    ├── main.jsx                 ⚠️ shared: app entry (don't edit)
    ├── App.jsx                  ⚠️ shared: all routes are already wired (don't edit)
    ├── index.css                ⚠️ shared: loads Tailwind + theme (don't edit)
    ├── styles/theme.css         🎨 colours, fonts, dark mode tokens from the design (Student 1)
    └── features/
        ├── layout/              Student 1: Layout, Navbar, Footer, ThemeToggle, ui/Button, ui/Card
        ├── home/                Student 1: HomePage
        ├── about/               Student 1: AboutPage + team data
        ├── destinations/        Student 2: list, search/filter, detail page, map
        ├── planner/             Student 2: Trip Planner + useTripPlan (localStorage)
        ├── culture/             Student 3: dishes, coffee ceremony, "Taste of Ethiopia" section
        ├── events/              Student 3: calendar + list view, "Next celebration" section
        ├── tools/               Student 4: weather, currency converter, phrasebook (+ api/)
        ├── gallery/             Student 4: photo grid + lightbox
        └── contact/             Student 4: contact form
```

Every feature folder follows the same pattern:

```
features/<name>/
├── index.js          the feature's "public API": what other features are allowed to import
├── <Name>Page.jsx    the page component the router shows
├── components/       components used by this feature
├── data/             static data (arrays of objects)
├── hooks/            custom hooks (optional)
└── api/              fetch functions (optional)
```

### Rules for working with other features

1. **Only import through `index.js`**: `import { events } from '../events'` ✅, not `'../events/data/events'` ❌.
2. **Read, don't edit.** You can use another student's data or components, but never change their files. Ask them, or open an issue.
3. **Data contracts.** The comment at the top of each `data/*.js` file describes the shape of the data. Don't rename fields others depend on without telling the team.
4. **Shared files** (`App.jsx`, `main.jsx`, `index.css`, `index.html`, `package.json`): change these only after agreeing with the team, in a small separate PR.

## 💅 Styling: your choice

Everything is installed. Pick what you like **for your own feature**:

- **Tailwind CSS**: `<button className="rounded-md bg-primary px-4 py-2 text-on-primary hover:bg-primary-hover">`
- **CSS Modules** (recommended for plain CSS, because your class names can't clash with anyone else's):
  ```jsx
  import styles from './DestinationCard.module.css'
  ;<article className={styles.card}>…</article>
  ```
- **Plain CSS**: `import './gallery.css'`. Prefix your class names (e.g. `.gallery-grid`) to avoid clashes.

Whatever you choose, **use the design tokens** from `src/styles/theme.css` so the site looks consistent and **dark mode works for free**:

| Token (CSS)                                       | Tailwind                                    | Used for                       |
| ------------------------------------------------- | ------------------------------------------- | ------------------------------ |
| `--color-bg` / `--color-surface`                  | `bg-bg` / `bg-surface`                      | page / card background         |
| `--color-on-surface` / `--color-on-surface-muted` | `text-on-surface` / `text-on-surface-muted` | main / secondary text          |
| `--color-primary` / `--color-on-primary`          | `bg-primary` / `text-on-primary`            | green buttons, links           |
| `--color-accent`                                  | `text-accent` / `bg-accent`                 | gold highlights, stars, badges |
| `--color-border`                                  | `border-border`                             | card and input borders         |
| `--color-cat-history-bg` (etc.)                   | `bg-cat-history-bg text-cat-history-text`   | category badges                |
| `--font-display` / `--font-ethiopic`              | `font-display` / `font-ethiopic`            | headings / Amharic text        |
| `--radius-md` / `--radius-lg`                     | `rounded-md` / `rounded-lg`                 | corners                        |

> Tailwind resets default browser styles, so headings and lists look plain until you style them. That's expected.

### Installed libraries

| Library                     | Used for                                                               |
| --------------------------- | ---------------------------------------------------------------------- |
| `react-router-dom`          | Pages and links (`Link`, `NavLink`, `useParams`)                       |
| `tailwindcss`               | Utility-class styling (optional)                                       |
| `leaflet` + `react-leaflet` | Destination maps                                                       |
| `lucide-react`              | Icons (the design uses these): `import { MapPin } from 'lucide-react'` |

APIs for Travel Tools need **no API keys**: [Open-Meteo](https://open-meteo.com/) (weather) and [open.er-api.com](https://www.exchangerate-api.com/docs/free) (exchange rates).

### Images

Put photos in `public/images/<feature>/` and use them as `/images/<feature>/name.jpg`.
Only use photos you're allowed to use: your own, [Unsplash](https://unsplash.com/s/photos/ethiopia), or [Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Ethiopia). Keep each file **under 300 KB** (resize to ~1200px wide; [squoosh.app](https://squoosh.app) helps).

## 🤝 How we work

Read **[CONTRIBUTING.md](CONTRIBUTING.md)** before your first commit. Short version:

1. Open **your** issue. **The issue title is your branch name.**
2. `git switch main && git pull` → `git switch -c <issue-title>`
3. Commit small and often → `git push -u origin <branch>`
4. Open a Pull Request with `Closes #<issue-number>` → get **1 review from a teammate** → merge.
