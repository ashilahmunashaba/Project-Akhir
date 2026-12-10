import { escapeHtml } from "./dom.js";
import { findCategory } from "../data/categories.js";
import { botanicalSprig } from "../components/ornaments.js";
import { fontStack } from "./cardData.js";
import { sanitizeSpotifyUrl } from "../spotify.js";

const FLORAL_MOTIFS = ["floral", "bloom", "rose", "sprig", "keepsake", "ribbon"];

function textStyle(item) {
  return `font-size:${item.size}px;left:${item.x}%;top:${item.y}%;`;
}

function cardText(item, className, placeholder) {
  return `
    <div class="editor-card__text ${className}${item.content.trim() ? "" : " is-empty"}" style="${textStyle(item)}">
      ${escapeHtml(item.content || placeholder)}
    </div>
  `;
}

/**
 * Markup DOM final memakai class editor yang sama supaya tampil persis seperti
 * perubahan terakhir di editor. Dipakai preview akhir, modal, dan halaman card.
 */
export function renderFinalCard(state, template, { interactive = false } = {}) {
  const category = findCategory(template?.category ?? "");
  const motif = template?.motif ?? "classic";
  const floral = FLORAL_MOTIFS.includes(motif);
  const musicUrl = sanitizeSpotifyUrl(state.musicUrl);
  const style = [
    `--tone-soft:${state.colors.background}`,
    `--tone-deep:${state.colors.accent}`,
    `--color-gold:${state.colors.accent}`,
    `--editor-text:${state.colors.text}`,
    `--editor-font:${fontStack(state.font)}`,
  ].join(";");

  return /* html */ `
    <article class="editor-card tone-${escapeHtml(template?.tone ?? "stone")} final-card${interactive ? " final-card--interactive" : ""}" style="${style}" data-final-card>
      <span class="editor-card__border" aria-hidden="true"></span>
      <span class="editor-card__motif design-card__motif--${escapeHtml(motif)}" aria-hidden="true">
        ${floral ? botanicalSprig("design-card__sprig") : ""}
      </span>
      <div class="editor-card__content">
        <p class="editor-card__kicker">${escapeHtml(category?.shortName ?? "Momen")}</p>
        ${cardText(state.recipient, "editor-card__recipient", "Untuk seseorang istimewa")}
        ${cardText(state.message, "editor-card__message", "Pesanmu akan muncul di sini.")}
        ${state.custom
          .map(
            (item) => `
              <div class="editor-card__text editor-card__custom" style="${textStyle(item)}">
                ${escapeHtml(item.content || "Tulisanmu di sini")}
              </div>
            `,
          )
          .join("")}
        ${cardText(state.sender, "editor-card__sender", "Dengan penuh cinta,")}
      </div>
      ${state.photos
        .map(
          (photo) => `
            <figure class="editor-photo" style="left:${photo.x}%;top:${photo.y}%;--photo-scale:${photo.scale}">
              <img src="${escapeHtml(photo.src)}" alt="${escapeHtml(photo.name || "Foto yang diunggah")}" />
            </figure>
          `,
        )
        .join("")}
      ${state.decorations
        .map(
          (item) => `
            <span class="editor-decoration editor-decoration--${item.type}" style="left:${item.x}%;top:${item.y}%;--deco-scale:${item.size}" aria-hidden="true"></span>
          `,
        )
        .join("")}
      ${
        musicUrl
          ? `<a class="editor-card__song" href="${escapeHtml(musicUrl)}" target="_blank" rel="noopener noreferrer" aria-label="Dengarkan lagu di Spotify">♪ Lagu untukmu</a>`
          : ""
      }
      <span class="editor-card__rule" aria-hidden="true"></span>
      <span class="editor-card__brand">DEARLY</span>
      <span class="editor-card__template">${escapeHtml(template?.name ?? "Kenangan kecil")}</span>
    </article>
  `;
}
