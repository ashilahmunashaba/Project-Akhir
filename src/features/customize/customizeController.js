import {
  createIcons,
  Flower2,
  Heart,
  Plus,
  Ribbon,
  Sparkles,
  Trash2,
  Upload,
} from "lucide";
import { qs, qsa, escapeHtml } from "../../utils/dom.js";
import { showToast } from "../../utils/toast.js";
import { findCategory } from "../../data/categories.js";
import { botanicalSprig } from "../../components/ornaments.js";
import {
  SPOTIFY_SEARCH_URL,
  sanitizeSpotifyUrl,
} from "../../utils/spotify.js";
import { renderSpotifyPlayer } from "../../components/spotifyPlayer.js";

const editorIcons = { Flower2, Heart, Plus, Ribbon, Sparkles, Trash2, Upload };

const DRAFT_PREFIX = "dearly:customize-draft:";

const FONTS = [
  {
    id: "playfair",
    label: "Playfair Display",
    stack: "'Playfair Display', Georgia, serif",
  },
  {
    id: "bodoni",
    label: "Bodoni Moda",
    stack: "'Bodoni Moda', Georgia, serif",
  },
  {
    id: "cormorant",
    label: "Cormorant Garamond",
    stack: "'Cormorant Garamond', Georgia, serif",
  },
  { id: "manrope", label: "Manrope", stack: "'Manrope', sans-serif" },
];

const SWATCHES = {
  "colors.text": [
    { value: "#10233B", label: "Tinta biru" },
    { value: "#08172A", label: "Tinta pekat" },
    { value: "#C43B29", label: "Merah pos" },
    { value: "#2457A6", label: "Biru pos" },
  ],
  "colors.background": [
    { value: "#FBF4E7", label: "Kertas terang" },
    { value: "#F1E6D2", label: "Kertas kraft" },
    { value: "#E5D5B8", label: "Kertas tua" },
    { value: "#FFFDF7", label: "Putih bersih" },
  ],
  "colors.accent": [
    { value: "#C43B29", label: "Merah pos" },
    { value: "#2457A6", label: "Biru pos" },
    { value: "#10233B", label: "Tinta biru" },
    { value: "#8A765D", label: "Garis coklat" },
  ],
};

const FLORAL_MOTIFS = [
  "floral",
  "bloom",
  "rose",
  "sprig",
  "keepsake",
  "ribbon",
];
const DECORATIONS = [
  { type: "flower", label: "Bunga" },
  { type: "ribbon", label: "Pita" },
  { type: "spark", label: "Cahaya" },
  { type: "heart", label: "Hati" },
];

function uid(prefix) {
  const random =
    typeof crypto !== "undefined" && crypto.randomUUID
      ? crypto.randomUUID().slice(0, 8)
      : Math.random().toString(36).slice(2, 10);
  return `${prefix}-${random}`;
}

function clamp(value, min, max) {
  const number = Number(value);
  if (!Number.isFinite(number)) return min;
  return Math.min(max, Math.max(min, number));
}

function safeColor(value, fallback) {
  return /^#[0-9a-f]{6}$/i.test(String(value))
    ? String(value).toLowerCase()
    : fallback;
}

function safeText(value, max) {
  return String(value ?? "").slice(0, max);
}

function fontStack(id) {
  return (FONTS.find((font) => font.id === id) ?? FONTS[0]).stack;
}

