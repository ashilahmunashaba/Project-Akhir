import { qs, qsa } from "../../utils/dom.js";
import { categories, findCategory } from "../../data/categories.js";
import { findDesignTemplate, templatesByCategory } from "../../data/designTemplates.js";
import { renderDesignCard, renderDesignFace } from "../../components/designCard.js";

const SELECTION_KEY = "dearly:selected-design";
const validFilters = new Set(["all", ...categories.map((category) => category.id)]);

/** Logika halaman Choose Your Design. `navigate` disuntikkan dari router utama. */
export function initDesignsPage({ signal, navigate }) {
  const grid = qs("#design-grid");
  const modal = qs("#design-modal");
  const stage = qs("#design-preview-stage");
  const filters = qsa(".design-filter");
  if (!grid || !modal || !stage) return () => {};

  let activeFilter = new URLSearchParams(window.location.search).get("category") || "all";
  if (!validFilters.has(activeFilter)) activeFilter = "all";
  let cleanupPreview = null;
  let lastFocused = null;
  let activeTemplateId = null;
  let previewRequest = 0;

  function paint() {
    const templates = templatesByCategory(activeFilter);
    grid.innerHTML = templates.map(renderDesignCard).join("");
    filters.forEach((button) => {
      const active = button.dataset.filter === activeFilter;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    const url = new URL(window.location.href);
    if (activeFilter === "all") url.searchParams.delete("category");
    else url.searchParams.set("category", activeFilter);
    window.history.replaceState({}, "", url.pathname + url.search + url.hash);
  }

  function closePreview() {
    previewRequest += 1;
    cleanupPreview?.();
    cleanupPreview = null;
    modal.hidden = true;
    document.body.classList.remove("has-design-modal");
    stage.innerHTML = "";
    activeTemplateId = null;
    if (lastFocused?.isConnected) lastFocused.focus();
  }

  function openPreview(id) {
    const template = findDesignTemplate(id);
    if (!template) return;
    const category = findCategory(template.category);

    previewRequest += 1;
    const requestId = previewRequest;
    cleanupPreview?.();
    cleanupPreview = null;
    lastFocused = document.activeElement;
    activeTemplateId = template.id;

    qs("#design-modal-category").textContent = category?.shortName ?? "Momen Lain";
    qs("#design-modal-title").textContent = template.name;
    qs("#design-modal-description").textContent = template.description;
    stage.innerHTML = `<div class="design-preview__fallback tone-${template.tone}">${renderDesignFace(template)}</div>`;
    modal.hidden = false;
    document.body.classList.add("has-design-modal");
    qs(".design-modal__close", modal).focus();

    // Three.js hanya dimuat saat preview benar-benar dibuka.
    import("../../three/cardPreviewScene.js")
      .then(({ initCardPreview }) => {
        if (requestId !== previewRequest || modal.hidden) return;
        cleanupPreview = initCardPreview(
          stage,
          template,
          category?.shortName ?? "Momen Lain",
        );
      })
      .catch((error) => console.warn("[DEARLY] Preview 3D gagal dimuat.", error));
  }

  function customize(id) {
    const template = findDesignTemplate(id);
    if (!template) return;
    try {
      window.sessionStorage.setItem(
        SELECTION_KEY,
        JSON.stringify({
          id: template.id,
          name: template.name,
          category: template.category,
        }),
      );
    } catch {
      // Penyimpanan bisa diblokir; query string tetap membawa pilihan.
    }
    if (!modal.hidden) closePreview();
    navigate(`/customize?template=${encodeURIComponent(template.id)}`);
  }

  filters.forEach((button) => {
    button.addEventListener(
      "click",
      () => {
        activeFilter = button.dataset.filter;
        paint();
      },
      { signal },
    );
  });

  grid.addEventListener(
    "click",
    (event) => {
      const button = event.target.closest("[data-action]");
      if (!button) return;
      if (button.dataset.action === "preview") openPreview(button.dataset.id);
      if (button.dataset.action === "customize") customize(button.dataset.id);
    },
    { signal },
  );

  modal.addEventListener(
    "click",
    (event) => {
      const action = event.target.closest("[data-action]")?.dataset.action;
      if (action === "close-preview") closePreview();
      if (action === "customize-modal" && activeTemplateId) customize(activeTemplateId);
    },
    { signal },
  );

  document.addEventListener(
    "keydown",
    (event) => {
      if (event.key === "Escape" && !modal.hidden) closePreview();
    },
    { signal },
  );

  const finePointer = window.matchMedia("(pointer: fine)").matches;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (finePointer && !reducedMotion) {
    grid.addEventListener(
      "pointermove",
      (event) => {
        const stage = event.target.closest("[data-tilt]");
        if (!stage) return;
        const bounds = stage.getBoundingClientRect();
        const x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 2;
        const y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 2;
        stage.style.setProperty("--tilt-x", `${(-y * 5).toFixed(2)}deg`);
        stage.style.setProperty("--tilt-y", `${(x * 6).toFixed(2)}deg`);
      },
      { signal },
    );
    grid.addEventListener(
      "pointerout",
      (event) => {
        const stage = event.target.closest("[data-tilt]");
        if (!stage || stage.contains(event.relatedTarget)) return;
        stage.style.setProperty("--tilt-x", "0deg");
        stage.style.setProperty("--tilt-y", "0deg");
      },
      { signal },
    );
  }

  paint();

  return () => {
    previewRequest += 1;
    cleanupPreview?.();
    cleanupPreview = null;
  };
}
