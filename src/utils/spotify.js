/**
 * DEARLY — Utilitas Spotify.
 *
 * Tidak memakai API / OAuth: pengguna mencari lagu di Spotify sendiri, lalu
 * menempel tautan track/album/playlist. Kami hanya mengenali URL Spotify yang
 * valid dan membuat URL embed untuk pemutar.
 */

const SPOTIFY_TYPES = ["track", "album", "playlist", "episode", "show"];
const TYPE_LABELS = {
  track: "Lagu",
  album: "Album",
  playlist: "Playlist",
  episode: "Episode",
  show: "Podcast",
};

export const SPOTIFY_SEARCH_URL = "https://open.spotify.com/search";

/** Mengubah tautan/URI Spotify menjadi satu bentuk kanonik yang aman. */
export function sanitizeSpotifyUrl(input) {
  const raw = String(input ?? "").trim();
  if (!raw) return "";

  const uri = raw.match(
    new RegExp(`^spotify:(${SPOTIFY_TYPES.join("|")}):([a-zA-Z0-9]{22})$`, "i"),
  );
  if (uri) return `https://open.spotify.com/${uri[1].toLowerCase()}/${uri[2]}`;

  try {
    const url = new URL(raw);
    if (!/^(www\.)?open\.spotify\.com$/i.test(url.hostname)) return "";

    const match = url.pathname.match(
      new RegExp(`^/(?:embed/)?(${SPOTIFY_TYPES.join("|")})/([a-zA-Z0-9]{22})/?$`, "i"),
    );
    if (!match) return "";

    return `https://open.spotify.com/${match[1].toLowerCase()}/${match[2]}`;
  } catch {
    return "";
  }
}

/** URL iframe resmi Spotify untuk tautan yang sudah dikenali. */
export function getSpotifyEmbedUrl(input) {
  const canonical = sanitizeSpotifyUrl(input);
  if (!canonical) return null;
  return `${canonical.replace(
    "https://open.spotify.com/",
    "https://open.spotify.com/embed/",
  )}?utm_source=generator`;
}

/** Label pendek untuk ditampilkan di kartu/pemutar. */
export function spotifyTypeLabel(input) {
  const canonical = sanitizeSpotifyUrl(input);
  const match = canonical.match(
    new RegExp(`^https://open\\.spotify\\.com/(${SPOTIFY_TYPES.join("|")})/`, "i"),
  );
  return match ? TYPE_LABELS[match[1].toLowerCase()] : "Spotify";
}
