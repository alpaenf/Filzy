# DESIGN.md — Filzy

## Identity

- **Product:** Filzy, a collection of 20 browser-based file utilities (image, PDF, Office, short video, and general file tools).
- **Audience:** Everyday Indonesian and English users who want quick file tasks without uploading personal files to a server.
- **Visual language:** Calm, utilitarian precision-tool interface built around readability, clear grouping, and honest technical explanations.
- **Dial:** `ENERGY 1 / RHYTHM 2 / MOTION 1`

## Palette

Restrained neutral slate base with one deliberate cyan-teal accent. Every pairing is verified to pass WCAG AA (4.5:1 normal text, 3:1 large text and UI boundaries).

### Light Mode

- Page background: `#f8fafc` (`slate-50`)
- Surface: `#ffffff` (`white`)
- Border: `#e2e8f0` (`slate-200`) / interactive border `#cbd5e1` (`slate-300`)
- Primary text: `#0f172a` (`slate-900`)
- Secondary text: `#475569` (`slate-600`, 7.24:1 on `#f8fafc`, 7.58:1 on `#ffffff`)
- Accent: `#0e7490` (`cyan-700`, 5.36:1 with `#ffffff`, 5.12:1 on `#f8fafc`)
- Accent hover: `#155e75` (`cyan-800`)

### Dark Mode

- Page background: `#030712` (`gray-950`)
- Surface: `#111827` (`gray-900`)
- Border: `#1f2937` (`gray-800`) / interactive border `#374151` (`gray-700`)
- Primary text: `#f8fafc` (`slate-50`)
- Secondary text: `#cbd5e1` (`slate-300`) / muted `#94a3b8` (`slate-400`, 6.92:1 on `#111827`)
- Accent: `#22d3ee` (`cyan-400`, 9.82:1 on `#111827`)
- Solid accent button ink: `#083344` (`cyan-950`, 7.41:1 on `#22d3ee`)

## Typography

- **Font:** `Poppins` loaded via `next/font/google` (`400`, `500`, `600`, `700`) and mapped via `@theme inline` (`--font-sans`).
- **Reason:** Clear geometric letterforms and open counters keep short Indonesian and English labels legible across desktop and mobile tool controls.
- **Scale:** Crisp hierarchy with `tabular-nums` for counts, progress percentages, and file sizes. Form inputs use `text-base sm:text-sm` to prevent iOS Safari auto-zoom.

## Layout & Rhythm

- **Header:** Solid sticky bar (`64px`), single navigation row on desktop, accessible drawer menu on mobile (`Escape` closes and returns focus to trigger).
- **Hero:** Left-aligned editorial block with one H1, concise description, two clear actions, and a hairline-separated 3-item technical fact strip.
- **Tool Directory:** Live search input and category tablist (`role="tablist"`) above a responsive 1/2/3/4-column card grid with always-visible `"Buka alat"` / `"Open tool"` affordance.
- **How It Runs:** Asymmetric 4/8 split with a numbered hairline list explaining bundled local workers versus on-demand CDN WASM runtimes.
- **About:** Asymmetric 8/4 split pairing honest trade-offs with 2 exact facts (`20` tools, `0` upload endpoints).
- **Footer:** Real anchor links to existing sections only (`/#tools`, `/#how-it-runs`, `/#about`).

## Radii, Elevation & Motion

- **Radii:** `rounded-lg` for controls/buttons/inputs, `rounded-xl` for cards and dropzones. No pill-everything styling.
- **Elevation:** Flat surfaces separated by `1px` borders instead of layered shadows or blur/glass.
- **Motion (`MOTION 1`):** Color and width transitions only; no endless loops, shimmer sweeps, pulsing dots, or scroll-jacking. Respects `prefers-reduced-motion: reduce` globally and via `<MotionConfig reducedMotion="user">`.
- **Icons:** Lucide icons matched functionally to each file operation; no decorative `Sparkles` or UI emoji.
