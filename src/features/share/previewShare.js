import { escapeHtml } from "../../utils/dom.js";
import { renderNavbar } from "../../components/navbar.js";
import { renderFooter } from "../../components/footer.js";
import { renderPageFrame } from "../../components/pageFrame.js";
import { findCategory } from "../../data/categories.js";

/** Tahap 4 — preview kartu akhir, amplop 3D, dan panel berbagi. */
export function renderPreviewSharePage(template) {
  const category = findCategory(template?.category ?? "");
  const subtitle = template
    ? `${escapeHtml(template.name)} · ${escapeHtml(category?.shortName ?? "Momen")}`
    : "Pilih template di editor terlebih dahulu.";

  return /* html */ `
    <div class="page page--preview-share">
      ${renderPageFrame()}
      <a class="skip-link" href="#preview-share-content">Lewati ke konten utama</a>
      ${renderNavbar()}

      <main class="share-main" id="preview-share-content">
        <div class="share-wrap">
          <header class="share-topbar">
            <div>
              <a class="back-link" href="/customize${template ? `?template=${escapeHtml(template.id)}` : ""}">
                <i data-lucide="arrow-left" aria-hidden="true"></i> Kembali ke editor
              </a>
              <h1>Pratinjau &amp; Bagikan</h1>
              <p class="share-topbar__sub">${subtitle}</p>
            </div>
            <div class="share-topbar__actions">
              <button class="editor-btn editor-btn--ghost" type="button" data-action="open-preview">
                <i data-lucide="eye" aria-hidden="true"></i> Lihat Kartu
              </button>
              <button class="editor-btn editor-btn--primary" type="button" data-action="focus-share">
                <i data-lucide="send" aria-hidden="true"></i> Bagikan Kartu
              </button>
            </div>
          </header>

          ${
            template
              ? /* html */ `
                  <div class="share-layout">
                    <section class="share-panel" aria-labelledby="final-card-heading">
                      <div class="share-panel__heading">
                        <h2 id="final-card-heading">Kartumu, siap diberikan.</h2>
                      </div>
                      <div class="share-card-stage" data-final-stage>
                        <div class="share-card-loading">Menyiapkan kartu…</div>
                      </div>
                      <p class="share-panel__note" data-card-summary></p>
                      <div class="share-music" data-share-music hidden></div>
                    </section>

                    <aside class="share-panel share-panel--envelope" aria-labelledby="envelope-heading">
                      <div class="share-panel__heading">
                        <h2 id="envelope-heading">Buka kartumu.</h2>
                      </div>
                      <div class="envelope-stage" data-envelope-stage>
                        <div class="envelope-hint" data-envelope-hint>
                          <i data-lucide="hand-heart" aria-hidden="true"></i>
                          Sentuh amplop atau tombol di bawah
                        </div>
                      </div>
                      <div class="envelope-actions">
                        <button class="editor-btn editor-btn--primary" type="button" data-action="open-card">
                          <i data-lucide="sparkles" aria-hidden="true"></i> Buka Kartu
                        </button>
                        <button class="editor-btn editor-btn--ghost" type="button" data-action="replay-card" hidden>
                          <i data-lucide="rotate-ccw" aria-hidden="true"></i> Lihat lagi
                        </button>
                      </div>
                      <p class="share-panel__note" data-envelope-status role="status" aria-live="polite"></p>
                    </aside>
                  </div>

                  <section class="share-panel share-panel--actions" id="share-actions" aria-labelledby="share-heading">
                    <div class="share-panel__heading">
                      <h2 id="share-heading">Bagikan kartu ini.</h2>
                    </div>
                    <div class="share-actions">
                      <button class="editor-btn editor-btn--primary" type="button" data-action="copy-link">
                        <i data-lucide="link" aria-hidden="true"></i> Salin tautan
                      </button>
                      <a class="editor-btn editor-btn--ghost" data-action="whatsapp" href="#" target="_blank" rel="noopener noreferrer" aria-disabled="true">
                        <i data-lucide="message-circle" aria-hidden="true"></i> WhatsApp
                      </a>
                      <button class="editor-btn editor-btn--ghost" type="button" data-action="download">
                        <i data-lucide="download" aria-hidden="true"></i> Unduh gambar
                      </button>
                    </div>
                    <label class="share-link-row">
                      <span>Tautan kartu</span>
                      <input class="share-link-input" data-share-link type="text" readonly aria-label="Tautan kartu" />
                    </label>
                    <p class="share-status" data-share-status role="status" aria-live="polite"></p>
                    <details class="share-limit">
                      <summary>Tentang tautan kartu</summary>
                      <p>
                        Tautan dibuat mandiri: seluruh isi kartu ikut di dalam URL,
                        sehingga penerima bisa membukanya tanpa login dan tanpa
                        backend. Karena ukuran URL dibatasi browser, foto dikompres
                        kecil untuk tautan; bila tetap terlalu besar, foto tidak ikut
                        dan status akan memberi tahu. Tautan ini bukan short link dan
                        tidak disimpan di server.
                      </p>
                    </details>
                  </section>
                `
              : /* html */ `
                  <section class="share-empty">
                    <h2>Belum ada kartu untuk dilihat.</h2>
                    <p>Buka Pilih Desain, pilih template, lalu buat kartumu di editor.</p>
                    <a class="editor-btn editor-btn--primary" href="/choose-your-design">Pilih desain</a>
                  </section>
                `
          }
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
