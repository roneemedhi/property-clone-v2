# Aurora Heights Reimagined — Free Property Explorer

> Pick a floor. Fly home. An original, free reimagining of the interactive property website concept.

**Live Production App:** pending Ronee's approval (not yet published)
**Full Executive Portfolio:** https://productbyronee.me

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

## Architecture
`src/data.js` (floors/rooms/KB/logic, unit-tested) → `src/main.js` (UI + canvas) → `src/style.css` (design tokens). Hosting target after approval: GitHub first, then Cloudflare Pages.
