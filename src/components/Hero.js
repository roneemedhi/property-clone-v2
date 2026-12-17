import { TowerCanvas } from './TowerCanvas.js';

// Chapter 01 — Aerial arrival: full-viewport cinematic hero.
export function Hero() {
  return `
<section class="hero" id="top">
  <div class="hero-copy reveal in">
    <p class="eyebrow">01 · Aerial arrival · Free demo concept</p>
    <h1>Arrive above<br>the <em>city lights.</em></h1>
    <p class="lede">A cinematic residential tower you can fly through: pick your floor, glide into the suite, and watch the windows wake as day turns to dusk. Completely free, no gates.</p>
    <div class="cta">
      <a class="btn" href="#floors-ch">Pick your floor ↓</a>
      <a class="btn ghost" href="#rooms">Enter the suite</a>
    </div>
    <dl class="stats">
      <div><dt>24</dt><dd>storeys</dd></div>
      <div><dt>6</dt><dd>demo floors</dd></div>
      <div><dt>5</dt><dd>suite rooms</dd></div>
      <div><dt>₹0</dt><dd>fully free</dd></div>
    </dl>
    <svg class="hero-skyline" viewBox="0 0 440 92" aria-hidden="true" focusable="false">
      <path d="M6 88V52h34v36M48 88V30h30v58M86 88V62h26v26M120 88V18l22-10 22 10v70M172 88V44h32v44M212 88V26h28v62M248 88V56h30v32M286 88V36h26v52M320 88V64h30v24M358 88V48h28v40M394 88V68h40v20" fill="none" stroke="#e6c87a" stroke-width="2.5" stroke-linejoin="round"/>
      <g fill="#38d9b0"><rect x="56" y="40" width="6" height="6"/><rect x="66" y="54" width="6" height="6"/><rect x="136" y="30" width="6" height="6"/><rect x="148" y="46" width="6" height="6"/><rect x="136" y="62" width="6" height="6"/><rect x="220" y="38" width="6" height="6"/><rect x="294" y="48" width="6" height="6"/><rect x="366" y="60" width="6" height="6"/></g>
      <path d="M2 88h436" stroke="#38d9b0" stroke-width="2.5" stroke-linecap="round"/>
    </svg>
  </div>
  ${TowerCanvas()}
  <a class="scroll-cue" href="#floors-ch">Scroll ↓</a>
</section>`;
}
