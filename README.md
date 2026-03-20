# Florence Itinerary — July 2026

A personal travel guide for a 6-day trip to Florence, built as an interactive React web app. Browse activities by day, filter by category (must-dos, hidden gems, local food, tours), and expand each item for notes and booking links.

**Live site:** https://\<your-username\>.github.io/florence-itinerary/

---

## Features

- **Day-by-day navigation** — tab between 6 days, each with its own color theme
- **Category filters** — filter activities by Must-do, Hidden gem, Local food, Local experience, Bookable tour, or Bookable class
- **Expandable cards** — click any activity to reveal notes and a booking link
- **Fully static** — no server, no database; deploys anywhere static files are served

---

## Getting started

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or later
- npm (comes with Node)

### Run locally

```bash
git clone https://github.com/<your-username>/florence-itinerary.git
cd florence-itinerary
npm install
npm run dev
```

Then open http://localhost:5173 in your browser.

### Build for production

```bash
npm run build   # outputs to dist/
npm run preview # locally preview the production build
```

---

## Project structure

```
florence-itinerary/
├── .github/
│   └── workflows/
│       └── deploy.yml        # GitHub Actions: build & deploy to Pages on push to main
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   └── FlorenceGuide.jsx # Main itinerary UI component
│   ├── data/
│   │   └── itinerary.js      # All trip data: days, activities, type labels, filter config
│   ├── App.jsx               # Root component
│   ├── main.jsx              # React entry point
│   └── index.css             # CSS custom properties (design tokens) + global reset
├── index.html
├── vite.config.js
└── package.json
```

### Key file: `src/data/itinerary.js`

This is the only file you need to edit to change the trip content. It exports:

| Export | Description |
|---|---|
| `days` | Array of day objects. Each day has `day`, `label`, `theme`, `color`, `light`, and an `items` array. |
| `typeLabels` | Maps activity type keys to display labels and colors. |
| `filterOptions` | Ordered list of filter button labels shown in the UI. |
| `filterKeys` | Maps filter labels to type keys (or `null` for "All"). |

#### Adding or editing an activity

Each item in `days[n].items` has this shape:

```js
{
  time: "Morning",          // Time of day label (free text)
  icon: "🎨",              // Emoji shown on the card
  title: "Uffizi Gallery",  // Card title
  type: "must-do",          // One of the keys in typeLabels (controls badge color)
  note: "...",              // Expanded description shown on click
  book: "https://...",      // Optional — renders a "Book / more info" button
}
```

#### Adding a new day

Add a new object to the `days` array:

```js
{
  day: 7,
  label: "Thu Jul 23",
  theme: "Day in Siena",
  color: "#8B3A62",   // accent color for tabs, badges, and the day header border
  light: "#F9EEF5",   // light tint used as day header background
  items: [ /* ... */ ],
}
```

#### Adding a new activity type

1. Add an entry to `typeLabels` in `itinerary.js`:
   ```js
   "free-activity": { label: "Free activity", bg: "#F0F4FF", color: "#1A3A8F" },
   ```
2. Add it to `filterOptions` and `filterKeys`.

---

## Deployment

### GitHub Pages (automatic)

This repo includes a GitHub Actions workflow (`.github/workflows/deploy.yml`) that builds and deploys the site automatically on every push to `main`.

**One-time setup:**

1. Push this repo to GitHub.
2. Go to **Settings → Pages**.
3. Under **Source**, select **GitHub Actions**.
4. Push any commit to `main` — the workflow will run and publish your site.

Your site will be live at: `https://<your-username>.github.io/florence-itinerary/`

### Custom domain

1. Add your domain in **Settings → Pages → Custom domain**.
2. In `vite.config.js`, change `base: './'` to `base: '/'`.
3. Push to trigger a redeploy.

### Vercel / Netlify / Cloudflare Pages

All three support Vite out of the box with zero configuration:

- **Build command:** `npm run build`
- **Output directory:** `dist`
- **Node version:** 18 or 20

---

## Tech stack

| Tool | Purpose |
|---|---|
| [React 19](https://react.dev/) | UI framework |
| [Vite](https://vite.dev/) | Build tool and dev server |
| Inline styles + CSS variables | Styling (no external CSS library) |
| GitHub Actions | CI/CD for GitHub Pages |

---

## License

MIT
