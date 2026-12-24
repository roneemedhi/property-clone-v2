# Aurora Heights Reimagined — Free Property Explorer

> Pick a floor. Fly home. An original, free reimagining of the interactive property website concept.

🚀 **Live Interactive Demo:** [Launch App](https://property2.productbyronee.me)  
🌐 **Full Executive Portfolio:** [productbyronee.me](https://productbyronee.me)

## Overview
DIRECT: buyers cannot picture life on a specific floor → 60-second aha: pick floor, fly-in zoom, day→dusk windows. CONNECT: local knowledge base only, no API keys. CREATE: minimal Vite/vanilla + canvas. CHECK: unit tests + build + flow checklist below. Completely free — no Razorpay, pricing or payment gates.

## Key Capabilities
- Hero with animated canvas tower, floor picker (6 demo floors) with fly-in zoom
- Day/night toggle: lit windows, stars, moon; dark theme
- Room explorer (living, kitchen, primary suite, study, balcony)
- Ask-the-property: local retrieval (RAG concept) grounded in an on-device knowledge base with honest fallback
- Enquiry brief builder: drafts locally, sends nothing, copy to clipboard

## Tech Stack
Vite + vanilla JavaScript + Canvas 2D. No external fonts/APIs. Truthful stack — no React/TypeScript/Three.js claimed.

## Skills Applied (ai_app_building)
- [x] DIRECT → CONNECT → CREATE → CHECK framing
- [x] Frontend design: editorial serif (Georgia), ivory/ink/brass tokens, asymmetric hero, motion with reduced-motion respect
- [x] UI/UX system: spacing scale, 44px targets, focus rings, responsive 1560px fluid, breakpoints 900/520
- [x] Taste critique pass: removed generic purple-gradient/template look; brass/ivory editorial identity, numbered sections
- [x] Minimal validated code, test-first data module (`tests/run.mjs`)
- [x] RAG/agent concept: grounded local Q&A, fallback, no hallucinated pricing
- [x] Eval/security notes below; Playwright-style checklist below

## Evals & Security
- Q&A eval set in tests: price→free answer, amenities→grounded, unknown→honest fallback
- Brief builder strips `<>"'` (XSS), input length caps, no keys client-side, no network sends, no personal data stored
- Demo figures labelled illustrative; not an official project site

## Playwright-Style Flow Checklist (manual until Playwright added)
1. Load: hero, tower canvas, Floor 16 highlighted
2. Click Floor 24: card updates, tower zooms, top floor highlighted
3. Toggle Night: sky darkens, windows light, theme flips; toggle back
4. Rooms: each chip updates room card
5. Ask chips + typed question: grounded answer; gibberish → fallback
6. Brief: name + interest → draft contains selected floor; copy works; nothing sent
7. Mobile 390px: single column, no horizontal scroll, targets ≥44px
8. Keyboard: tab order, visible focus, buttons operable

## Run
`npm install && npm run dev` · Test: `npm test` · Build: `npm run build`

## Architecture (separation of concerns)
`src/main.js` only wires components together. Each concern lives in its own module:

```
src/
  main.js                  composition root: store + component wiring only
  components/              view markup + event binding, one component per file
    Header.js              brand, nav, day/night toggle
    Hero.js                hero copy, CTAs, stats (composes TowerCanvas)
    TowerCanvas.js         canvas tower rendering + stage card (pure view)
    FloorPicker.js         floor grid, selection, fly-in zoom animation
    RoomExplorer.js        room chips + detail card
    AskProperty.js         Q&A panel (logic delegated to qaService)
    EnquiryBrief.js        brief panel (logic delegated to briefService)
    Footer.js              build-notes panel + footer
  services/                business logic, no DOM
    qaService.js           grounded knowledge-base retrieval + fallback
    briefService.js        enquiry brief drafting
  state/
    store.js               tiny observable store (selectedFloor/Room, night, zoom)
  data/                    content only, no logic
    floors.js  rooms.js  knowledge.js
  utils/
    sanitise.js            XSS-safe text cleaning
    format.js              area / floor label formatting
  styles/
    tokens.css             design tokens + night theme variables
    layout.css             page structure, grids, breakpoints
    components.css         per-component styles
    index.css              style entry point (tokens → layout → components)
tests/run.mjs              unit tests for data, services, utils, store
```

Data flows one way: components write to the store, subscribed components re-render from store state; services are pure functions over `data/` + `utils/`. Hosted on Cloudflare Pages (GitHub repo `property-clone-v2`).
