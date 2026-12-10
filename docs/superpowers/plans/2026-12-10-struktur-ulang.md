# Restrukturisasi Feature Folders Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Memindahkan tujuh alur dari `src/pages/` ke `src/features/<alur>/` dan membuang kode serta artefak mati, tanpa mengubah perilaku atau tampilan.

**Architecture:** Satu folder per alur berisi markup + controller-nya. Modul bersama (`components/`, `data/`, `styles/`, `utils/`, `three/`) tetap di tempat. Tidak ada modul fitur yang mengimpor modul fitur lain; `main.js` tetap satu-satunya tempat yang tahu daftar route.

**Tech Stack:** Vite 8, JavaScript ES modules, CSS, Three.js, Lucide. Tanpa framework, TypeScript, test runner, atau linter.

**Spec:** `docs/superpowers/specs/2026-12-10-struktur-ulang-design.md`

## Global Constraints

- Tanpa dependency baru; tanpa framework/TypeScript.
- Nama file tidak berubah, hanya lokasinya; gunakan `git mv` agar riwayat terlacak.
- Teks UI tetap Bahasa Indonesia; istilah mengikuti `GLOSSARY.md`.
- Tidak mengubah router pathname atau alur page-load penuh (ADR 0002).
- Tidak mengubah nilai batas: `LINK_LIMIT` 1800, foto maks 6, teks tambahan maks 12, dekorasi maks 10, kompres foto 900 px.
- Port dev 5174, preview 4174 (strict), jangan diubah.
- Kerja di branch `refactor/feature-folders`; **jangan commit ke `main`** dan jangan `git add`/`git commit` tanpa persetujuan pengguna.
- Warning build chunk Three.js >500 kB bukan kegagalan.
- Tidak ada test otomatis: setiap task diverifikasi dengan `npm run build` + pemeriksaan route terkait di dev server dan console bersih.

## Review Focus

- **Import relatif yang salah kedalaman** (`../` vs `../../`) — halaman blank/404 saat dev; diverifikasi di Task 2, 3, 4 lewat build + console tiap route.
- **Cascade CSS berubah saat `landing.css` dihapus** — navbar/hero/footer bergeser; diverifikasi di Task 5 dengan screenshot sebelum/sesudah.
- **Backdrop modal/halaman penerima rusak** karena `cardExperience.js` pindah — amplop tidak terbuka; diverifikasi di Task 4 dan Task 6.
- **Draft lama hilang** karena kunci `sessionStorage` ikut berubah — kunci `dearly:*` tidak boleh disentuh; dicek di Task 4.
- **Path basi tertinggal** di `main.js` atau `README.md` — verifikasi `git grep` di Task 6.

---

### Task 1: Buat branch dan pindahkan `spotify.js`

**Files:**
- Move: `src/spotify.js` → `src/utils/spotify.js`
- Modify: `src/components/spotifyPlayer.js:2`, `src/utils/cardCanvas.js:12`, `src/utils/cardData.js:11`, `src/utils/cardMarkup.js:5`, `src/pages/cardExperience.js`, `src/pages/customizeController.js`

**Interfaces:**
- Consumes: tidak ada.
- Produces: `src/utils/spotify.js` dengan export yang sama (`SPOTIFY_SEARCH_URL`, `sanitizeSpotifyUrl`, helper lain) — tidak ada nama export yang berubah.

- [x] **Step 1: Buat branch**

```bash
git switch -c refactor/feature-folders
```

Expected: `Switched to a new branch 'refactor/feature-folders'`.

- [x] **Step 2: Pindahkan file**

```bash
git mv src/spotify.js src/utils/spotify.js
```

- [x] **Step 3: Perbarui path import**

