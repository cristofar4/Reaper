# REAPER — Autonomous Aerospace & Defense Systems

A world-class, cinematic marketing site for a fictional frontier aerospace &
defense company. Built to feel like the work of an elite creative agency for a
billion-dollar technology corporation.

> Premium dark theme · glass morphism · immersive 3D · heavy GSAP motion ·
> Lenis smooth scroll · cinematic page transitions.

## Stack

| Concern            | Tech                                                        |
| ------------------ | ----------------------------------------------------------- |
| Framework          | **Next.js 14** (App Router) + **TypeScript**                |
| Styling            | **Tailwind CSS** + custom design system                    |
| 3D                 | **Three.js** + **React Three Fiber** + Drei + Postprocessing |
| Scroll animation   | **GSAP** + ScrollTrigger                                    |
| UI motion          | **Framer Motion**                                           |
| Smooth scroll      | **Lenis** (wired into GSAP's ticker + ScrollTrigger)        |
| Components          | **Shadcn UI** patterns (Radix Tabs / Accordion, CVA Button) |

## The hero animation — "Orbital Sentinel"

The signature piece (`src/components/three/HeroScene.tsx`) is a cinematic
Three.js scene rendering a **point-cloud Earth wrapped in a live orbital
defense network**:

- A globe built from ~2,200 points on a Fibonacci sphere, slowly rotating.
- **Orbital arcs** — great-circle light trails with traveling data pulses.
- Tilted **satellite rings** with moving assets (one flagged red).
- An interactive **parallax starfield** that reacts to the cursor.
- Cinematic post-processing — **bloom + vignette + film-grain noise**.
- A **GSAP intro timeline**: the scene scales up from chaos while the headline
  reveals with a masked per-line slide, coordinated with the preloader curtain.

## Pages

`Home` · `About` · `Technologies` · `Research` · `Projects` · `Gallery` ·
`Careers` · `Contact` — each with a distinct layout and interaction model
(hover-driven capability console, GSAP horizontal program scroller, scroll-drawn
timeline, animated progress rings, filterable grids, a lightbox gallery, an
accordion FAQ, and a multi-step contact transmission).

## Run it

```bash
npm install      # already uses pinned, compatible versions
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
```

## Design system

- **Colors** — near-black `ink` base, `plasma` cyan/teal accent, `signal` red.
- **Type** — Space Grotesk (display), Inter (body), JetBrains Mono (HUD labels).
- **Motion** — every section reveals on scroll; reduced-motion is respected
  (Lenis + heavy effects back off for `prefers-reduced-motion`).

Imagery uses Unsplash via `next/image`; every media panel has a gradient
fallback so layouts stay premium even if a remote image fails to load.
