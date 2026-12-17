# AUCTA

One-page website for AUCTA — web solutions, business tools and digital
automation in Madagascar.

## Stack

- [Next.js 16](https://nextjs.org) (App Router) with React 19 and TypeScript
- [Tailwind CSS v4](https://tailwindcss.com) for styling
- [GSAP](https://gsap.com) with ScrollTrigger for scroll and entrance animations
- [React Three Fiber](https://r3f.docs.pmnd.rs) and drei for the 3D hero

## Sections

| Section  | What it does                                                                                       |
| -------- | -------------------------------------------------------------------------------------------------- |
| Header   | Fixed navbar that takes the colour of the section below; menu panel on small screens.              |
| Hero     | 3D glass "A" over the AUCTA wordmark, tilt on hover, drag to rotate; scrolling dives into the "C". |
| Domains  | Four expertise cards that reveal their details in place; outlined backdrop lit around the cursor.  |
| Approach | Four-step path that lights up from top to bottom as you scroll.                                    |
| About    | Vision quote and three pillars that slide in one after another.                                    |
| Contact  | Contact form with an animated send button and a glowing triangle trail behind the cursor.          |
| Footer   | Logo, links and copyright.                                                                         |

All animations respect `prefers-reduced-motion`.

## Getting started

Requires Node.js 20 or later.

```bash
npm install
npm run dev
```

Then open <http://localhost:3000>.

## Scripts

| Command                | Description                      |
| ---------------------- | -------------------------------- |
| `npm run dev`          | Start the development server     |
| `npm run build`        | Build for production             |
| `npm run start`        | Serve the production build       |
| `npm run lint`         | Lint with ESLint                 |
| `npm run typecheck`    | Type-check with TypeScript       |
| `npm run format`       | Format with Prettier             |
| `npm run format:check` | Check formatting without writing |

## Project structure

```
src/
├── app/          # Layout, page, global styles and icons
├── components/   # Shared UI and layout (header, footer, logo)
├── features/     # One folder per page section
├── hooks/        # Reusable React hooks
├── lib/          # GSAP setup and navigation data
└── three/        # 3D scene, components and layout maths
```

3D scene code lives in `src/three` and stays separate from the UI components.

## Contact

The contact form currently opens the visitor's mail client and sends to
aucta.contact@gmail.com; there is no backend yet.
