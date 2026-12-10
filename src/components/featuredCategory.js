import { escapeHtml } from "../utils/dom.js";

/**
 * Baris Featured Collection: hanya nama kategori yang juga berfungsi sebagai
 * tombol pemilihan kategori yang sudah ada.
 */
export function renderFeaturedCategory(category) {
  return /* html */ `
    <button class="featured-item" type="button" data-category="${escapeHtml(category.id)}">
      ${escapeHtml(category.name)}
    </button>
  `;
}
