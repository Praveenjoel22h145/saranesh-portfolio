# Saranesh — UI/UX & Graphic Designer Portfolio

A modern, responsive portfolio built with **React**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **Lenis** smooth scrolling.

## Development

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
```

---

## How to Add a New UI/UX Project

All project cards, Figma links, and graphics live in one file: **`src/data/projects.json`**.

1. *(Optional)* Export screenshots of your project screens as `.webp` (or `.png`) and place them in `public/figma/<project-folder>/cover.webp` and `screen-1.webp`, `screen-2.webp`, etc.
2. Open `src/data/projects.json` and append a new object inside `"uiuxProjects"`:

```json
{
  "id": "my-new-app",
  "title": "My New App",
  "subtitle": "UI/UX Design",
  "category": "UI/UX · Prototype",
  "tagline": "Optional tagline here.",
  "isPrototype": true,
  "figmaUrl": "https://www.figma.com/design/YOUR_LINK",
  "prototypeUrl": "https://www.figma.com/proto/YOUR_PROTO_LINK",
  "coverImage": "/figma/my-new-app/cover.webp",
  "screens": [
    { "label": "Home Screen", "image": "/figma/my-new-app/screen-1.webp" },
    { "label": "Checkout Flow", "image": "/figma/my-new-app/screen-2.webp" }
  ],
  "mockupVariant": "food",
  "overview": "Short summary of the project goals and solution.",
  "featuresTitle": "Key Features",
  "features": ["Feature 1", "Feature 2"],
  "highlightsTitle": "Design Highlights & Skills",
  "highlights": ["UI Design", "UX Design", "Prototyping"],
  "tools": ["Figma"]
}
```

> If `coverImage` or `screens[].image` are left empty (`""`), the site renders a clean theme-colored UI showcase placeholder displaying the project name automatically.

---

## How to Add a New Graphic Design Poster

1. Convert your poster (image or page 1 of a PDF) to **WebP** (`max 1600px` wide) for fast loading and place it in `public/graphics/` (e.g., `public/graphics/graphic-04.webp`).
2. Add a corresponding entry to the `"graphics"` array in **`src/data/projects.json`**:

```json
{
  "id": "graphic-04",
  "src": "/graphics/graphic-04.webp",
  "alt": "Graphic design poster 04",
  "width": 1200,
  "height": 1600
}
```

The poster will automatically appear in the masonry gallery and support keyboard/arrow lightbox navigation.

---

## Formspree & Social Links Configuration

Inside **`src/data/projects.json`** under `"siteConfig"`:
- Set `"formspreeEndpoint"` to your Formspree form ID (e.g. `"xpzvqwer"`) or full endpoint URL. If left blank, submissions cleanly fall back to opening the visitor's email client (`mailto:saranesh650@gmail.com`).
- Update `"socials"` with your live **Behance**, **LinkedIn**, and **Instagram** URLs.

## Deploying to Netlify

`netlify.toml` is already configured with `npm run build` and `dist` as the publish directory.
