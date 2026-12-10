/** Footer sederhana dengan identitas DEARLY dan tautan halaman. */
export function renderFooter() {
  return /* html */ `
    <footer class="site-footer">
      <div class="container footer-simple">
        <a class="brand" href="/" aria-label="DEARLY — The Beauty of Little Things">
          <span class="brand-name" data-wordmark="dearly">dearly</span>
        </a>
        <p class="footer-simple__tagline">The Beauty of Little Things.</p>

        <nav class="footer-simple__links" aria-label="Navigasi bawah">
          <a href="/categories">Momen</a>
          <a href="/how-it-works">Cara Kerja</a>
          <a href="/choose-your-design">Desain</a>
        </nav>

        <p class="footer-simple__copy">&copy; 2026 DEARLY. Dibuat untuk hal-hal kecil.</p>
      </div>
    </footer>
  `;
}
