import { escapeHtml } from "../utils/dom.js";

export function renderSectionHeading({ eyebrow, title, description, align = "left" }) {
  return /* html */ `
    <div class="section-heading section-heading--${escapeHtml(align)}">
      <p class="eyebrow"><span class="eyebrow__dot"></span>${escapeHtml(eyebrow)}</p>
      <h2>${escapeHtml(title)}</h2>
      ${description ? `<p class="section-heading__description">${escapeHtml(description)}</p>` : ""}
    </div>
  `;
}
