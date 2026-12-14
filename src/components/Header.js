// Site header: brand, section nav, day/night toggle.
export function Header() {
  return `
<header>
  <a class="brand" href="#">AURORA<span>HEIGHTS</span></a>
  <nav>
    <a href="#explore">Explore</a>
    <a href="#rooms">Rooms</a>
    <a href="#ask">Ask</a>
    <a href="#brief">Enquiry</a>
  </nav>
  <button id="theme" aria-label="Toggle day night">🌙 Night</button>
</header>`;
}

export function mountHeader(root, store) {
  const toggle = root.querySelector('#theme');
  toggle.addEventListener('click', () => {
    store.setState({ night: !store.getState().night });
  });
  store.subscribe(({ night }) => {
    document.body.classList.toggle('night', night);
    toggle.textContent = night ? '☀️ Day' : '🌙 Night';
  });
}
