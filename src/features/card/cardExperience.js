import { qs, qsa, escapeHtml } from "../../utils/dom.js";
import { showToast } from "../../utils/toast.js";
import { findDesignTemplate } from "../../data/designTemplates.js";
import { renderFinalCard } from "../../utils/cardMarkup.js";
import { renderSpotifyPlayer } from "../../components/spotifyPlayer.js";
import { sanitizeSpotifyUrl } from "../../utils/spotify.js";
import { renderCardCanvas, canvasToBlob } from "../../utils/cardCanvas.js";
import {
  CARD_LATEST_KEY,
  buildCardLink,
  loadDraft,
  loadSnapshot,
  readCardFromHash,
  saveSnapshot,
  whatsappUrl,
} from "../../utils/cardData.js";
import { initEnvelopeScene } from "../../three/envelopeScene.js";

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function placeCard(host, state, template) {
  if (host) host.innerHTML = renderFinalCard(state, template);
}

function placeMusic(host, state) {
  if (!host) return;
  const markup = renderSpotifyPlayer(state.musicUrl);
  host.innerHTML = markup;
  host.hidden = !markup;
}

function summarize(state) {
  const parts = [];
  if (state.recipient.content.trim()) parts.push(`Untuk ${state.recipient.content.trim()}`);
  if (state.sender.content.trim()) parts.push(`dari ${state.sender.content.trim()}`);
  if (state.message.content.trim()) parts.push("pesan personal");
  if (state.photos.length) parts.push(`${state.photos.length} foto`);
  if (sanitizeSpotifyUrl(state.musicUrl)) parts.push("1 lagu");
  return parts.length ? parts.join(" · ") : "Kartu ini belum diisi di editor.";
}

async function cardImageSource(state, template) {
  const canvas = await renderCardCanvas(state, template, 900, 1260);
  return canvas.toDataURL("image/jpeg", 0.9);
}

function setUpModal(root, state, template) {
  const modal = qs("[data-preview-modal]", root);
  const stage = qs("[data-preview-modal-stage]", root);
  if (!modal || !stage) return;

  const close = () => {
    modal.hidden = true;
    document.body.classList.remove("has-modal");
  };

  const open = () => {
    placeCard(stage, state, template);
    modal.hidden = false;
    document.body.classList.add("has-modal");
    qs(".editor-modal__close", modal)?.focus();
  };

  qsa("[data-action='open-preview']", root).forEach((button) => {
    button.addEventListener("click", open);
  });
  qsa("[data-action='close-preview']", modal).forEach((button) => {
    button.addEventListener("click", close);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.hidden) close();
  });
}