function defaultState(template) {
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
      text: "#49362F",
      background: "#FBF8F3",
      accent: "#B69A73",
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

function loadDraft(template) {
  const base = defaultState(template);

  try {
    const draft = JSON.parse(
      window.sessionStorage.getItem(DRAFT_PREFIX + template.id) ?? "null",
    );

    if (!draft || draft.templateId !== template.id) return base;

    return {
      ...base,

      recipient: sanitizeTextItem(draft.recipient, base.recipient, 80),
      sender: sanitizeTextItem(draft.sender, base.sender, 80),
      message: sanitizeTextItem(draft.message, base.message, 600),

      custom: Array.isArray(draft.custom)
        ? draft.custom.slice(0, 12).map((item) => ({
            id: uid("text"),
            ...sanitizeTextItem(item, { size: 16, x: 50, y: 68 }, 160),
          }))
        : [],

      photos: Array.isArray(draft.photos)
        ? draft.photos
            .filter(
              (photo) =>
                typeof photo?.src === "string" &&
                photo.src.startsWith("data:image/"),
            )
            .slice(0, 6)
            .map((photo) => ({
              id: uid("photo"),
              src: photo.src,
              name: safeText(photo.name, 80),
              x: clamp(photo.x, 5, 95),
              y: clamp(photo.y, 5, 95),
              scale: clamp(photo.scale, 0.4, 1.7),
            }))
        : [],

      decorations: Array.isArray(draft.decorations)
        ? draft.decorations
            .filter((item) =>
              DECORATIONS.some((decoration) => decoration.type === item?.type),
            )
            .slice(0, 10)
            .map((item) => ({
              id: uid("deco"),
              type: item.type,
              x: clamp(item.x, 5, 95),
              y: clamp(item.y, 5, 95),
              size: clamp(item.size, 0.6, 2.2),
            }))
        : [],

      colors: {
        text: safeColor(draft.colors?.text, base.colors.text),
        background: safeColor(draft.colors?.background, base.colors.background),
        accent: safeColor(draft.colors?.accent, base.colors.accent),
      },

      font: FONTS.some((font) => font.id === draft.font)
        ? draft.font
        : base.font,

      musicUrl: sanitizeSpotifyUrl(draft.musicUrl),
    };
  } catch {
    return base;
  }
}

function persistDraft(state) {
  const key = DRAFT_PREFIX + state.templateId;
  try {
    window.sessionStorage.setItem(key, JSON.stringify(state));
    return { saved: true, withoutPhotos: false };
  } catch (error) {
    const quotaError =
      error instanceof DOMException &&
      (error.name === "QuotaExceededError" ||
        error.name === "NS_ERROR_DOM_QUOTA_REACHED");
    if (quotaError) {
      try {
        const lean = {
          ...state,
          photos: state.photos.map((photo) => ({ ...photo, src: "" })),
        };
        window.sessionStorage.setItem(key, JSON.stringify(lean));
        return { saved: true, withoutPhotos: state.photos.length > 0 };
      } catch {
        return { saved: false, withoutPhotos: false };
      }
    }
    return { saved: false, withoutPhotos: false };
  }
}

function resolveItem(root, parts) {
  let current = root;
  for (const part of parts) {
    if (Array.isArray(current))
      current = current.find((item) => item.id === part);
    else current = current?.[part];
    if (current == null) return null;
  }
  return current;
}

function getByPath(state, path) {
  return resolveItem(state, String(path).split("."));
}

function setByPath(state, path, value) {
  const parts = String(path).split(".");
  const parent = resolveItem(state, parts.slice(0, -1));
  if (parent && typeof parent === "object") parent[parts.at(-1)] = value;
}

function textTarget(state, id) {
  if (["recipient", "sender", "message"].includes(id)) {
    return { item: state[id], base: `text.${id}`, canDelete: false, label: id };
  }
  const item = state.custom.find((entry) => entry.id === id);
  if (!item) return null;
  return { item, base: `custom.${id}`, canDelete: true, label: "Teks tambahan" };
}

function renderTextValue(state, path) {
  return escapeHtml(getByPath(state, path) ?? "");
}

function rangeField(label, path, value, min, max, step = 1, suffix = "") {
  return /* html */ `
    <label class="editor-field">
      <span class="editor-field__label">${label}</span>
      <span class="editor-range">
        <input type="range" min="${min}" max="${max}" step="${step}" value="${value}" data-path="${path}" />
        <output data-output="${path}">${value}${suffix}</output>
      </span>
    </label>
  `;
}

function swatchGroup(path, label) {
  const swatches = SWATCHES[path] ?? [];
  return /* html */ `
    <fieldset class="editor-field editor-swatches">
      <legend class="editor-field__label">${label}</legend>
      <div class="editor-swatches__row">
        ${swatches
          .map(
            (swatch) => /* html */ `
              <button
                class="editor-swatch${getByPath(swatchState, path) === swatch.value.toLowerCase() ? " is-active" : ""}"
                type="button"
                style="--swatch:${swatch.value}"
                data-action="pick-color"
                data-path="${path}"
                data-value="${swatch.value}"
                aria-label="${swatch.label}"
                title="${swatch.label}"
              ></button>
            `,
          )
          .join("")}
      </div>
    </fieldset>
  `;
}

let swatchState = null;

function renderColorFields(prefix = "") {
  return /* html */ `
    ${swatchGroup("colors.text", "Warna teks")}
    ${swatchGroup("colors.background", "Warna kartu")}
    ${swatchGroup("colors.accent", "Aksen")}
    <label class="editor-field">
      <span class="editor-field__label">Warna teks khusus</span>
      <input type="color" value="${getByPath(swatchState, "colors.text")}" data-path="colors.text" data-color="true" />
    </label>
    <label class="editor-field">
      <span class="editor-field__label">Latar khusus</span>
      <input type="color" value="${getByPath(swatchState, "colors.background")}" data-path="colors.background" data-color="true" />
    </label>
    <label class="editor-field">
      <span class="editor-field__label">Aksen khusus</span>
      <input type="color" value="${getByPath(swatchState, "colors.accent")}" data-path="colors.accent" data-color="true" />
    </label>
    ${prefix}
  `;
}

function renderFontFields() {
  return /* html */ `
    <label class="editor-field">
      <span class="editor-field__label">Jenis huruf kartu</span>
      <select data-path="font">
        ${FONTS.map(
          (font) =>
            `<option value="${font.id}"${swatchState.font === font.id ? " selected" : ""}>${font.label}</option>`,
        ).join("")}
      </select>
    </label>
    <p class="editor-font-sample" style="font-family:${fontStack(swatchState.font)}">Hal kecil, dikatakan dengan indah.</p>
  `;
}

function renderRecipientFields() {
  return /* html */ `
    <label class="editor-field">
      <span class="editor-field__label">Nama penerima</span>
      <input type="text" maxlength="80" placeholder="Untuk seseorang istimewa" value="${renderTextValue(swatchState, "recipient.content")}" data-path="recipient.content" />
    </label>
    <label class="editor-field">
      <span class="editor-field__label">Nama pengirim</span>
      <input type="text" maxlength="80" placeholder="Dengan penuh cinta" value="${renderTextValue(swatchState, "sender.content")}" data-path="sender.content" />
    </label>
    <p class="editor-field__hint">Kedua nama langsung muncul di kartu.</p>
  `;
}

function renderMessageFields() {
  return /* html */ `
    <label class="editor-field">
      <span class="editor-field__label">Pesan personal</span>
      <textarea rows="5" maxlength="600" placeholder="Tulis sesuatu dari hati..." data-path="message.content">${renderTextValue(swatchState, "message.content")}</textarea>
    </label>
  `;
}

function renderPhotoList() {
  if (!swatchState.photos.length)
    return `<p class="editor-empty-list">Belum ada foto.</p>`;
  return /* html */ `
    <ul class="editor-list">
      ${swatchState.photos
        .map(
          (photo) => /* html */ `
            <li>
              <button type="button" class="editor-list__item" data-select-item="photo:${photo.id}">
                <span>${escapeHtml(photo.name || "Foto")}</span>
              </button>
              <button type="button" class="editor-list__delete" data-action="delete-selected" data-id="${photo.id}" aria-label="Hapus foto"><i data-lucide="trash-2" aria-hidden="true"></i></button>
            </li>
          `,
        )
        .join("")}
    </ul>
  `;
}

function renderDecorationList() {
  if (!swatchState.decorations.length)
    return `<p class="editor-empty-list">Belum ada dekorasi.</p>`;
  return /* html */ `
    <ul class="editor-list">
      ${swatchState.decorations
        .map(
          (item) => /* html */ `
            <li>
              <button type="button" class="editor-list__item" data-select-item="decoration:${item.id}">
                <span>${DECORATIONS.find((entry) => entry.type === item.type)?.label ?? item.type}</span>
              </button>
              <button type="button" class="editor-list__delete" data-action="delete-selected" data-id="${item.id}" aria-label="Hapus dekorasi"><i data-lucide="trash-2" aria-hidden="true"></i></button>
            </li>
          `,
        )
        .join("")}
    </ul>
  `;
}

function renderTextList() {
  const special = [
    { id: "recipient", label: "Penerima" },
    { id: "message", label: "Pesan" },
    { id: "sender", label: "Pengirim" },
  ];
  return /* html */ `
    <ul class="editor-list">
      ${special
        .map(
          (item) => /* html */ `
            <li>
              <button type="button" class="editor-list__item" data-select-item="text:${item.id}"><span>${item.label}</span></button>
            </li>
          `,
        )
        .join("")}
      ${swatchState.custom
        .map(
          (item) => /* html */ `
            <li>
              <button type="button" class="editor-list__item" data-select-item="text:${item.id}">
                <span>${escapeHtml(item.content || "Teks tambahan")}</span>
              </button>
              <button type="button" class="editor-list__delete" data-action="delete-selected" data-id="${item.id}" aria-label="Hapus teks"><i data-lucide="trash-2" aria-hidden="true"></i></button>
            </li>
          `,
        )
        .join("")}
    </ul>
  `;
}

function paintIcons(scope) {
  createIcons({ icons: editorIcons, root: scope });
}

/** Panel kanan: properti elemen yang sedang dipilih di kartu. */
function renderSelectedProperties(ui) {
  if (!ui.selected) {
    return `<p class="editor-empty-list">Pilih teks, foto, atau dekorasi di kartu untuk mengaturnya.</p>`;
  }

  const { kind, id } = ui.selected;

  if (kind === "text") {
    const target = textTarget(swatchState, id);
    if (!target) return "";
    const base = target.base;
    return /* html */ `
      <label class="editor-field">
        <span class="editor-field__label">Isi teks</span>
        <textarea rows="3" maxlength="160" data-path="${escapeHtml(base)}.content">${renderTextValue(swatchState, `${base}.content`)}</textarea>
      </label>
      ${rangeField("Ukuran", `${base}.size`, target.item.size, 10, 52, 1, " px")}
      ${rangeField("Posisi X", `${base}.x`, target.item.x, 5, 95, 1, "%")}
      ${rangeField("Posisi Y", `${base}.y`, target.item.y, 5, 95, 1, "%")}
      ${
        target.canDelete
          ? `<button class="editor-add editor-add--danger" type="button" data-action="delete-selected" data-id="${escapeHtml(id)}">Hapus teks</button>`
          : ""
      }
    `;
  }

  if (kind === "photo") {
    const item = swatchState.photos.find((photo) => photo.id === id);
    if (!item) return "";
    return /* html */ `
      ${rangeField("Ukuran", `photos.${escapeHtml(id)}.scale`, item.scale, 0.4, 1.7, 0.1, "×")}
      ${rangeField("Posisi X", `photos.${escapeHtml(id)}.x`, item.x, 5, 95, 1, "%")}
      ${rangeField("Posisi Y", `photos.${escapeHtml(id)}.y`, item.y, 5, 95, 1, "%")}
      <button class="editor-add editor-add--danger" type="button" data-action="delete-selected" data-id="${escapeHtml(id)}">Hapus foto</button>
    `;
  }

  if (kind === "decoration") {
    const item = swatchState.decorations.find((decoration) => decoration.id === id);
    if (!item) return "";
    return /* html */ `
      ${rangeField("Ukuran", `decorations.${escapeHtml(id)}.size`, item.size, 0.6, 2.2, 0.1, "×")}
      ${rangeField("Posisi X", `decorations.${escapeHtml(id)}.x`, item.x, 5, 95, 1, "%")}
      ${rangeField("Posisi Y", `decorations.${escapeHtml(id)}.y`, item.y, 5, 95, 1, "%")}
      <button class="editor-add editor-add--danger" type="button" data-action="delete-selected" data-id="${escapeHtml(id)}">Hapus dekorasi</button>
    `;
  }

  return "";
}

function renderToolBody(tool) {
  if (tool === "text") {
    return /* html */ `
      ${renderTextList()}
      <button class="editor-add" type="button" data-action="add-text">
        <i data-lucide="plus" aria-hidden="true"></i> Tambah teks
      </button>
    `;
  }

  if (tool === "recipient") return renderRecipientFields();

  if (tool === "message") return renderMessageFields();

  if (tool === "photos") {
    return /* html */ `
      <label class="editor-upload">
        <input type="file" accept="image/jpeg,image/png,image/webp" multiple data-action="upload-photo" />
        <i data-lucide="upload" aria-hidden="true"></i>
        <span>Unggah foto</span>
      </label>
      ${renderPhotoList()}
    `;
  }

  if (tool === "colors") return renderColorFields();

  if (tool === "fonts") return renderFontFields();

  if (tool === "decorations") {
    return /* html */ `
      <div class="editor-decoration-picker">
        ${DECORATIONS.map(
          (decoration) => /* html */ `
            <button class="editor-add editor-add--small" type="button" data-action="add-decoration" data-type="${decoration.type}">
              <i data-lucide="${decoration.type === "flower" ? "flower-2" : decoration.type === "ribbon" ? "ribbon" : decoration.type === "heart" ? "heart" : "sparkles"}" aria-hidden="true"></i>
              ${decoration.label}
            </button>
          `,
        ).join("")}
      </div>
      ${renderDecorationList()}
    `;
  }

  if (tool === "music") {
    const musicUrl = sanitizeSpotifyUrl(swatchState.musicUrl);
    return /* html */ `
      <div class="editor-music">
        <p class="editor-field__hint">
          Tambahkan lagu agar kartu terasa lebih personal.
        </p>

        <a
          class="editor-add editor-add--small editor-music__search"
          href="${SPOTIFY_SEARCH_URL}"
          target="_blank"
          rel="noopener noreferrer"
        >Cari lagu di Spotify ↗</a>

        <label class="editor-field">
          <span class="editor-field__label">Link lagu Spotify</span>
          <input
            type="url"
            placeholder="https://open.spotify.com/track/..."
            value="${escapeHtml(musicUrl)}"
            data-path="musicUrl"
            spellcheck="false"
          />
        </label>

        <p class="editor-field__hint">
          Di Spotify: cari lagu → <strong>Bagikan</strong> → <strong>Salin tautan lagu</strong>,
          lalu tempel di sini. Tautan album dan playlist juga bisa.
        </p>

        <div data-spotify-preview>${renderSpotifyPlayer(musicUrl)}</div>
      </div>
    `;
  }

  return "";
}

function editorTextStyle(item) {
  return `font-size:${item.size}px;left:${item.x}%;top:${item.y}%;`;
}

function renderCardText(state, key, className, placeholder) {
  const item = state[key];
  const isEmpty = !item.content.trim();
  return /* html */ `
    <div class="editor-card__text ${className}${isEmpty ? " is-empty" : ""}" data-select="text:${key}" style="${editorTextStyle(item)}">
      ${escapeHtml(item.content || placeholder)}
    </div>
  `;
}

function renderEditorCard(state, template) {
  const category = findCategory(template.category);
  const motif = template.motif;
  const floral = FLORAL_MOTIFS.includes(motif);

  const cardStyle = [
    `--tone-soft:${state.colors.background}`,
    `--tone-deep:${state.colors.accent}`,
    `--color-gold:${state.colors.accent}`,
    `--editor-text:${state.colors.text}`,
    `--editor-font:${fontStack(state.font)}`,
  ].join(";");

  const musicUrl = sanitizeSpotifyUrl(state.musicUrl);
  const songChip = musicUrl
    ? `<a class="editor-card__song" href="${escapeHtml(musicUrl)}" target="_blank" rel="noopener noreferrer" aria-label="Dengarkan lagu di Spotify">♪ Lagu untukmu</a>`
    : "";

  return /* html */ `
    <article class="editor-card tone-${escapeHtml(template.tone)}" style="${cardStyle}" data-editor-card>
      <span class="editor-card__border" aria-hidden="true"></span>

      <span class="editor-card__motif design-card__motif--${escapeHtml(motif)}" aria-hidden="true">
        ${floral ? botanicalSprig("design-card__sprig") : ""}
      </span>

      <div class="editor-card__content">
        <p class="editor-card__kicker">${escapeHtml(category?.shortName ?? "Momen")}</p>

        ${renderCardText(state, "recipient", "editor-card__recipient", "Untuk seseorang istimewa")}

        ${renderCardText(state, "message", "editor-card__message", "Pesanmu akan muncul di sini.")}

        ${state.custom
          .map(
            (item) => /* html */ `
              <div class="editor-card__text editor-card__custom" data-select="text:${item.id}" style="${editorTextStyle(item)}">
                ${escapeHtml(item.content || "Tulisanmu di sini")}
              </div>
            `,
          )
          .join("")}

        ${renderCardText(state, "sender", "editor-card__sender", "Dengan penuh cinta,")}
      </div>

      ${songChip}

      ${state.photos
        .map(
          (photo) => /* html */ `
            <figure class="editor-photo" data-select="photo:${photo.id}" style="left:${photo.x}%;top:${photo.y}%;--photo-scale:${photo.scale}">
              <img src="${escapeHtml(photo.src)}" alt="${escapeHtml(photo.name || "Foto yang diunggah")}" />
            </figure>
          `,
        )
        .join("")}

      ${state.decorations
        .map(
          (item) => /* html */ `
            <span class="editor-decoration editor-decoration--${item.type}" data-select="decoration:${item.id}" style="left:${item.x}%;top:${item.y}%;--deco-scale:${item.size}" aria-hidden="true"></span>
          `,
        )
        .join("")}

      <span class="editor-card__rule" aria-hidden="true"></span>
      <span class="editor-card__brand">DEARLY</span>
      <span class="editor-card__template">${escapeHtml(template.name)}</span>
    </article>
  `;
}

const MAX_PHOTO_BYTES = 10 * 1024 * 1024;
const ALLOWED_PHOTO_TYPES = new Set(["image/jpeg", "image/png", "image/webp"]);

function compressImage(file) {
  return new Promise((resolve, reject) => {
    if (!ALLOWED_PHOTO_TYPES.has(file.type)) {
      reject(new Error("Jenis gambar tidak didukung."));
      return;
    }
    if (file.size > MAX_PHOTO_BYTES) {
      reject(new Error("Gambar terlalu besar."));
      return;
    }
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("File tidak dapat dibaca."));
    reader.onload = () => {
      const image = new Image();
      image.onerror = () => reject(new Error("Gambar tidak dapat dimuat."));
      image.onload = () => {
        const max = 900;
        const ratio = Math.min(1, max / Math.max(image.width, image.height));
        const canvas = document.createElement("canvas");
        canvas.width = Math.max(1, Math.round(image.width * ratio));
        canvas.height = Math.max(1, Math.round(image.height * ratio));
        const context = canvas.getContext("2d");
        context.fillStyle = "#FFFDF7";
        context.fillRect(0, 0, canvas.width, canvas.height);
        context.drawImage(image, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", 0.82));
      };
      image.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

/** Editor Tahap 3 — vanilla JS, tanpa framework. */
export function initCustomizePage({ template, navigate }) {
  const root = qs("[data-editor]");
  const pageRoot = qs(".editor-wrap");
  if (!template || !root || !pageRoot || root.dataset.editorReady === "true")
    return () => {};

  const toolBody = qs("#editor-tool-body", root);
  const propertiesBody = qs("#editor-properties-body", root);
  const propertiesTitle = qs("#editor-properties-title", root);
  const previewRoot = qs("[data-editor-preview]", root);
  const modal = qs("#editor-modal");
  const modalStage = qs("#editor-modal-stage");
  if (!toolBody || !propertiesBody || !previewRoot || !modal || !modalStage)
    return () => {};

  let hadDraft = false;
  try {
    hadDraft = Boolean(
      window.sessionStorage.getItem(DRAFT_PREFIX + template.id),
    );
  } catch {
    hadDraft = false;
  }

  const state = loadDraft(template);
  swatchState = state;
  const ui = { activeTool: "text", selected: null };
  let lastFocused = null;

  function titleForSelection() {
    if (!ui.selected) {
      const labels = {
        text: "Teks",
        recipient: "Penerima & Pengirim",
        message: "Pesan",
        photos: "Foto",
        colors: "Warna",
        fonts: "Font",
        decorations: "Dekorasi",
        music: "Musik",
      };
      return labels[ui.activeTool] ?? "Pengaturan alat";
    }
    if (ui.selected.kind === "text") return "Properti teks";
    if (ui.selected.kind === "photo") return "Properti foto";
    return "Properti dekorasi";
  }

  function renderPreview() {
    previewRoot.innerHTML = renderEditorCard(state, template);
    if (!modal.hidden) modalStage.innerHTML = renderEditorCard(state, template);
  }

  function renderPanels() {
    qsa("[data-tool]", root).forEach((button) => {
      button.setAttribute(
        "aria-pressed",
        String(button.dataset.tool === ui.activeTool),
      );
    });
    toolBody.innerHTML = renderToolBody(ui.activeTool);
    propertiesTitle.textContent = titleForSelection();
    propertiesBody.innerHTML = renderSelectedProperties(ui);
    paintIcons(toolBody);
    paintIcons(propertiesBody);
    renderPreview();
  }

  function setTool(tool) {
    ui.activeTool = tool;
    ui.selected = null;
    renderPanels();
  }

  function select(kind, id) {
    ui.selected = { kind, id };
    if (kind === "text" && ["recipient", "sender"].includes(id))
      ui.activeTool = "recipient";
    if (kind === "text" && id === "message") ui.activeTool = "message";
    if (kind === "photo") ui.activeTool = "photos";
    if (kind === "decoration") ui.activeTool = "decorations";
    if (kind === "text" && !["recipient", "sender", "message"].includes(id))
      ui.activeTool = "text";
    renderPanels();
  }

  function kindForId(id) {
    if (
      ["recipient", "sender", "message"].includes(id) ||
      state.custom.some((item) => item.id === id)
    ) {
      return "text";
    }
    if (state.photos.some((item) => item.id === id)) return "photo";
    if (state.decorations.some((item) => item.id === id)) return "decoration";
    return ui.selected?.kind ?? null;
  }

  function deleteSelected(id) {
    const targetId = id || ui.selected?.id;
    const kind = targetId ? kindForId(targetId) : ui.selected?.kind;
    if (!kind || !targetId) {
      showToast("Pilih elemen di kartu terlebih dahulu.");
      return;
    }
    if (kind === "text") {
      const index = state.custom.findIndex((item) => item.id === targetId);
      if (index < 0) {
        showToast("Teks ini bagian dari template dan tidak bisa dihapus.");
        return;
      }
      state.custom.splice(index, 1);
    } else if (kind === "photo") {
      state.photos = state.photos.filter((item) => item.id !== targetId);
    } else if (kind === "decoration") {
      state.decorations = state.decorations.filter(
        (item) => item.id !== targetId,
      );
    }
    ui.selected = null;
    renderPanels();
    showToast("Elemen dihapus.");
  }

  function syncOutputs(path, value, suffix = "") {
    qsa("[data-output]", root).forEach((output) => {
      if (output.dataset.output === path)
        output.textContent = `${value}${suffix}`;
    });
  }

  function onInput(event) {
    const input = event.target.closest("[data-path]");
    if (!input) return;

    const path = input.dataset.path;
    let value = input.value;

    if (path === "musicUrl") {
      value = sanitizeSpotifyUrl(value);
      const preview = qs("[data-spotify-preview]", toolBody);
      if (preview) preview.innerHTML = renderSpotifyPlayer(value);
    } else if (path.startsWith("colors.")) {
      value = safeColor(value, "#10233B");
    } else if (path === "font") {
      value = FONTS.some((font) => font.id === value) ? value : "playfair";
    } else if (path.startsWith("decorations.") && path.endsWith(".size")) {
      value = clamp(value, 0.6, 2.2);
    } else if (path.endsWith(".size")) {
      value = clamp(value, 10, 52);
    } else if (path.endsWith(".scale")) {
      value = clamp(value, 0.4, 1.7);
    } else if (path.endsWith(".x") || path.endsWith(".y")) {
      value = clamp(value, 5, 95);
    }

    setByPath(state, path, value);
    syncOutputs(path, value, path.endsWith(".scale") ? "" : "");
    renderPreview();

    if (path === "font") {
      const sample = qs(".editor-font-sample", root);
      if (sample) sample.style.fontFamily = fontStack(value);
    }

    if (path.startsWith("colors.") && !input.dataset.color) {
      qsa(`[data-action="pick-color"][data-path="${path}"]`, root).forEach(
        (button) => {
          button.classList.toggle(
            "is-active",
            button.dataset.value.toLowerCase() === value,
          );
        },
      );
    }
  }

  function onChange(event) {
    const musicInput = event.target.closest('input[data-path="musicUrl"]');
    if (musicInput && musicInput.value.trim() && !sanitizeSpotifyUrl(musicInput.value)) {
      showToast("Tautan Spotify tidak dikenali. Salin tautan dari tombol Bagikan di Spotify.");
      return;
    }
    const input = event.target.closest('input[type="color"][data-path]');
    if (input) renderPanels();
  }

  async function onPhotoInput(input) {
    const files = Array.from(input.files ?? []).filter(
      (file) =>
        ALLOWED_PHOTO_TYPES.has(file.type) && file.size <= MAX_PHOTO_BYTES,
    );
    if (!files.length) {
      showToast("Gunakan gambar JPG, PNG, atau WebP di bawah 10 MB.");
      input.value = "";
      return;
    }
    if (state.photos.length + files.length > 6) {
      showToast("Satu kartu maksimal 6 foto.");
      return;
    }
    try {
      for (const file of files) {
        const src = await compressImage(file);
        const photo = {
          id: uid("photo"),
          src,
          name: safeText(file.name, 80),
          x: 50,
          y: 32 + state.photos.length * 6,
          scale: 0.8,
        };
        state.photos.push(photo);
        ui.selected = { kind: "photo", id: photo.id };
        ui.activeTool = "photos";
      }
      input.value = "";
      renderPanels();
      showToast(`${files.length} foto ditambahkan.`);
    } catch {
      input.value = "";
      showToast("Gambar itu tidak dapat ditambahkan.");
    }
  }

  function openPreview(trigger) {
    lastFocused = trigger;
    modal.hidden = false;
    modalStage.innerHTML = renderEditorCard(state, template);
    pageRoot.setAttribute("aria-hidden", "true");
    qs("button[data-action='close-preview']", modal)?.focus();
  }

  function closePreview() {
    modal.hidden = true;
    modalStage.innerHTML = "";
    pageRoot.removeAttribute("aria-hidden");
    lastFocused?.focus();
  }

  function saveAndToast() {
    const result = persistDraft(state);
    if (!result.saved) showToast("Draf tidak dapat disimpan di browser ini.");
    else if (result.withoutPhotos)
      showToast("Draf disimpan tanpa foto — penyimpanan browser penuh.");
    else showToast("Draf disimpan di browser ini.");
    return result.saved;
  }

  function onClick(event) {
    const toolButton = event.target.closest("[data-tool]");
    if (toolButton) {
      setTool(toolButton.dataset.tool);
      return;
    }

    const action = event.target.closest("[data-action]");
    if (action) {
      const name = action.dataset.action;
      if (name === "add-text") {
        const item = {
          id: uid("text"),
          content: "Tulisanmu di sini",
          size: 16,
          x: 50,
          y: 68,
        };
        if (state.custom.length >= 12) {
          showToast("Satu kartu maksimal 12 lapis teks.");
          return;
        }
        state.custom.push(item);
        ui.selected = { kind: "text", id: item.id };
        ui.activeTool = "text";
        renderPanels();
      } else if (name === "add-decoration") {
        const item = {
          id: uid("deco"),
          type: action.dataset.type,
          x: 24 + (state.decorations.length % 4) * 17,
          y: 24 + (state.decorations.length % 3) * 22,
          size: 1,
        };
        if (state.decorations.length >= 10) {
          showToast("Satu kartu maksimal 10 dekorasi.");
          return;
        }
        state.decorations.push(item);
        ui.selected = { kind: "decoration", id: item.id };
        ui.activeTool = "decorations";
        renderPanels();
      } else if (name === "pick-color") {
        setByPath(
          state,
          action.dataset.path,
          safeColor(action.dataset.value, "#10233B"),
        );
        renderPanels();
      } else if (name === "delete-selected") {
        deleteSelected(action.dataset.id);
      } else if (name === "save-draft") {
        saveAndToast();
      } else if (name === "open-preview") {
        openPreview(action);
      } else if (name === "close-preview") {
        closePreview();
      } else if (name === "continue") {
        saveAndToast();
        navigate(`/preview-share?template=${encodeURIComponent(template.id)}`);
      }
      return;
    }

    const selectItem = event.target.closest("[data-select-item]");
    if (selectItem) {
      const [kind, id] = selectItem.dataset.selectItem.split(":");
      select(kind, id);
      return;
    }

    const previewItem = event.target.closest("[data-select]");
    if (previewItem && !modal.hidden && modal.contains(previewItem)) return;
    if (previewItem) {
      const [kind, id] = previewItem.dataset.select.split(":");
      select(kind, id);
    }
  }

  function onKeydown(event) {
    if (event.key === "Escape" && !modal.hidden) closePreview();
  }

  pageRoot.addEventListener("click", onClick);
  pageRoot.addEventListener("input", onInput);
  pageRoot.addEventListener("change", onChange);
  pageRoot.addEventListener("change", (event) => {
    if (
      event.target.matches('input[type="file"][data-action="upload-photo"]')
    ) {
      onPhotoInput(event.target);
      event.target.value = "";
    }
  });
  modal.addEventListener("click", onClick);
  document.addEventListener("keydown", onKeydown);

  root.dataset.editorReady = "true";
  renderPanels();
  if (hadDraft) showToast("Draf dipulihkan dari browser ini.");
}