Di `src/components/spotifyPlayer.js`: `"../spotify.js"` → `"../utils/spotify.js"`.
Di `src/utils/cardCanvas.js`, `src/utils/cardData.js`, `src/utils/cardMarkup.js`: `"../spotify.js"` → `"./spotify.js"`.
Di `src/pages/cardExperience.js`, `src/pages/customizeController.js`: `"../spotify.js"` → `"../utils/spotify.js"` (akan menjadi `"../../utils/spotify.js"` di Task 4).

- [x] **Step 4: Verifikasi tidak ada path lama dan build lulus**

```bash
git grep -n '\.\./spotify.js'
npm run build
```

Expected: `git grep` tidak menemukan apa pun; build mencetak `✓ built in`.

- [x] **Step 5: Cek route yang memakai Spotify**

```bash
npm run dev
```

Buka `/customize?template=wedding-romance` dan `/preview-share?template=wedding-romance`. Console harus bersih; tempel tautan Spotify valid, pemutar muncul.

---

### Task 2: Hapus modul mati

**Files:**
- Delete: `src/data/templates.js`, `src/components/featuredCategory.js`, `src/components/sectionHeading.js`, `src/components/templateCard.js`

**Interfaces:**
- Consumes: hasil Task 1 (tidak penting, task ini independen).
- Produces: tidak ada.

- [x] **Step 1: Pastikan keempat modul benar-benar tanpa import**

```bash
git grep -n 'data/templates.js\|featuredCategory\|sectionHeading\|templateCard'
```

Expected: hanya baris deklarasi file itu sendiri (atau tidak ada hasil).

- [x] **Step 2: Hapus**

```bash
git rm src/data/templates.js src/components/featuredCategory.js src/components/sectionHeading.js src/components/templateCard.js
```

- [x] **Step 3: Build lulus**

```bash
npm run build
```

Expected: `✓ built in`, tanpa error resolusi modul.

---

### Task 3: Hapus seluruh hasil audit di root project

**Files:**
- Delete: 19 file `audit-*` di root (5 JSON a11y + 14 PNG, ±16 MB)

**Interfaces:**
- Consumes: tidak ada.
- Produces: tidak ada.

- [x] **Step 1: Catat daftar yang akan dihapus**

```bash
git ls-files 'audit-*'
```

Expected: tepat 19 baris, semuanya `audit-*.json` atau `audit-*.png`. Jika ada file lain, **berhenti** dan laporkan.

- [x] **Step 2: Hapus dengan git**

```bash
git rm audit-*
```

Expected: 19 baris `rm 'audit-...'`.

- [x] **Step 3: Pastikan root bersih dan tidak ada yang merujuk**

```bash
git status --short
git grep -n 'audit-'
```

Expected: status hanya menampilkan `D audit-*`; `git grep` tanpa hasil.

- [x] **Step 4: Build tetap lulus**

```bash
npm run build
```

Expected: `✓ built in`.

---

### Task 4: Pindahkan tujuh alur ke `src/features/`

**Files:**
- Move: `src/pages/home.js` → `src/features/home/home.js`
- Move: `src/pages/categoriesPage.js` → `src/features/categories/categories.js`
- Move: `src/pages/howItWorksPage.js` → `src/features/how-it-works/howItWorks.js`
- Move: `src/pages/designs.js` → `src/features/designs/designs.js`
- Move: `src/pages/designsController.js` → `src/features/designs/designsController.js`
- Move: `src/pages/customize.js` → `src/features/customize/customize.js`
- Move: `src/pages/customizeController.js` → `src/features/customize/customizeController.js`
- Move: `src/pages/previewShare.js` → `src/features/share/previewShare.js`
- Move: `src/pages/cardPage.js` → `src/features/card/cardPage.js`
- Move: `src/pages/cardExperience.js` → `src/features/card/cardExperience.js`
- Modify: `src/main.js`

