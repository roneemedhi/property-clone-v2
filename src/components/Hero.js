import { TowerCanvas } from './TowerCanvas.js';

// Hero: editorial copy, calls to action, stats, and the tower stage.
export function Hero() {
  return `
<section class="hero">
  <div class="hero-copy">
    <p class="eyebrow">Free demo concept · Original reimagining · No pricing gates</p>
    <h1>Pick a floor.<br><em>Fly home.</em></h1>
    <p class="lede">An interactive property explorer rebuilt with an editorial design system: choose your level, glide into the residence, and watch the windows wake up at dusk.</p>
    <div class="cta">
      <a class="btn" href="#explore">Start exploring ↓</a>
      <a class="btn ghost" href="#ask">Ask the property</a>
    </div>
    <dl class="stats">
      <div><dt>6</dt><dd>demo floors</dd></div>
      <div><dt>5</dt><dd>rooms</dd></div>
      <div><dt>₹0</dt><dd>fully free</dd></div>
    </dl>
  </div>
  ${TowerCanvas()}
</section>`;
}
