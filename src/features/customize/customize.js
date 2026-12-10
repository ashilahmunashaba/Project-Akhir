import { escapeHtml } from "../../utils/dom.js";
import { renderNavbar } from "../../components/navbar.js";
import { renderFooter } from "../../components/footer.js";
import { renderPageFrame } from "../../components/pageFrame.js";
import { findCategory } from "../../data/categories.js";

const TOOLS = [
  { id: "text", label: "Teks", icon: "type" },
  { id: "recipient", label: "Penerima & Pengirim", icon: "users" },
  { id: "message", label: "Pesan", icon: "message-square" },
  { id: "photos", label: "Foto", icon: "image" },
  { id: "colors", label: "Warna", icon: "palette" },
  { id: "fonts", label: "Font", icon: "pen-line" },
  { id: "decorations", label: "Dekorasi", icon: "sparkles" },
  { id: "music", label: "Musik", icon: "music" },
];

/** Tahap 3 — editor kartu dengan tiga area: alat, pratinjau, properti. */
export function renderCustomizePage(template) {
  const category = findCategory(template?.category ?? "");

  return /* html */ `
    <div class="page page--customize">
      ${renderPageFrame()}
      <a class="skip-link" href="#customize-content">Lewati ke konten utama</a>
      ${renderNavbar()}

      <main class="customize-main" id="customize-content">
        <div class="editor-wrap">
          <header class="editor-topbar">
            <div>
              <a class="back-link" href="/choose-your-design"><i data-lucide="arrow-left" aria-hidden="true"></i> Kembali ke pilihan desain</a>
              <h1>Isi Kartu Kamu</h1>
              <p class="editor-topbar__sub">${template ? `${escapeHtml(template.name)} · ${escapeHtml(category?.shortName ?? "Momen")}` : "Pilih desain untuk memulai."}</p>
            </div>
            <div class="editor-topbar__actions">
              <button class="editor-btn editor-btn--ghost" type="button" data-action="save-draft"><i data-lucide="save" aria-hidden="true"></i> Simpan Draf</button>
              <button class="editor-btn editor-btn--ghost" type="button" data-action="open-preview"><i data-lucide="eye" aria-hidden="true"></i> Lihat Kartu</button>
              <button class="editor-btn editor-btn--primary" type="button" data-action="continue">Lanjut <i data-lucide="arrow-right" aria-hidden="true"></i></button>
            </div>
          </header>

          ${
            template
              ? /* html */ `
                <div class="editor-shell" data-editor data-template-id="${escapeHtml(template.id)}" data-template-name="${escapeHtml(template.name)}">
                  <aside class="editor-panel editor-panel--tools" aria-label="Alat pengeditan">
                    <div class="editor-panel__heading">
                      <h2>Jadikan milikmu.</h2>
                    </div>
                    <nav class="editor-tool-list" aria-label="Bagian editor">
                      ${TOOLS.map(
                        (tool) => /* html */ `
                          <button class="editor-tool" type="button" data-tool="${tool.id}" aria-pressed="false">
                            <i data-lucide="${tool.icon}" aria-hidden="true"></i>
                            <span>${tool.label}</span>
                          </button>
                        `,
                      ).join("")}
                    </nav>
                    <div class="editor-tool-body" id="editor-tool-body"></div>
                  </aside>

                  <section class="editor-stage" aria-label="Pratinjau kartu langsung">
                    <div class="editor-stage__bar">
                      <span class="editor-stage__label">Pratinjau langsung</span>
                      <span class="editor-stage__template">${escapeHtml(template.name)}</span>
                    </div>
                    <div class="editor-stage__canvas" id="editor-preview" data-editor-preview></div>
                    <p class="editor-stage__hint">Klik teks, foto, atau dekorasi di kartu untuk mengatur propertinya.</p>
                  </section>

                  <aside class="editor-panel editor-panel--properties" aria-label="Properti">
                    <div class="editor-panel__heading">
                      <h2 id="editor-properties-title">Belum ada yang dipilih</h2>
                    </div>
                    <div class="editor-properties-body" id="editor-properties-body"></div>
                  </aside>
                </div>
              `
              : /* html */ `
                <section class="editor-empty">
                  <h2>Pilih desain dulu, ya.</h2>
                  <p>Desain yang kamu pilih akan dibuka di sini dengan seluruh detail aslinya.</p>
                  <a class="btn btn--primary" href="/choose-your-design">Pilih Desain <i data-lucide="arrow-right" aria-hidden="true"></i></a>
                </section>
              `
          }
        </div>
      </main>

      ${renderFooter()}

      <div class="editor-modal" id="editor-modal" hidden>
        <div class="editor-modal__backdrop" data-action="close-preview"></div>
        <div class="editor-modal__dialog" role="dialog" aria-modal="true" aria-labelledby="editor-modal-title">
          <header class="editor-modal__header">
            <div>
              <h2 id="editor-modal-title">Kartumu, ukuran penuh</h2>
            </div>
            <button class="editor-icon-btn" type="button" data-action="close-preview" aria-label="Tutup pratinjau"><i data-lucide="x" aria-hidden="true"></i></button>
          </header>
          <div class="editor-modal__stage" id="editor-modal-stage"></div>
          <p class="editor-modal__note">Opsi berbagi dibuka setelah Lanjut. Pratinjau ini untuk memeriksa desainmu.</p>
        </div>
      </div>
    </div>
  `;
}
