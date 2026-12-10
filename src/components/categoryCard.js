import { escapeHtml } from "../utils/dom.js";

/**
 * Kategori DEARLY dalam rak vertikal: nomor, nama, deskripsi, dan satu aksi.
 */
export function renderCategoryCard(category, index) {
  return /* html */ `
    <article
      class="showcase-card showcase-card--${escapeHtml(category.id)}"
      style="--card-delay: ${index * 45}ms"
    >
      <span class="showcase-card__index" aria-hidden="true">${String(index + 1).padStart(2, "0")}</span>
      <div class="showcase-card__body">
        <h2>${escapeHtml(category.name)}</h2>
        <p>${escapeHtml(category.description)}</p>
      </div>
      <a class="card-link" href="/choose-your-design?category=${encodeURIComponent(category.id)}">
        Lihat desain
        <i data-lucide="arrow-right" class="icon-sm" aria-hidden="true"></i>
      </a>
    </article>
  `;
}