function setUpEnvelope(root, state, template, options = {}) {
  const stage = qs("[data-envelope-stage]", root);
  const status = qs("[data-envelope-status]", root);
  const hint = qs("[data-envelope-hint]", root);
  const replay = qs("[data-action='replay-card']", root);
  let revealWrap = qs("[data-reveal-wrap]", root);
  let revealCard = qs("[data-reveal-card]", root);
  if (!stage) return null;

  // Di halaman preview kartu akhir muncul di dalam stage amplop itu sendiri.
  if (!revealWrap) {
    revealWrap = document.createElement("div");
    revealWrap.className = "envelope-reveal";
    revealWrap.hidden = true;
    stage.append(revealWrap);
    revealCard = revealWrap;
  }

  let envelope = null;
  let revealed = false;
  let imagePromise = null;

  async function showReveal() {
    if (revealed) return;
    revealed = true;
    stage.classList.add("is-revealed");
    stage.dataset.envelopePhase = "revealed";
    if (hint) hint.hidden = true;
    if (status) status.textContent = options.revealMessage ?? "Kartu siap dibaca.";
    if (replay) replay.hidden = false;

    if (revealWrap && revealCard) {
      revealWrap.hidden = false;
      revealCard.innerHTML = `<div class="recipient-card-loading">Menampilkan kartu…</div>`;
      imagePromise ??= cardImageSource(state, template);
      try {
        const src = await imagePromise;
        revealCard.innerHTML = `<img class="recipient-card-image" src="${escapeHtml(src)}" alt="Kartu ucapan ${escapeHtml(template.name)} untuk ${escapeHtml(state.recipient.content || "kamu")}" />`;
      } catch (error) {
        console.warn("[DEARLY] Gambar kartu gagal dibuat.", error);
        placeCard(revealCard, state, template);
      }
      revealWrap.classList.add("is-visible");
    }
    options.onReveal?.();
  }

  function open() {
    if (!envelope) {
      showReveal();
      return;
    }
    if (status && !reducedMotion()) status.textContent = "Membuka amplop…";
    envelope.open();
  }

  qsa("[data-action='open-card']", root).forEach((button) => {
    button.addEventListener("click", open);
  });
  stage.addEventListener("click", open);
  replay?.addEventListener("click", () => {
    revealed = false;
    stage.classList.remove("is-revealed");
    if (revealWrap) {
      revealWrap.classList.remove("is-visible");
      revealWrap.hidden = true;
    }
    if (status) status.textContent = "";
    envelope?.reset();
  });

  renderCardCanvas(state, template, 512, 717)
    .then((canvas) => {
      envelope = initEnvelopeScene(stage, canvas, {
        reducedMotion: reducedMotion(),
        onReveal: showReveal,
        onPhase: (phase) => {
          stage.dataset.envelopePhase = phase;
        },
      });
      if (envelope?.fallback && status) {
        status.textContent = "WebGL tidak tersedia — kartu ditampilkan langsung.";
      }
    })
    .catch((error) => {
      console.warn("[DEARLY] Tekstur amplop gagal dibuat.", error);
      if (status) status.textContent = "Amplop 3D tidak tersedia — kartu ditampilkan langsung.";
    });

  return { open, showReveal };
}

function setStatus(element, message) {
  if (element) element.textContent = message;
}

async function copyText(text) {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback ke textarea untuk browser tanpa izin clipboard.
  }
  try {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.append(area);
    area.select();
    const ok = document.execCommand("copy");
    area.remove();
    return ok;
  } catch {
    return false;
  }
}

function setUpSharing(root, state, template) {
  const status = qs("[data-share-status]", root);
  const whatsapp = qs("[data-action='whatsapp']", root);
  const linkInput = qs("[data-share-link]", root);
  let linkPromise = null;

  async function ensureLink() {
    linkPromise ??= buildCardLink(state, template).then((result) => {
      if (result.photosOmitted && status) {
        setStatus(status, "Foto tidak ikut tautan karena ukurannya terlalu besar. Download gambar tetap menyertakan foto.");
      }
      if (linkInput) {
        linkInput.value = result.url;
        linkInput.addEventListener("click", () => linkInput.select());
      }
      if (whatsapp) {
        whatsapp.href = whatsappUrl(result.url, template);
        whatsapp.removeAttribute("aria-disabled");
      }
      return result;
    });
    return linkPromise;
  }

  ensureLink().catch((error) => {
    console.warn("[DEARLY] Tautan kartu gagal dibuat.", error);
    setStatus(status, "Tautan kartu gagal dibuat pada browser ini.");
  });

  qs("[data-action='copy-link']", root)?.addEventListener("click", async () => {
    try {
      const { url } = await ensureLink();
      const copied = await copyText(url);
      const message = copied
        ? "Tautan kartu disalin."
        : "Browser menolak penyalinan otomatis — tautan sudah tampil di kolom, pilih lalu salin.";
      setStatus(status, message);
      showToast(message);
    } catch {
      setStatus(status, "Tautan kartu gagal dibuat.");
    }
  });

  whatsapp?.addEventListener("click", () => {
    setStatus(status, "Membuka WhatsApp dengan tautan kartu…");
  });

  qs("[data-action='download']", root)?.addEventListener("click", async () => {
    const button = qs("[data-action='download']", root);
    try {
      button.disabled = true;
      setStatus(status, "Membuat gambar kartu…");
      const canvas = await renderCardCanvas(state, template, 1200, 1680);
      const blob = await canvasToBlob(canvas);
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `DEARLY-${template.id}.png`;
      document.body.append(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 4000);
      const message = "Gambar kartu berhasil dibuat.";
      setStatus(status, message);
      showToast(message);
    } catch (error) {
      console.warn("[DEARLY] Unduhan kartu gagal.", error);
      setStatus(status, "Gambar kartu gagal dibuat.");
    } finally {
      button.disabled = false;
    }
  });
}

