import { escapeHtml } from "../utils/dom.js";
import { botanicalSprig } from "./ornaments.js";

/** Mockup koleksi: kertas bertekstur, gold foil, emboss, satin dan mutiara. */
export function renderTemplateCard(template) {
  const styles = template.styles
    .map((style) => `<span class="style-chip">${escapeHtml(style)}</span>`)
    .join("");
  const hasBotanical = template.variant === "timeless" || template.variant === "romantic";
  const hasRibbon = template.variant === "romantic" || template.variant === "celebration";

  return /* html */ `
    <article class="template-card template-card--${escapeHtml(template.variant)} tone-${escapeHtml(template.tone)}">
      <div class="template-card__preview" aria-hidden="true">
        <span class="template-placeholder-label">Pratinjau desain · Contoh</span>
        <span class="mockup-stage">
          <span class="mockup-sheet mockup-sheet--back"></span>
          <span class="mockup-sheet mockup-sheet--front">
            <span class="mockup-sheet__ornament"><i data-lucide="${escapeHtml(template.ornament)}"></i></span>
            <span class="mockup-sheet__inner">
              <span class="mockup-sheet__kicker">${escapeHtml(template.sheetKicker)}</span>
              <span class="mockup-sheet__title">${escapeHtml(template.sheetTitle)}</span>
              <span class="mockup-sheet__rule"></span>
              <span class="mockup-sheet__lines">
                <span></span><span></span><span></span>
              </span>
              <span class="mockup-sheet__emboss">DEARLY</span>
            </span>
            ${hasBotanical ? botanicalSprig("mockup-sprig") : ""}
          </span>
          ${hasRibbon ? '<span class="mockup-ribbon"></span>' : ""}
          <span class="mockup-pearl mockup-pearl--a"></span>
          <span class="mockup-pearl mockup-pearl--b"></span>
        </span>
      </div>
      <div class="template-card__body">
        <div class="template-card__meta">
          <span>${escapeHtml(template.category)}</span>
          <span class="style-chips">${styles}</span>
        </div>
        <h3>${escapeHtml(template.name)}</h3>
        <p>${escapeHtml(template.description)}</p>
        <button class="card-link" type="button" data-template="${escapeHtml(template.id)}">
          <span>Lihat Koleksi</span>
          <i data-lucide="arrow-up-right" class="icon-sm" aria-hidden="true"></i>
        </button>
      </div>
    </article>
  `;
}
