# Ashutosh Shehra — Developer Portfolio

Editorial developer portfolio built with **React, Vite, TypeScript, Tailwind CSS v4, GSAP, Framer Motion, Lenis, and Three.js**.

## Design Direction
- **Warm Obsidian + Vermilion** (`#0C0C0B` / `#F2EFE9` / `#E85D26`) — default dark polarity
- **Archival Paper** (`#F4F1EA` / `#131210` / `#C94616`) — light polarity toggle
- **Typography:** `Syne` (display), `Instrument Serif` (italic editorial counterpoint), `Plus Jakarta Sans` (body), `JetBrains Mono` (metadata & indices)
- **Abstract Portrait Plate:** Typographic monolith placeholder (no synthetic personal photo)
- **Conceptual Editorial Previews:** Custom artwork for **VoltGrid** and **Vehicle Rental & Booking System**, explicitly labeled as conceptual visual previews rather than app screenshots

## Development
```bash
npm install
npm run dev
npm run typecheck
npm run build
```

## Plugging In Verified Resume Content
All personal data is cleanly centralized inside `src/data/` so nothing requires layout edits:
- `src/data/profile.ts` — bio, tagline, email, socials, resume PDF URL
- `src/data/projects.ts` — verified VoltGrid and Vehicle Rental & Booking System architecture, stacks, outcomes, and links
- `src/data/skills.ts` — verified technical stack matrix
- `src/data/timeline.ts` — verified education, experience, and achievements

No fabricated metrics, employers, dates, links, or integrations are included.
