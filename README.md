# Modern Lunch Home

The website for Modern Lunch Home, a fourteen-table lunch room on Chapel Lane,
Bandra West, Mumbai.

A single static page built with plain HTML, CSS and a little JavaScript, bundled
by Vite. Sections: the menu, the story, and how to visit.

## Run locally

```sh
npm install
npm run dev
```

The dev server binds to `0.0.0.0` so it also works in a hosted preview.

## Build

```sh
npm run build
npm run preview
```

`npm run build` writes the site to `dist/`, which any static host can serve.

## Deploy

The project is a plain Vite site. Vercel builds it with `npm run build` and
serves `dist/`. Pushes to `main` deploy automatically.

## Contents

- `index.html` — all page content
- `src/style.css` — colours, type and layout
- `src/main.js` — footer year and the sticky header state
- `public/images/` — photography
