# Aryan Verma — Engineering Portfolio

Personal engineering portfolio for **Aryan Verma** (B.Tech Computer Science & Engineering, Newton School of Technology, Bengaluru — Class of 2030).

Inspired visually by high-performance motorsport instrumentation and the Kawasaki Ninja H2R mechanical aesthetic. *(Personal engineering portfolio only — not affiliated with, sponsored by, or endorsed by Kawasaki.)*

## Features

- **Live Garage Hero (`HeroGarage3D`):** Real-time Three.js WebGL workshop stage with custom GLSL specular sheen, volumetric lighting cones, dust motes, floor reflection, and pointer/scroll camera parallax.
- **Scroll-Linked Mechanical Disassembly (`MachineShowcase`):** GSAP `ScrollTrigger` + Three.js inspection sequence mapping five core engineering builds to mechanical subsystems (`Cockpit`, `Aerodynamic Fairing`, `Engine / Supercharger Core`, `Braking Assembly`, `Gearbox`), paired with real-time 3D PBR extracted sub-assemblies (`ExtractedPart3D`) and interactive illustrative UI mockups.
- **Signature Motorcycle Scroll Wheel (`ScrollWheel`):** Fixed right-edge vector wheel + brake caliper synchronized to page scroll progress on desktop, adapting into a compact progress badge on tablet and mobile while respecting `prefers-reduced-motion`.
- **Full Portfolio Sections:** Rider bio (`AboutSection`), separated core vs. exploration skills (`ArsenalSection`), motorsport track milestones (`MilestonesSection`), engineering ethos (`MindsetSection`), and contact footer (`ContactSection`).

## Tech Stack

- **React 19** + **TypeScript 5.9** + **Vite 8**
- **Three.js** (`three`) for WebGL garage staging, custom shaders, and 3D PBR assemblies
- **GSAP** (`gsap` + `ScrollTrigger`) & **Framer Motion** (`framer-motion`)
- **Tailwind CSS v4** (`@tailwindcss/vite`) + **Lucide React**

## Project Structure

```text
aryan-portfolio/
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── public/
│   └── assets/                  # Dark workshop backdrop & segmented H2R image layers
└── src/
    ├── App.tsx                  # Root layout & garage section composition
    ├── main.tsx
    ├── index.css                # Carbon textures, grid patterns, chamfered utilities
    ├── data/
    │   └── portfolioData.ts     # Verified projects, skills, milestones & contact data
    └── components/
        ├── Navbar.tsx
        ├── ScrollWheel.tsx
        ├── MechanicalCursor.tsx
        ├── GearSeparator.tsx
        ├── HeroSection.tsx
        ├── HeroGarage3D.tsx
        ├── AboutSection.tsx
        ├── ArsenalSection.tsx
        ├── MachineShowcase.tsx
        ├── ExtractedPart3D.tsx
        ├── ProjectMockups.tsx
        ├── MilestonesSection.tsx
        ├── MindsetSection.tsx
        └── ContactSection.tsx
```

## Run Locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```
