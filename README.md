# CrossingDepth

A responsive, multi-route research-stage site and fictional evidence workbench. The selected Disputed Number direction carries through the measurement wipe, registered plan comparison, interactive evidence folio and four horizontal product chapters.

## Run

Open **Open CrossingDepth.command** on macOS, or use Node 22.12+ and run:

```sh
npm ci
npm run dev
```

Use `npm run build` and `npm run preview` to serve the production bundle. The app requires HTTP. Client-side routes use a Vercel SPA rewrite.

## Implementation

Vite, React, React Router and Tailwind provide routing, layout and build tooling. The browser handles wheel and touch scrolling. Scroll-linked entrances bring text groups and illustrations in from opposite sides. Travel scales from 32 px on phones to 76 px on desktop. Text is still and fully opaque through the reading area. GSAP supplies an equivalent scroll-linked fallback, the drawing comparison and the pinned product track. Framer Motion handles menu presence and selected evidence transitions. The evidence folio pairs source records with a registered drawing. The register print sequence and workbench map trace start in view, support replay and honor reduced motion. Compact and reduced-motion layouts use a native sideways gallery with product buttons and a synchronized selection indicator.

The design follows the approved 1440 × 900 film. Source references include Terminal Industries for the pinned comparison and lateral product strip, and Vedant Hegde’s Playou animation for a fixed-camera isometric workflow. The supplied Joanna Stoffregen / Labsbit guide informed the design, animation, library selection and final-review workflow. The project uses original components and generated illustrative imagery. Fontsource packages supply local Bodoni Moda, Instrument Sans and IBM Plex Mono with their license files. The library and template catalogs in the guide were references; no external template or source recording is redistributed.

## Demo and intake

Three fictional cases cover wrong-line evidence, an absent vertical reference and direct support. Reviewer decisions, timestamps and export status persist in session storage. JSON exports retain the simulated-data label, references, reviewer, reason and pending engineer approval. Exporting a snapshot twice retains the same timestamp. The workbench reset clears decisions. Session-only event counters carry typed action names and short enums; source contents and contact details stay out of them.

Intake defaults to an explicitly local, downloadable draft. To enable live intake on Vercel, supply the server-side HTTPS `INQUIRY_WEBHOOK_URL` and set `VITE_INQUIRIES_ENABLED=true` before building. Live mode requires an operator-controlled destination, provider-side spam/rate controls, verified privacy terms and delivery testing. No secrets or destination accounts are included. Both the buyer’s permission and required identity fields are validated before forwarding. The concept access screen opens the fictional workspace. Production account authentication is outside this preview.

## Commercial assumptions

Depth Evidence leads a proposed paid comparison on 60 authorized closed crossings. US$72,000 per year is a hypothesis; 14 equivalent customers would represent US$1,008,000 in ARR. Validate billing unit, implementation effort, renewal and buyer count. Expansion from one corridor to owner standards remains a hypothesis. The brief’s 9 December 2026 domain lookup and preliminary brand screening are historical. The work is local; live domain ownership, publication and registration are separate release steps.

## Reference credits

- [Supplied design guide by Joanna Stoffregen / Labsbit](https://drive.google.com/file/d/1seYKWjxaK6eqrUzU6k7efejvA23bwGeT/view)
- [Terminal Industries](https://terminal-industries.com/) — pacing, pinned comparison and lateral product selection.
- [2D Animation for Playou.com by Vedant Hegde](https://dribbble.com/shots/26441455-2D-Animation-For-Playou-com) — localized motion in a registered isometric composition.

## Verification

Production build passed. Chromium checks covered desktop, mobile, landscape/short viewport, menu keyboard access, reduced motion, the GSAP horizontal track, the evidence folio, register print and map trace, all three case decisions, session persistence, reset, form validation and local draft preparation. The browser captures in `review/` show the first screen and an unresolved decision at desktop and mobile widths. Four product preview captures are served from `public/assets/`. Automated axe checks reported zero violations for the tested demo and reduced-motion homepage states. Live delivery and hosted account authentication were not exercised.
