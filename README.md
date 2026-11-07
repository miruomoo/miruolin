# miruolin

Personal portfolio site for Miruo Lin — [miruomoo.github.io/miruolin](https://miruomoo.github.io/miruolin/).

## Stack

- [Next.js 16](https://nextjs.org/) (App Router) + React 19
- [Tailwind CSS 4](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/) for card interactions
- [OGL](https://github.com/oframe/ogl) for the WebGL gradient background
- [next-themes](https://github.com/pacocoursey/next-themes) for light / dark / system theming
- TypeScript

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command         | Description                |
| --------------- | -------------------------- |
| `npm run dev`   | Start the dev server       |
| `npm run build` | Production build           |
| `npm run start` | Serve the production build |
| `npm run lint`  | Run ESLint                 |

## Project structure

```
src/
  app/           # Next.js App Router entry (layout, page, globals)
  components/    # Page sections (Header, Banner, About, Experience, Projects, Footer)
  data/          # Content for experience and projects
  lib/           # ThemeProvider
  ui/            # Reusable UI primitives (BorderGlow, Grainient, SpecularButton, Stack)
public/images/   # Static images
```

Content lives in [src/data/experience.ts](src/data/experience.ts) and [src/data/projects.ts](src/data/projects.ts) — edit those to update the site.

## Typography

Use the shared utilities in [src/app/globals.css](src/app/globals.css) for a consistent size hierarchy. Each font uses one weight: light (300) for Cormorant Garamond titles and regular (400) for Inter text.

| Utility | Size | Weight | Use |
| --- | --- | --- | --- |
| `type-display` | 4–5rem (responsive) | 300 | Hero name |
| `type-title` | 1.5rem | 300 | Entry titles and header monogram |
| `type-body` | 1rem | 400 | Body copy |
| `type-label` | 0.875rem | 400 | Section labels, metadata, navigation, and controls |
| `type-caption` | 0.75rem | 400 | Technology lists, footer, tooltips, and notifications |

## License

Source is provided for reference. Content and imagery © Miruo Lin.
