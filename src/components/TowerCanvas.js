import { floorLabel, formatArea } from '../utils/format.js';

// Animated canvas tower + stage card. Pure view: reads store state each frame,
// owns no business logic.
export function TowerCanvas() {
  return `
<div class="stage" id="explore">
  <canvas id="cv" width="720" height="760" aria-label="Animated tower visualisation"></canvas>
  <div class="stage-card" id="stageCard"></div>
</div>`;
}

function drawTower(ctx, { selectedFloor: sel, night, zoom }) {
  const W = ctx.canvas.width;
  const H = ctx.canvas.height;

  const sky = ctx.createLinearGradient(0, 0, 0, H);
  if (night) {
    sky.addColorStop(0, '#0b1026');
    sky.addColorStop(1, '#2b2140');
  } else {
    sky.addColorStop(0, '#bfe3f2');
    sky.addColorStop(0.7, '#f6e3c5');
    sky.addColorStop(1, '#f2c99a');
  }
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  if (night) {
    ctx.fillStyle = '#fff';
    for (let i = 0; i < 70; i++) {
      ctx.globalAlpha = 0.4 + ((i * 37) % 60) / 100;
      ctx.fillRect((i * 97) % W, (i * 53) % 360, 2, 2);
    }
    ctx.globalAlpha = 1;
    ctx.beginPath();
    ctx.arc(610, 90, 34, 0, 7);
    ctx.fillStyle = '#f5edd8';
    ctx.fill();
  } else {
    ctx.beginPath();
    ctx.arc(600, 110, 46, 0, 7);
    ctx.fillStyle = '#ffd98a';
    ctx.fill();
  }

  ctx.fillStyle = night ? '#141a2e' : '#8fae94';
  ctx.beginPath();
  ctx.ellipse(360, 760, 520, 120, 0, Math.PI, 0);
  ctx.fill();

  const tw = 210 * zoom;
  const th = 560 * zoom;
  const x = 360 - tw / 2;
  const y = 700 - th;
  ctx.fillStyle = night ? '#1c2338' : '#e8e2d4';
  ctx.fillRect(x, y, tw, th);
  ctx.fillStyle = night ? '#252e49' : '#d8cfba';
  ctx.fillRect(x + tw * 0.62, y, tw * 0.38, th);

  for (let r = 0; r < 24; r++) {
    for (let c = 0; c < 6; c++) {
      const wx = x + 14 * zoom + (c * (tw - 28 * zoom)) / 6;
      const wy = y + 16 * zoom + (r * (th - 32 * zoom)) / 24;
      const lit = night && (r * 7 + c * 13) % 5 < 3;
      const isSelected = 24 - r === sel.floor;
      ctx.fillStyle = isSelected ? '#ffb84d' : lit ? '#ffd98a' : night ? '#39466b' : '#9fc6d8';
      ctx.fillRect(wx, wy, (tw - 28 * zoom) / 6 - 6 * zoom, (th - 32 * zoom) / 24 - 6 * zoom);
    }
  }

  ctx.strokeStyle = '#c9973f';
  ctx.lineWidth = 3;
  ctx.strokeRect(x, y, tw, th);
  ctx.fillStyle = night ? '#f5edd8' : '#243044';
  ctx.font = '600 20px Georgia';
  ctx.textAlign = 'center';
  ctx.fillText(floorLabel(sel), 360, 738);
}

function renderStageCard(card, { selectedFloor: sel, night }) {
  card.innerHTML = `
    <strong>${floorLabel(sel)}</strong>
    <span>${sel.type} · ${formatArea(sel.area)}</span>
    <span>${sel.view} view · ${night ? 'Dusk mode' : 'Day mode'}</span>`;
}

export function mountTowerCanvas(root, store) {
  const ctx = root.querySelector('#cv').getContext('2d');
  const card = root.querySelector('#stageCard');

  const frame = () => {
    drawTower(ctx, store.getState());
    requestAnimationFrame(frame);
  };
  frame();

  renderStageCard(card, store.getState());
  store.subscribe((state) => renderStageCard(card, state));
}
