import { escapeHtml } from "../utils/dom.js";
import { findCategory } from "../data/categories.js";
import { botanicalSprig } from "./ornaments.js";

/** Wajah kartu dipakai bersama oleh galeri dan fallback preview 3D. */
export function renderDesignFace(template) {
  const category = findCategory(template.category);
  const categoryLabel = category?.shortName ?? "Momen Lain";
  const floral = ["floral", "bloom", "rose", "sprig", "keepsake", "ribbon"].includes(
    template.motif,
  );

  return /* html */ `
    <div class="design-card__face design-card__face--${escapeHtml(template.motif)}">
      <span class="design-card__face-border" aria-hidden="true"></span>
      <span class="design-card__face-kicker">${escapeHtml(categoryLabel)}</span>
      <span class="design-card__motif design-card__motif--${escapeHtml(template.motif)}" aria-hidden="true">
        ${floral ? botanicalSprig("design-card__sprig") : ""}
      </span>
      <strong class="design-card__face-title">${escapeHtml(template.name)}</strong>
      <span class="design-card__face-rule" aria-hidden="true"></span>
      <span class="design-card__face-lines" aria-hidden="true"><i></i><i></i><i></i></span>
      <span class="design-card__face-brand">DEARLY</span>
    </div>
  `;
}

/**
 * Kartu katalog Tahap 2: preview stationery dengan kedalaman CSS 3D,
 * nama template, kategori, dan dua aksi yang benar-benar bekerja.
 */
export function renderDesignCard(template) {
  const category = findCategory(template.category);
  const categoryLabel = category?.shortName ?? "Momen Lain";

  return /* html */ `
    <article class="design-card tone-${escapeHtml(template.tone)}" data-design-id="${escapeHtml(template.id)}" data-category="${escapeHtml(template.category)}">
      <div class="design-card__stage" data-tilt>
        ${renderDesignFace(template)}
        <span class="design-card__depth" aria-hidden="true"></span>
      </div>

      <div class="design-card__body">
        <p class="design-card__category">${escapeHtml(categoryLabel)}</p>
        <h3>${escapeHtml(template.name)}</h3>
        <p class="design-card__description">${escapeHtml(template.description)}</p>
        <div class="design-card__actions">
          <button class="design-action design-action--preview" type="button" data-action="preview" data-id="${escapeHtml(template.id)}">
            Pratinjau
          </button>
          <button class="design-action design-action--customize" type="button" data-action="customize" data-id="${escapeHtml(template.id)}">
            Isi Desain Ini
          </button>
        </div>
      </div>
    </article>
  `;
}
