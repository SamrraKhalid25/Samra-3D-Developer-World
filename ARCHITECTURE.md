# Immersive 3D Developer Workspace — Architecture & Camera Timeline

**Owner:** Samra Khalid (content preserved from live portfolio)
**Scope:** Concept preview only — root `index.html` / `style.css` / `script.js` untouched.
**Stack:** React 18 + Vite + TypeScript + Tailwind CSS + Three.js + React Three Fiber + Drei + GSAP ScrollTrigger + Lucide React.

## 1. Scene Graph (single persistent WebGL canvas)

```
<Canvas> (no shadows, fixed dpr 1, ACESFilmic tone mapping, ~60 FPS demand governor)
├── Atmosphere          color #050609, animated fogExp2, ambient + hemisphere + key/spot lights
├── CameraRig           GSAP ScrollTrigger timeline -> camera.position, lookAt target, fov, roll
├── DigitalVoid         neon grid plane, 3 parallax particle layers, 34 code-glyph sprites, portal rings
├── RoomShell           floor (MeshReflectorMaterial), 3 walls, acoustic panels, ceiling LED strips, glass window frame
├── NightCity           instanced towers + lit windows, independent parallax group
├── DeskSetup           black wood desk, dual ultra-wide monitors (canvas code textures), ergonomic chair,
│                       mechanical keyboard (instanced keycaps), mouse, headphones, mug, books,
│                       RGB PC tower, desk lamp, plant, neon wall sign
├── LightingFX          volumetric ceiling beams, lamp cone, under-desk + monitor glow, soft shadows
├── HoloLayer           About projection, 16 skill nodes (interactive), 3 project glass panels (hover-reactive),
│                       terminal screen overlay
└── EndingFX            nebula, code rain, rotating halos, data streaks, bokeh motes, orbiting contact orbs
```

**Palette:** `#080B18` deep navy · `#050609` black · `#9B5CFF` neon purple (primary) · `#00C8FF` electric blue · `#F4F4FF` soft white.
**Materials:** `meshStandardMaterial` PBR (roughness / metalness / emissive), `MeshReflectorMaterial` floor, `Environment` + `Lightformer` reflections, additive-blended volumetric planes.
**No flat PNG worlds:** every object is procedural Three.js geometry with runtime Canvas2D-generated screen/holo textures.

## 2. Camera Animation Timeline (0 → 100% scroll, pinned ~600vh track)

| Scroll | Stage | Camera pos | Look target | FOV | Scene change |
|---|---|---|---|---|---|
| 00–14% | 01 Digital Intro | `(1.8, 2.6, 10.6) → (0.6, 2.35, 8.2)` | `(0.5, 2.3, -2)` | 58→54 | Dark void, code glyphs, portal at z=9 |
| 14–30% | 02 Enter Workspace | `(0.6, 2.35, 8.2) → (-1.5, 2.25, 5.1)` | `(0.25, 1.75, -2.6)` | 54→50 | Fly through portal, lights + monitors turn on, city parallax |
| 30–46% | 02 About (Holo) | `(-1.5, 2.25, 5.1) → (-3.4, 2.05, 2.65)` | `(-1.9, 2.3, -3.8)` | 50 | Window-side angle, dedicated About holo projection |
| 46–62% | 03 Skills | `(-3.4, 2.05, 2.65) → (0.2, 1.76, 1.15)` | `(0.05, 1.72, -2.6)` | 44 | Swoop onto dual monitors + 16-node skill constellation |
| 62–82% | 04 Projects | `(0.2,1.76,1.15) → (0.1,2.05,2.45) → (0.35,1.95,1.35)` | `(0.35, 2.0, -2.1)` | 52→47 | Pull back into 3-panel floating billboard gallery, then push in |
| 82–100% | 05 Contact Terminal | `(0.35,1.95,1.35) → (0.35,1.68,-0.05)` | `(0.35, 1.68, -2.75)` | 40→34 | Cinematic zoom into main monitor terminal + glowing backdrop |

`Lenis` provides inertial smooth scrolling on the same `gsap.ticker` as `GSAP ScrollTrigger` (`scrub: true`, `lagSmoothing(0)`), so wheel input, HUD and camera eased 1:1 with zero lag. Mouse pointer adds subtle independent perspective offset; scroll progress drives per-layer parallax, fog, light intensities, vignette and HUD scrim.

## 3. Progressive Build Order
1. Project scaffold + design tokens + scroll track / HUD shell.
2. Scene 01 DigitalVoid + CameraRig (verify camera actually moves with scroll).
3. RoomShell + NightCity + DeskSetup + LightingFX (Scene 02).
4. HoloLayer About + 16 interactive skills (Scene 02/03).
5. Projects gallery + Contact terminal + EndingFX (Scene 04/05).
6. Responsive/mobile optimization, reduced-motion, interaction polish, verification.

## 4. Performance & Accessibility
- Adaptive `dpr={[1, mobile ? 1.25 : 1.75]}`, `powerPreference: 'high-performance'`.
- Instanced geometry for city windows and keyboard keycaps; low-poly procedural models (no heavy GLB fetches).
- R3F automatic geometry/material disposal; no external model downloads.
- `prefers-reduced-motion` disables drift/roll/typewriter and snaps camera on scroll.
- Desktop + mobile layouts verified for zero horizontal overflow and no console errors.