/** Preview & Share: memakai draft editor yang sebenarnya. */
export function initPreviewSharePage(template) {
  const root = qs(".page--preview-share");
  if (!root || !template) return;

  const draft = loadDraft(template);
  const snapshot = loadSnapshot(template);
  const state = draft.found
    ? draft.state
    : snapshot.found
      ? snapshot.state
      : {
          ...draft.state,
          recipient: { ...draft.state.recipient, content: "Untuk seseorang istimewa" },
          sender: { ...draft.state.sender, content: "Dengan penuh cinta" },
          message: { ...draft.state.message, content: "Sebuah catatan kecil sedang menunggumu." },
        };

  saveSnapshot(state, template);
  placeCard(qs("[data-final-stage]", root), state, template);
  placeMusic(qs("[data-share-music]", root), state);
  const summary = qs("[data-card-summary]", root);
  if (summary) summary.textContent = summarize(state);
  placeCard(qs("[data-preview-modal-stage]", root), state, template);
  setUpModal(root, state, template);
  setUpEnvelope(root, state, template, {
    revealMessage: "Kartu terbuka. Silakan dibaca, lalu bagikan.",
  });
  setUpSharing(root, state, template);

  qs("[data-action='focus-share']", root)?.addEventListener("click", () => {
    const panel = qs("#share-actions", root);
    panel?.scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth", block: "start" });
    qs("[data-action='copy-link']", root)?.focus({ preventScroll: true });
  });

  root.dataset.previewReady = "true";
  root.dataset.cardSource = draft.found ? "draft" : snapshot.found ? "snapshot" : "empty";
}

/** Halaman penerima: payload ada di URL, bukan di sessionStorage. */
export function initRecipientPage() {
  const root = qs(".page--card");
  if (!root) return;

  let payload = readCardFromHash();
  let source = "link";

  // Hash yang rusak harus gagal dengan jujur, bukan diam-diam memakai draft lokal.
  if (!payload.state && payload.error === "empty") {
    try {
      const latest = JSON.parse(window.localStorage.getItem(CARD_LATEST_KEY) ?? "null");
      const template = findDesignTemplate(latest?.templateId);
      const snapshot = template ? loadSnapshot(template) : { found: false };
      if (snapshot.found) {
        payload = { state: snapshot.state, template, error: null };
        source = "local";
      }
    } catch {
      // Biarkan pesan error dari payload yang tampil.
    }
  }

  if (!payload.state || !payload.template) {
    const fallback = qs("[data-recipient-fallback]", root);
    const stage = qs("[data-recipient-stage]", root);
    if (stage) stage.hidden = true;
    if (fallback) {
      fallback.hidden = false;
      fallback.innerHTML = /* html */ `
        <section class="share-empty">
          <h2>Kartu tidak ditemukan.</h2>
          <p>Tautan tidak lengkap atau kartu belum pernah dibuat di browser ini. Minta tautan baru dari pengirim.</p>
          <a class="editor-btn editor-btn--primary" href="/">Kembali ke DEARLY</a>
        </section>
      `;
    }
    root.dataset.cardSource = "missing";
    return;
  }

  const { state, template } = payload;
  const lead = qs("[data-recipient-lead]", root);
  if (lead && state.recipient.content.trim()) {
    lead.textContent = `Untuk ${state.recipient.content.trim()}, dengan penuh perhatian.`;
  }
  placeMusic(qs("[data-recipient-music]", root), state);
  if (source === "local") {
    setStatus(qs("[data-envelope-status]", root), "Pratinjau lokal dari browser ini (bukan tautan publik).");
  }

  setUpModal(root, state, template);
  setUpEnvelope(root, state, template, {
    revealMessage: source === "local" ? "Kartu siap dibaca." : "Kartu untukmu sudah terbuka.",
  });

  root.dataset.previewReady = "true";
  root.dataset.cardSource = source;
}
