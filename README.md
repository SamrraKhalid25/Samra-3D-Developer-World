# Samra Khalid — Developer Workspace (3D Experience)

A scroll-driven, cinematic **3D developer workspace** built as a standalone experience for Samra Khalid's portfolio. Scroll through a connected night studio — from a neon digital void into a glass-window studio overlooking a futuristic city — with a GSAP-controlled camera, interactive holograms, and a final contact terminal.

> The main portfolio lives separately at [My-Portfolio](https://github.com/SamrraKhalid25/My-Portfolio). This repository is the standalone 3D experience.

## Experience timeline

| Scroll | Stage | What happens |
|---|---|---|
| 00–14% | **INTRO** | Digital void, parallax glyphs, particle layers, neon grid and emerging portal |
| 14–30% | **STUDIO** | Portal fly-through; room lights, monitors and night city come alive |
| 30–46% | **ABOUT** | Window-side orbit with a dedicated `ABOUT // SAMRA KHALID` holographic projection |
| 46–62% | **SKILLS** | Swoop over dual ultra-wide monitors + 16 interactive glowing skill nodes |
| 62–82% | **WORK** | Three hover-reactive 3D glass project panels (BooksVilla, Sign Language Detection System, Order Management System) |
| 82–100% | **CONTACT** | Cinematic zoom into the main monitor terminal with nebula, code rain, halos, streaks, bokeh and contact links |

## Stack

- **React 18** + **Vite** + **TypeScript**
- **Tailwind CSS** for the HUD overlay
- **Three.js** + **React Three Fiber** + **Drei** for procedural 3D geometry, PBR materials, instancing and lighting
- **GSAP + ScrollTrigger** for the continuous camera timeline (`scrub: true`, `lagSmoothing(0)`)
- **Lenis** for inertial smooth scrolling, driven on the same GSAP ticker (disabled for `prefers-reduced-motion`)
- **Lucide React** icons

All screen textures (code editor, terminal, holograms, project previews, glyphs, code rain, neon sign) are generated at runtime with Canvas2D — no flat image substitutes for 3D objects.

## Local development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

The Vite config uses `base: './'`, so `dist/` works on any static host and on GitHub Pages project subpaths.

## Architecture

See [ARCHITECTURE.md](./ARCHITECTURE.md) for the scene graph, full 0→100% camera keyframe timeline, progressive build order, and performance/accessibility notes.

## Accessibility & performance

- Honors `prefers-reduced-motion` (disables camera drift, idle motion and typing animations)
- Adaptive DPR cap, instanced city buildings and keycaps, cached Canvas2D textures
- Semantic HUD with `aria-current` stage navigation and keyboard-accessible links/buttons

## Contact

**Samra Khalid** · [samrrakhalid2005@gmail.com](mailto:samrrakhalid2005@gmail.com) · [GitHub](https://github.com/samrrakhalid25)

© 2026 Samra Khalid. All Rights Reserved.
