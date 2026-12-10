/**
 * DEARLY — Data kartu Tahap 4.
 *
 * Satu format kartu dipakai editor, preview akhir, halaman penerima, dan
 * unduhan gambar. Tautan publik belum punya backend: payload kartu dikirim
 * lewat fragment URL (#c=...). Ini benar-benar bisa dibuka penerima tanpa
 * login, tetapi ukurannya dibatasi dan foto dikompres khusus untuk tautan.
 */

import { findDesignTemplate } from "../data/designTemplates.js";
import { sanitizeSpotifyUrl } from "../spotify.js";

export const DRAFT_PREFIX = "dearly:customize-draft:";
export const CARD_PREFIX = "dearly:card:";
export const CARD_LATEST_KEY = "dearly:card:latest";
export const CARD_HASH_KEY = "c";
export const LINK_LIMIT = 1800;

export const FONTS = [
  { id: "playfair", label: "Playfair Display", stack: "'Playfair Display', Georgia, serif" },
  { id: "bodoni", label: "Bodoni Moda", stack: "'Bodoni Moda', Georgia, serif" },
  { id: "cormorant", label: "Cormorant Garamond", stack: "'Cormorant Garamond', Georgia, serif" },
  { id: "manrope", label: "Manrope", stack: "'Manrope', sans-serif" },
];

export const DECORATION_TYPES = ["flower", "ribbon", "spark", "heart"];

function clamp(value, min, max) {
  const number = Number(value);
  if (!Number.isFinite(number)) return min;
  return Math.min(max, Math.max(min, number));
}

function safeColor(value, fallback) {
  return /^#[0-9a-f]{6}$/i.test(String(value)) ? String(value).toLowerCase() : fallback;
}

function safeText(value, max) {
  return String(value ?? "").slice(0, max);
}

export function fontStack(id) {
  return (FONTS.find((font) => font.id === id) ?? FONTS[0]).stack;
}

export function makeId(prefix) {
  const random =
    typeof crypto !== "undefined" && crypto.randomUUID
      ? crypto.randomUUID().slice(0, 8)
      : Math.random().toString(36).slice(2, 10);
  return `${prefix}-${random}`;
}

export function defaultCardState(template) {
  return {
    templateId: template.id,
    templateName: template.name,
    recipient: { content: "", size: 28, x: 50, y: 44 },
    sender: { content: "", size: 14, x: 50, y: 79 },
    message: { content: "", size: 14, x: 50, y: 61 },
    custom: [],
    photos: [],
    decorations: [],
    colors: {
      text: "#10233B",
      background: "#FBF4E7",
      accent: "#2457A6",
    },
    font: "playfair",
    musicUrl: "",
  };
}

function sanitizeTextItem(value, fallback, max) {
  return {
    content: safeText(value?.content, max),
    size: clamp(value?.size ?? fallback.size, 10, 52),
    x: clamp(value?.x ?? fallback.x, 5, 95),
    y: clamp(value?.y ?? fallback.y, 5, 95),
  };
}

/** Normalisasi semua sumber data: draft editor, snapshot, maupun payload tautan. */
export function normalizeCardState(raw, template) {
  const base = defaultCardState(template);
  if (!raw || typeof raw !== "object") return base;

  return {
    ...base,
    templateId: template.id,
    templateName: template.name,
    recipient: sanitizeTextItem(raw.recipient, base.recipient, 80),
    sender: sanitizeTextItem(raw.sender, base.sender, 80),
    message: sanitizeTextItem(raw.message, base.message, 600),
    custom: Array.isArray(raw.custom)
      ? raw.custom.slice(0, 12).map((item) => ({
          id: makeId("text"),
          ...sanitizeTextItem(item, { size: 16, x: 50, y: 68 }, 160),
        }))
      : [],
    photos: Array.isArray(raw.photos)
      ? raw.photos
          .filter(
            (photo) =>
              typeof photo?.src === "string" &&
              /^data:image\/(jpeg|png|webp);base64,/i.test(photo.src),
          )
          .slice(0, 6)
          .map((photo) => ({
            id: makeId("photo"),
            src: photo.src,
            name: safeText(photo.name, 80),
            x: clamp(photo.x, 5, 95),
            y: clamp(photo.y, 5, 95),
            scale: clamp(photo.scale, 0.4, 1.7),
          }))
      : [],
    decorations: Array.isArray(raw.decorations)
      ? raw.decorations
          .filter((item) => DECORATION_TYPES.includes(item?.type))
          .slice(0, 10)
          .map((item) => ({
            id: makeId("deco"),
            type: item.type,
            x: clamp(item.x, 5, 95),
            y: clamp(item.y, 5, 95),
            size: clamp(item.size, 0.6, 2.2),
          }))
      : [],
    colors: {
      text: safeColor(raw.colors?.text, base.colors.text),
      background: safeColor(raw.colors?.background, base.colors.background),
      accent: safeColor(raw.colors?.accent, base.colors.accent),
    },
    font: FONTS.some((font) => font.id === raw.font) ? raw.font : base.font,
    musicUrl: sanitizeSpotifyUrl(raw.musicUrl),
  };
}

export function loadDraft(template) {
  if (!template) return { state: null, found: false };
  try {
    const raw = JSON.parse(window.sessionStorage.getItem(DRAFT_PREFIX + template.id) ?? "null");
    if (!raw || raw.templateId !== template.id) {
      return { state: defaultCardState(template), found: false };
    }
    return { state: normalizeCardState(raw, template), found: true };
  } catch {
    return { state: defaultCardState(template), found: false };
  }
}

