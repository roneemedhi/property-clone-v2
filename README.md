# Aurora Heights Reimagined — Free Property Explorer

> Property Clone V2 — free interactive 3D-style property explorer, day/night, floor picker.

Buyers cannot picture life on a specific floor from a flat listing. Pick a floor, fly home: an original, free reimagining of the interactive property website concept, with a fly-in zoom and day-to-dusk windows.

🚀 **Live Interactive Demo:** [Launch App](https://property2.productbyronee.me)  
🌐 **Full Executive Portfolio:** [productbyronee.me](https://productbyronee.me)

![Aurora Heights Reimagined — Free Property Explorer live demo home screen](docs/preview-desktop.jpg)

![Phone preview](docs/preview-phone.jpg)

## Overview

An interactive property explorer with an animated canvas tower, floor picker, room explorer and a local ask-the-property knowledge base. Demo figures are labelled illustrative; this is not an official project site, and the enquiry brief builder drafts locally and sends nothing.

## Who it is for

Property buyers exploring a development, and property teams evaluating interactive presentation concepts.

## Key Capabilities

- Pick from 6 demo floors on an animated canvas tower, with fly-in zoom.
- Toggle day and night, with lit windows, stars and moon.
- Explore rooms including living, kitchen, primary suite, study and balcony.
- Ask the property questions grounded in an on-device knowledge base, with an honest fallback.
- Draft an enquiry brief locally and copy it to the clipboard; nothing is sent.

## Tech Stack

Vite, vanilla JavaScript and Canvas 2D. No external fonts or APIs.

## Quickstart

```bash
npm install
npm run dev
```

Run the tests with `npm test` and build with `npm run build`.

## Contributing

Issues and pull requests are welcome. Please read [CONTRIBUTING.md](CONTRIBUTING.md) first, keep changes focused, and describe how you tested them. Never commit secrets, API keys or personal information.

## Licence

MIT, see [LICENSE](LICENSE).

## Accessibility and themes

Light and dark themes use semantic design tokens and meet WCAG AA text
contrast in both. The theme choice is applied before first paint by the
external `public/theme.js` script (saved choice, else system preference) and
can be changed with the header theme toggle. `public/_headers` sets a content
security policy with external scripts only. The existing canvas tower and room
explorer spatial view is kept because picturing a specific floor is the point
of this demo; no new 3D was added in the Batch 10 audit.