**Interfaces:**
- Consumes: `src/utils/spotify.js` (Task 1), modul bersama yang tidak berubah.
- Produces: modul publik `renderHome()`, `renderCategoriesPage()`, `renderHowItWorksPage()`, `renderDesignsPage()`, `initDesignsPage(options)`, `renderCustomizePage(template)`, `initCustomizePage(options)`, `renderPreviewSharePage(template)`, `renderCardPage()`, `initPreviewSharePage(template)`, `initRecipientPage()` — nama dan signature identik, hanya direktori berubah.

- [x] **Step 1: Buat folder dan pindahkan semua file**

```bash
mkdir -p src/features/home src/features/categories src/features/how-it-works src/features/designs src/features/customize src/features/share src/features/card
git mv src/pages/home.js src/features/home/home.js
git mv src/pages/categoriesPage.js src/features/categories/categories.js
git mv src/pages/howItWorksPage.js src/features/how-it-works/howItWorks.js
git mv src/pages/designs.js src/features/designs/designs.js
git mv src/pages/designsController.js src/features/designs/designsController.js
git mv src/pages/customize.js src/features/customize/customize.js
git mv src/pages/customizeController.js src/features/customize/customizeController.js
git mv src/pages/previewShare.js src/features/share/previewShare.js
git mv src/pages/cardPage.js src/features/card/cardPage.js
git mv src/pages/cardExperience.js src/features/card/cardExperience.js
rmdir src/pages
```

- [x] **Step 2: Kedalaman import naik satu level**

Semua import relatif `"../` di tiap file yang dipindah diganti menjadi `"../../`, contoh: `"../components/navbar.js"` → `"../../components/navbar.js"`, `"../utils/cardData.js"` → `"../../utils/cardData.js"`, `"../three/envelopeScene.js"` → `"../../three/envelopeScene.js"`. Import yang sudah `"../../` tidak berubah. `src/utils/spotify.js` dipanggil sebagai `"../../utils/spotify.js"`.

- [x] **Step 3: Perbarui impor di `src/main.js`**

```js
import { renderHome } from "./features/home/home.js";
import { renderCategoriesPage } from "./features/categories/categories.js";
import { renderHowItWorksPage } from "./features/how-it-works/howItWorks.js";
import { renderDesignsPage } from "./features/designs/designs.js";
import { renderCustomizePage } from "./features/customize/customize.js";
import { initDesignsPage } from "./features/designs/designsController.js";
import { initCustomizePage } from "./features/customize/customizeController.js";
import { renderPreviewSharePage } from "./features/share/previewShare.js";
import { renderCardPage } from "./features/card/cardPage.js";
```

Dan lazy import di blok `isPreviewShare || isCard` menjadi:

```js
import("./features/card/cardExperience.js")
```

Import `./utils/dom.js` dan `./data/designTemplates.js` di `main.js` tidak berubah.

- [x] **Step 4: Build lulus**

```bash
npm run build
```

Expected: `✓ built in`, dan chunk `cardExperience` serta `cardPreviewScene` tetap terpisah di output.

- [x] **Step 5: Verifikasi ketujuh route di dev server**

```bash
npm run dev
```

Buka `/`, `/categories`, `/how-it-works`, `/choose-your-design`, `/customize?template=wedding-romance`, `/preview-share?template=wedding-romance`, `/card`. Expected: semua tampil, console bersih, tidak ada 404 modul.

- [x] **Step 6: Verifikasi draft lama masih terbaca**

Di `/customize`, ubah pesan, klik **Save Draft**, reload halaman. Expected: isi draft kembali seperti semula (kunci `dearly:customize-draft:*` tidak berubah).

---

### Task 5: Hapus `landing.css` setelah memindahkan aturan yang masih dipakai

**Files:**
- Modify: `src/styles/base.css`
- Modify: `src/main.js:8` (hapus `import "./styles/landing.css";`)
- Delete: `src/styles/landing.css`

**Interfaces:**
- Consumes: hasil Task 4 (path tetap sama untuk CSS).
- Produces: tidak ada.

- [x] **Step 1: Ambil screenshot pembanding sebelum dihapus**

```bash
npm run dev
```

