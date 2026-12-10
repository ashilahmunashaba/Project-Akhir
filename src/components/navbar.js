/** Navbar bersama: menu mengarah ke halaman masing-masing, bukan anchor. */
export function renderNavbar() {
  return /* html */ `
    <header class="site-header" id="site-header">
      <div class="container nav-inner">
        <a class="brand" href="/" aria-label="DEARLY — The Beauty of Little Things">
          <span class="brand-name" data-wordmark="dearly">dearly</span>
        </a>

        <nav class="nav-links" id="primary-nav" aria-label="Navigasi utama">
          <a href="/categories">Momen</a>
          <a href="/how-it-works">Cara Kerja</a>
          <a href="/choose-your-design">Desain</a>
        </nav>

        <div class="nav-actions">
          <a class="btn btn--primary btn--sm" href="/choose-your-design">
            Buat Kartu
            <i data-lucide="arrow-up-right" class="icon-sm" aria-hidden="true"></i>
          </a>
          <button
            class="nav-toggle"
            id="nav-toggle"
            type="button"
            aria-label="Buka menu"
            aria-expanded="false"
            aria-controls="primary-nav"
          >
            <i data-lucide="menu" aria-hidden="true"></i>
          </button>
        </div>
      </div>
    </header>
  `;
}
