import { ROOMS } from '../data/rooms.js';

// Room chips + detail card, driven by store.selectedRoom.
export function RoomExplorer() {
  return `
<section class="panel" id="rooms">
  <h2>02 — Room explorer</h2>
  <div class="rooms" id="roomBtns"></div>
  <article class="room-card" id="roomCard"></article>
</section>`;
}

export function mountRoomExplorer(root, store) {
  const buttons = root.querySelector('#roomBtns');
  const card = root.querySelector('#roomCard');

  const render = ({ selectedRoom }) => {
    buttons.innerHTML = ROOMS.map(
      (r) => `<button type="button" class="chip ${r.id === selectedRoom.id ? 'on' : ''}" data-r="${r.id}" aria-pressed="${r.id === selectedRoom.id}">${r.name}</button>`,
    ).join('');
    buttons.querySelectorAll('[data-r]').forEach((button) => {
      button.addEventListener('click', () => {
        store.setState({ selectedRoom: ROOMS.find((r) => r.id === button.dataset.r) });
      });
    });
    card.dataset.room = selectedRoom.id;
    card.innerHTML = `
      <h3>${selectedRoom.name}</h3>
      <p>${selectedRoom.desc}</p>
      <p class="muted">Illustrative size: ${selectedRoom.size}</p>`;
  };

  render(store.getState());
  let lastRoom = store.getState().selectedRoom;
  store.subscribe((state) => {
    if (state.selectedRoom !== lastRoom) {
      lastRoom = state.selectedRoom;
      render(state);
    }
  });
}
