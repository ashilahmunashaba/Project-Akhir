import { renderNavbar } from "../../components/navbar.js";
import { renderFooter } from "../../components/footer.js";
import { renderPageFrame } from "../../components/pageFrame.js";
import { categories } from "../../data/categories.js";

/** Halaman Tahap 2 — Pilih Desain. */
export function renderDesignsPage() {
  const filters = [
    { id: "all", label: "Semua Desain" },
    ...categories.map((category) => ({ id: category.id, label: category.shortName })),
  ];

  return /* html */ `
    <div class="page page--designs">
      ${renderPageFrame()}
      <a class="skip-link" href="#designs-catalog">Lewati ke daftar desain</a>
      ${renderNavbar()}

      <main class="designs-main">
        <section class="designs-intro">
          <div class="container">
            <a class="back-link" href="/"><i data-lucide="arrow-left" aria-hidden="true"></i> Kembali ke beranda</a>
            <h1>Pilih Desain Kartu</h1>
            <p class="designs-intro__subtitle">Temukan desain yang pas untuk momenmu.</p>
          </div>
        </section>

        <section class="designs-catalog" id="designs-catalog" aria-labelledby="design-catalog-heading">
          <div class="container">
            <h2 class="sr-only" id="design-catalog-heading">Katalog desain kartu</h2>
            <div class="design-filters" role="group" aria-label="Saring desain berdasarkan kategori">
              ${filters
                .map(
                  (filter) => /* html */ `
                    <button class="design-filter" type="button" data-filter="${filter.id}" aria-pressed="false">
                      ${filter.label}
                    </button>
                  `,
                )
                .join("")}
            </div>

            <div class="design-grid" id="design-grid" aria-live="polite"></div>
          </div>
        </section>
      </main>

      ${renderFooter()}

      <div class="design-modal" id="design-modal" role="dialog" aria-modal="true" aria-labelledby="design-modal-title" hidden>
        <div class="design-modal__backdrop" data-action="close-preview"></div>
        <div class="design-modal__panel">
          <button class="design-modal__close" type="button" data-action="close-preview" aria-label="Tutup pratinjau">
            <i data-lucide="x" aria-hidden="true"></i>
          </button>
          <div class="design-modal__stage" id="design-preview-stage" aria-hidden="true"></div>
          <div class="design-modal__info">
            <h2 id="design-modal-title"></h2>
            <p class="design-modal__description" id="design-modal-description"></p>
            <p class="design-modal__category" id="design-modal-category"></p>
            <button class="design-action design-action--customize" type="button" data-action="customize-modal">
              Isi Desain Ini
            </button>
            <p class="design-modal__hint">Tahap 03 membuka editor dengan desain ini dipilih.</p>
          </div>
        </div>
      </div>
    </div>
  `;
}
