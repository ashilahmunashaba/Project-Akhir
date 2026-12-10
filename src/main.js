import "./styles/base.css";
import "./styles/layout.css";
import "./styles/components.css";
import "./styles/home.css";
import "./styles/designs.css";
import "./styles/editor.css";
import "./styles/share.css";
import "./styles/landing.css";
import "./styles/dispatch.css";

import {
  createIcons,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CakeSlice,
  Check,
  ChevronDown,
  ChevronUp,
  Compass,
  Download,
  Eye,
  Flower2,
  Gem,
  GraduationCap,
  HandHeart,
  Heart,
  Image as ImageIcon,
  Layers,
  Link,
  Menu,
  Music,
  MessageCircle,
  MessageSquare,
  Move,
  Palette,
  PartyPopper,
  PenLine,
  Plus,
  Ribbon,
  RotateCcw,
  Save,
  Send,
  Sparkles,
  Trash2,
  Type,
  Upload,
  Users,
  X,
} from "lucide";

import { renderHome } from "./features/home/home.js";
import { renderCategoriesPage } from "./features/categories/categories.js";
import { renderHowItWorksPage } from "./features/how-it-works/howItWorks.js";
import { renderDesignsPage } from "./features/designs/designs.js";
import { renderCustomizePage } from "./features/customize/customize.js";
import { renderPreviewSharePage } from "./features/share/previewShare.js";
import { renderCardPage } from "./features/card/cardPage.js";
import { initDesignsPage } from "./features/designs/designsController.js";
import { initCustomizePage } from "./features/customize/customizeController.js";
import { findDesignTemplate } from "./data/designTemplates.js";
import { qs, qsa } from "./utils/dom.js";

const icons = {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CakeSlice,
  Check,
  ChevronDown,
  ChevronUp,
  Compass,
  Download,
  Eye,
  Flower2,
  Gem,
  GraduationCap,
  HandHeart,
  Heart,
  Image: ImageIcon,
  Layers,
  Link,
  Menu,
  Music,
  MessageCircle,
  MessageSquare,
  Move,
  Palette,
  PartyPopper,
  PenLine,
  Plus,
  Ribbon,
  RotateCcw,
  Save,
  Send,
  Sparkles,
  Trash2,
  Type,
  Upload,
  Users,
  X,
};

const app = qs("#app");
const path = window.location.pathname.replace(/\/+$/, "") || "/";
const isHome = path === "/";
const isCategories = path === "/categories";
const isHow = path === "/how-it-works";
const isDesigns = path === "/choose-your-design" || path === "/templates";
const isCustomize = path === "/customize";
const isPreviewShare = path === "/preview-share";
const isCard = path === "/card";

/** Template terpilih dibaca dari URL; sessionStorage hanya sebagai cadangan. */
function selectedTemplate() {
  const id = new URLSearchParams(window.location.search).get("template");
  if (id) return findDesignTemplate(id) ?? null;
  try {
    const saved = JSON.parse(window.sessionStorage.getItem("dearly:selected-design") ?? "null");
    return findDesignTemplate(saved?.id) ?? null;
  } catch {
    return null;
  }
}

if (isCategories) {
  document.title = "Pilih Momen — DEARLY";
  app.innerHTML = renderCategoriesPage();
} else if (isHow) {
  document.title = "Cara Kerja — DEARLY";
  app.innerHTML = renderHowItWorksPage();
} else if (isDesigns) {
  document.title = "Pilih Desain — DEARLY";
  app.innerHTML = renderDesignsPage();
} else if (isCustomize) {
  document.title = "Isi Kartu — DEARLY";
  app.innerHTML = renderCustomizePage(selectedTemplate());
} else if (isPreviewShare) {
  document.title = "Pratinjau & Bagikan — DEARLY";
  app.innerHTML = renderPreviewSharePage(selectedTemplate());
} else if (isCard) {
  document.title = "Sebuah Kartu untukmu — DEARLY";
  app.innerHTML = renderCardPage();
} else {
  app.innerHTML = renderHome();
}

createIcons({ icons });

/** Menu navigasi untuk layar kecil. */
const navToggle = qs("#nav-toggle");
const primaryNav = qs("#primary-nav");

function setNavOpen(isOpen) {
  primaryNav.classList.toggle("is-open", isOpen);
  navToggle.setAttribute("aria-expanded", String(isOpen));
  navToggle.setAttribute("aria-label", isOpen ? "Tutup menu" : "Buka menu");
  navToggle.querySelector("[data-lucide]")?.setAttribute("data-lucide", isOpen ? "x" : "menu");
  createIcons({ icons, root: navToggle });
}

if (navToggle && primaryNav) {
  navToggle.addEventListener("click", () => {
    setNavOpen(navToggle.getAttribute("aria-expanded") !== "true");
  });

  qsa("#primary-nav a").forEach((link) => {
    link.addEventListener("click", () => setNavOpen(false));
  });
}

/** Header sedikit berubah saat halaman digulir. */
const header = qs("#site-header");
if (header) {
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 12);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}

/** Kartu kerja How It Works muncul tanpa animasi; tidak ada kanvas dekoratif. */

if (isDesigns) {
  // Navigasi penuh dipakai supaya tidak ada listener/WebGL lama yang tertinggal.
  initDesignsPage({
    signal: new AbortController().signal,
    navigate: (url) => window.location.assign(url),
  });
}

if (isCustomize) {
  initCustomizePage({
    template: selectedTemplate(),
    navigate: (url) => window.location.assign(url),
  });
}

if (isPreviewShare || isCard) {
  import("./features/card/cardExperience.js")
    .then(({ initPreviewSharePage, initRecipientPage }) => {
      if (isPreviewShare) initPreviewSharePage(selectedTemplate());
      if (isCard) initRecipientPage();
    })
    .catch((error) => console.warn("[DEARLY] Pengalaman kartu gagal dimuat.", error));
}