export function loadSnapshot(template) {
  if (!template) return { state: null, found: false };
  try {
    const raw = JSON.parse(window.localStorage.getItem(CARD_PREFIX + template.id) ?? "null");
    if (!raw || raw.templateId !== template.id) return { state: null, found: false };
    return { state: normalizeCardState(raw, template), found: true };
  } catch {
    return { state: null, found: false };
  }
}

/** Snapshot lokal dipakai sebagai cadangan bila sessionStorage draft hilang. */
export function saveSnapshot(state, template) {
  try {
    const payload = { ...state, templateId: template.id, savedAt: Date.now() };
    window.localStorage.setItem(CARD_PREFIX + template.id, JSON.stringify(payload));
    window.localStorage.setItem(
      CARD_LATEST_KEY,
      JSON.stringify({ templateId: template.id, savedAt: payload.savedAt }),
    );
    return { saved: true, withoutPhotos: false };
  } catch (error) {
    const quota =
      error instanceof DOMException &&
      (error.name === "QuotaExceededError" || error.name === "NS_ERROR_DOM_QUOTA_REACHED");
    if (quota) {
      try {
        const lean = { ...state, photos: state.photos.map((photo) => ({ ...photo, src: "" })) };
        window.localStorage.setItem(CARD_PREFIX + template.id, JSON.stringify(lean));
        window.localStorage.setItem(
          CARD_LATEST_KEY,
          JSON.stringify({ templateId: template.id, savedAt: Date.now() }),
        );
        return { saved: true, withoutPhotos: state.photos.length > 0 };
      } catch {
        return { saved: false, withoutPhotos: false };
      }
    }
    return { saved: false, withoutPhotos: false };
  }
}

function toBase64Url(value) {
  const bytes = new TextEncoder().encode(value);
  let binary = "";
  for (let index = 0; index < bytes.length; index += 4096) {
    binary += String.fromCharCode(...bytes.subarray(index, index + 4096));
  }
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromBase64Url(value) {
  const normalized = value.replace(/-/g, "+").replace(/_/g, "/");
  const padded = normalized.padEnd(Math.ceil(normalized.length / 4) * 4, "=");
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let index = 0; index < binary.length; index += 1) bytes[index] = binary.charCodeAt(index);
  return new TextDecoder().decode(bytes);
}

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error("Gambar tidak bisa dibaca."));
    image.src = src;
  });
}

async function shrinkPhotos(state, maxSide, quality) {
  const photos = [];
  for (const photo of state.photos) {
    const image = await loadImage(photo.src);
    const ratio = Math.min(1, maxSide / Math.max(image.width, image.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(image.width * ratio));
    canvas.height = Math.max(1, Math.round(image.height * ratio));
    const context = canvas.getContext("2d");
    context.fillStyle = "#FFFEFc";
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.drawImage(image, 0, 0, canvas.width, canvas.height);
    // WebP jauh lebih pendek untuk payload URL; browser lama fallback ke PNG.
    let src = canvas.toDataURL("image/webp", quality);
    if (!src.startsWith("data:image/webp")) src = canvas.toDataURL("image/jpeg", quality);
    photos.push({ ...photo, src });
  }
  return { ...state, photos };
}

function encodePayload(state, template) {
  const payload = {
    v: 1,
    template: template.id,
    card: {
      recipient: state.recipient,
      sender: state.sender,
      message: state.message,
      custom: state.custom,
      photos: state.photos,
      decorations: state.decorations,
      colors: state.colors,
      font: state.font,
      musicUrl: sanitizeSpotifyUrl(state.musicUrl),
    },
  };
  return toBase64Url(JSON.stringify(payload));
}

/**
 * Tautan mandiri: seluruh kartu ikut di fragment URL. Foto diperkecil bertahap
 * supaya URL tetap praktis; bila tetap terlalu panjang, foto tidak ikut dan
 * pemanggil diberi tahu dengan jujur.
 */
export async function buildCardLink(state, template) {
  const makeUrl = (encoded) => `${window.location.origin}/card#${CARD_HASH_KEY}=${encoded}`;

  for (const [maxSide, quality] of [
    [160, 0.55],
    [96, 0.45],
  ]) {
    const candidate = await shrinkPhotos(state, maxSide, quality);
    const encoded = encodePayload(candidate, template);
    if (encoded.length <= LINK_LIMIT) {
      return { url: makeUrl(encoded), photosIncluded: state.photos.length > 0, length: encoded.length };
    }
  }

  const withoutPhotos = { ...state, photos: [] };
  const encoded = encodePayload(withoutPhotos, template);
  return {
    url: makeUrl(encoded),
    photosIncluded: false,
    photosOmitted: state.photos.length > 0,
    length: encoded.length,
  };
}

/** Membaca payload dari #c= tanpa backend, login, atau sessionStorage. */
export function readCardFromHash() {
  const hash = window.location.hash.replace(/^#/, "");
  const params = new URLSearchParams(hash);
  const encoded = params.get(CARD_HASH_KEY);
  if (!encoded) return { state: null, template: null, error: "empty" };
  if (encoded.length > LINK_LIMIT * 2) {
    return { state: null, template: null, error: "invalid" };
  }

  try {
    const payload = JSON.parse(fromBase64Url(encoded));
    if (payload?.v !== 1 || !payload?.card) return { state: null, template: null, error: "invalid" };
    const template = findDesignTemplate(payload.template);
    if (!template) return { state: null, template: null, error: "template" };
    return { state: normalizeCardState(payload.card, template), template, error: null };
  } catch {
    return { state: null, template: null, error: "invalid" };
  }
}

export function whatsappUrl(link, template) {
  const text = `Kenangan kecil dari DEARLY — ${template?.name ?? "sebuah kartu untukmu"}\n${link}`;
  return `https://wa.me/?text=${encodeURIComponent(text)}`;
}
