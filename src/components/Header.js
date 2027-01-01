// Site header: brand, section nav, page theme toggle, day/night scene toggle.
// The theme toggle is wired by the external pre-paint script (public/theme.js),
// which also keeps aria-pressed in sync. Day/night only changes the tower scene.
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
  <button type="button" class="pill" id="themeToggle" data-theme-toggle aria-pressed="false" aria-label="Switch to dark theme"><span data-theme-label>Dark</span> theme</button>
  <button type="button" class="pill" id="theme" aria-pressed="false" aria-label="Toggle day and night scene">🌙 Night</button>
</header>`;
}

export function mountHeader(root, store) {
  const toggle = root.querySelector('#theme');
  const sync = ({ night }) => {
    document.body.classList.toggle('night', night);
    toggle.textContent = night ? '☀️ Day' : '🌙 Night';
    toggle.setAttribute('aria-pressed', String(night));
  };
  toggle.addEventListener('click', () => {
    store.setState({ night: !store.getState().night });
  });
  sync(store.getState());
  store.subscribe(sync);
  // Theme toggle was rendered after the pre-paint script ran; sync its state.
  if (window.__applyTheme) {
    window.__applyTheme(document.documentElement.dataset.theme || 'light');
  }
}
