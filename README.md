# Motion Lab

Interactive creative technology and animation playground built with Next.js 14, React Three Fiber, Three.js, Framer Motion, GSAP, Lenis, and Monaco Editor.

## Features

- **Home (`/`)** — Interactive 3D WebGL preview (including a procedural solar system preview), palette/wireframe/speed controls, kinetic typography, and motion primitives.
- **Explore (`/explore`)** — Curated labs across 8 creative engineering categories (3D Objects, Particle Systems, Liquid & Fluid, Mouse Physics, Scroll Story, SVG Morph, Kinetic Text, Shaders & FX).
- **Playground (`/playground`)** — Interactive 3D & solar system explorer with live parameter controls.
- **Live Editor (`/editor`)** — Monaco-powered code editor with preset support and sandboxed preview.
- **Components (`/components`)** — Motion component library across buttons, cards, badges, data displays, forms, loaders, micro-interactions, navigation, overlays, and typography.
- **About (`/about`)** — Architecture notes and technology specifications.

## Tech Stack

- **Framework:** Next.js 14 (App Router), React 18, TypeScript
- **3D & WebGL:** Three.js, React Three Fiber, Drei
- **Motion & Scroll:** Framer Motion, GSAP, Lenis
- **Editor & State:** Monaco Editor (`@monaco-editor/react`), Zustand
- **Styling & Icons:** Tailwind CSS, Lucide React

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

```bash
npm run dev    # Start Next.js development server
npm run build  # Build production bundle
npm run start  # Start production server
npm run lint   # Run Next.js ESLint checks
```