Screenshot `/` (1440 px dan 390 px), `/categories`, `/how-it-works`, `/choose-your-design`, `/customize?template=wedding-romance`, `/preview-share?template=wedding-romance`, `/card` ke folder temp di luar repo.

- [x] **Step 2: Pindahkan dua aturan yang hanya ada di `landing.css`**

Salin ke `src/styles/base.css`:

```css
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}
```

dan aturan `.page-section .back-link` persis seperti di `src/styles/landing.css`. Jangan mengubah nilainya.

- [x] **Step 3: Hapus file dan importnya**

```bash
git rm src/styles/landing.css
```

Hapus baris `import "./styles/landing.css";` dari `src/main.js`.

- [x] **Step 4: Build lulus**

```bash
npm run build
```

Expected: `✓ built in`.

- [x] **Step 5: Bandingkan visual dengan screenshot Step 1**

Buka ketujuh route pada 1440 px dan 390 px. Expected: navbar, hero, dan footer identik; satu-satunya perbedaan yang boleh ada adalah anti-aliasing. Jika ada pergeseran layout, kembalikan `landing.css` (`git checkout src/styles/landing.css src/main.js`) dan laporkan aturan mana yang masih menentukan.

---

### Task 6: Hapus `src/assets/`, verifikasi menyeluruh, dan siapkan commit

**Files:**
- Delete: `src/assets/audio/.gitkeep`, `src/assets/images/.gitkeep`, `src/assets/video/.gitkeep`
- Modify: `README.md` (bagian Struktur folder), `AGENTS.md` (blok Struktur proyek) — **hanya setelah pengguna memberi izin eksplisit**

**Interfaces:**
- Consumes: seluruh hasil Task 1–5.
- Produces: branch bersih siap di-commit.

- [x] **Step 1: Hapus folder aset kosong**

```bash
git rm src/assets/audio/.gitkeep src/assets/images/.gitkeep src/assets/video/.gitkeep
rmdir src/assets/audio src/assets/images src/assets/video src/assets
```

- [x] **Step 2: Cari path basi**

```bash
git grep -n 'src/pages/\|pages/home.js\|pages/designs.js\|pages/customize.js\|styles/landing.css\|src/spotify.js'
```

Expected: tidak ada hasil di kode. Jika hasil muncul di `README.md`/`AGENTS.md`, catat untuk Step 4.

- [x] **Step 3: Build akhir dan uji alur manual**

```bash
npm run build
npm run dev
```

Uji: filter kategori, modal preview, Customize → ubah teks → Save Draft → Continue, buka amplop, salin tautan, buka `/card#c=...`, unduh PNG. Console harus bersih sepanjang alur.

- [x] **Step 4: Perbarui dokumentasi struktur (butuh izin pengguna)**

Minta izin sebelum mengedit `README.md` dan `AGENTS.md`. Setelah izin: ganti pohon folder di `README.md` (bagian Struktur folder) ke `src/features/...`, dan di `AGENTS.md` (blok Struktur proyek) ganti `pages/` menjadi `features/`.

- [x] **Step 5: Tunjukkan ringkasan untuk persetujuan commit**

```bash
git status --short
git diff --stat
```

Tampilkan ke pengguna dan tunggu persetujuan. Setelah disetujui:

```bash
git add -A
git commit -m "refactor(structure): move routes into feature folders"
```

---

## Catatan untuk pelaksana

- Tidak ada test otomatis di repo ini; `npm run build` + pengecekan console adalah penggantinya. Jangan menambahkan test runner pada tugas ini.
- Jangan memindahkan atau mengganti nama CSS lain; `dispatch.css` dan `editor.css` tetap shared.
- Jika `git mv` gagal karena path sudah tidak ada, hentikan dan laporkan status `git status --short` sebelum melanjutkan.
- Jangan menyentuh `.agents/`, `.opencode/`, `skills-lock.json`, atau artefak skill; perubahan itu milik pengguna.
