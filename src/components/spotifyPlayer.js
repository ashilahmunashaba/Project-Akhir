import { escapeHtml } from "../utils/dom.js";
import {
  getSpotifyEmbedUrl,
  sanitizeSpotifyUrl,
  spotifyTypeLabel,
} from "../utils/spotify.js";

/**
 * Pemutar Spotify ringkas. Dipakai di panel editor, halaman preview, dan
 * halaman penerima supaya lagu pilihan bisa langsung diputar.
 */
export function renderSpotifyPlayer(input) {
  const canonical = sanitizeSpotifyUrl(input);
  const embedUrl = getSpotifyEmbedUrl(canonical);
  if (!embedUrl) return "";

  const label = spotifyTypeLabel(canonical);

  return /* html */ `
    <div class="spotify-player">
      <div class="spotify-player__head">
        <span>${escapeHtml(label)} untukmu · Spotify</span>
        <a href="${escapeHtml(canonical)}" target="_blank" rel="noopener noreferrer">Buka di Spotify ↗</a>
      </div>
      <iframe
        src="${escapeHtml(embedUrl)}"
        width="100%"
        height="152"
        frameborder="0"
        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
        loading="lazy"
        title="Pemutar Spotify untuk kartu DEARLY"
      ></iframe>
    </div>
  `;
}
