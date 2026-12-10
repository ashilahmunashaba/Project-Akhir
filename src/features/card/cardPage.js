import { renderFooter } from "../../components/footer.js";
import { renderPageFrame } from "../../components/pageFrame.js";

/**
 * Halaman penerima — dibuka dari tautan /card#c=...
 * Tidak ada navbar editor dan tidak perlu login. Fokus penuh ke amplop + kartu.
 */
export function renderCardPage() {
  return /* html */ `
    <div class="page page--card">
      ${renderPageFrame()}
      <a class="skip-link" href="#card-content">Lewati ke konten utama</a>

      <main class="recipient-main" id="card-content">
        <div class="recipient-wrap">
          <header class="recipient-header">
            <a class="wordmark" href="/" aria-label="Beranda DEARLY">dearly</a>
            <p class="recipient-header__note">The Beauty of Little Things.</p>
          </header>

          <section class="recipient-stage" data-recipient-stage aria-labelledby="recipient-title">
            <div class="recipient-copy">
              <h1 id="recipient-title">Sebuah kartu untukmu.</h1>
              <p class="recipient-copy__lead" data-recipient-lead>
                Ada amplop kecil yang sedang menunggu untuk dibuka.
              </p>
            </div>

            <div class="envelope-stage envelope-stage--recipient" data-envelope-stage>
              <div class="envelope-hint" data-envelope-hint>
                <i data-lucide="hand-heart" aria-hidden="true"></i>
                Sentuh amplop untuk membuka
              </div>
            </div>

            <div class="recipient-actions" data-recipient-actions>
              <button class="editor-btn editor-btn--primary" type="button" data-action="open-card">
                <i data-lucide="sparkles" aria-hidden="true"></i> Buka Kartu
              </button>
            </div>
            <p class="recipient-status" data-envelope-status role="status" aria-live="polite"></p>
          </section>

          <section class="recipient-reveal" data-reveal-wrap hidden aria-label="Isi kartu">
            <div class="recipient-reveal__card" data-reveal-card></div>
            <div class="recipient-reveal__music" data-recipient-music hidden></div>
            <p class="recipient-reveal__note">Dibuat dengan penuh perhatian, untuk kamu.</p>
          </section>

          <div data-recipient-fallback hidden></div>
        </div>
      </main>

      ${renderFooter()}

      <div class="editor-modal" data-preview-modal hidden>
        <div class="editor-modal__backdrop" data-action="close-preview"></div>
        <div class="editor-modal__dialog" role="dialog" aria-modal="true" aria-label="Pratinjau kartu">
          <button class="editor-modal__close" type="button" data-action="close-preview" aria-label="Tutup pratinjau">
            <i data-lucide="x" aria-hidden="true"></i>
          </button>
          <div class="editor-modal__stage" data-preview-modal-stage></div>
        </div>
      </div>
    </div>
  `;
}
