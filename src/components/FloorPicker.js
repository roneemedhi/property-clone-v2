import { FLOORS } from '../data/floors.js';
import { formatArea } from '../utils/format.js';

// Floor selection grid. Selecting a floor updates the store and animates
// the tower zoom (fly-in) through store state.
export function FloorPicker() {
  return `
<section class="panel" id="floors-ch">
  <h2>01 — Choose your floor</h2>
  <div class="floors" id="floors"></div>
</section>`;
}

function flyIn(store) {
  store.setState({ zoom: 1 });
  const timer = setInterval(() => {
    const zoom = Math.min(1.45, store.getState().zoom + 0.03);
    store.setState({ zoom });
    if (zoom >= 1.45) clearInterval(timer);
  }, 30);
}

export function mountFloorPicker(root, store) {
  const container = root.querySelector('#floors');

  const render = ({ selectedFloor }) => {
    container.innerHTML = FLOORS.map(
      (f) => `
      <button type="button" class="floor ${f.floor === selectedFloor.floor ? 'on' : ''}" data-f="${f.floor}" aria-pressed="${f.floor === selectedFloor.floor}">
        <strong>${f.floor}</strong>
        <span>${f.type}</span>
        <small>${formatArea(f.area)} · ${f.view}</small>
      </button>`,
    ).join('');
    container.querySelectorAll('.floor').forEach((button) => {
      button.addEventListener('click', () => {
        const floor = FLOORS.find((f) => f.floor === Number(button.dataset.f));
        store.setState({ selectedFloor: floor });
        flyIn(store);
      });
    });
  };

  render(store.getState());
  // Re-render only when the selected floor changes (zoom ticks would churn DOM).
  let lastFloor = store.getState().selectedFloor;
  store.subscribe((state) => {
    if (state.selectedFloor !== lastFloor) {
      lastFloor = state.selectedFloor;
      render(state);
    }
  });
}
