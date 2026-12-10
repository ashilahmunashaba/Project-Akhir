# AGENTS.md

## Konteks

DEARLY adalah aplikasi kartu ucapan digital tanpa backend. Pengirim memilih
Kategori dan Template, menyunting kartu di editor tiga panel, lalu membagikan
satu Tautan Kartu. Penerima membuka amplop 3D dan membaca kartu tanpa akun,
unduhan, atau server. Data kartu hidup di browser dan, saat dibagikan, dikodekan
ke fragment URL.

Sumber kebenaran lain — baca, jangan duplikasi isinya di sini:

- `PRODUCT.md` — pengguna, tujuan, batasan produk.
- `DESIGN.md` — palet, tipografi, spacing, aturan komponen (front-matter token).
- `GLOSSARY.md` — istilah domain resmi (Kartu, Momen, Kategori, Template, Draft, Payload, Tautan Kartu).
- `README.md` — route, modul, alur, batasan, storage key.
- `docs/adr/` — keputusan arsitektur beserta alasannya.
- `docs/agents/` — konfigurasi issue tracker, label triage, dan dokumen domain untuk skill.

**Struktur proyek**

```text
index.html              # entry HTML, meta, font
vite.config.js          # dev 5174, preview 4174 (strict)
vercel.json             # rewrite semua path ke index.html
src/
├── main.js             # router pathname, ikon Lucide, lazy 3D
├── features/           # tujuh alur: home, categories, how-it-works, + controller-nya
├── components/         # navbar, footer, kartu, heading, ornamen, frame
├── data/               # kategori, 16 template, langkah How It Works
├── styles/             # base, layout, components, home, designs, editor, share, landing, dispatch
├── three/              # cardPreviewScene, envelopeScene
├── utils/              # cardData, cardMarkup, cardCanvas, dom, toast
├── spotify.js          # validasi tautan + embed Spotify
└── assets/             # images, audio, video
docs/agents/            # issue tracker, triage label, domain
docs/adr/               # Architecture Decision Records
```

Peta lengkap route dan modul ada di `README.md`; jangan disalin ke file ini.

**Tech stack**

- Vite 8, HTML, CSS, JavaScript vanilla (ES modules). Tanpa framework, tanpa TypeScript.
- Three.js untuk amplop/pratinjau 3D; Lucide untuk ikon; Canvas 2D untuk PNG.
- Tanpa backend, database, akun, API key, atau environment variable.
- Test, lint, dan type-check belum dikonfigurasi. Validasi lewat `npm run dev` dan `npm run build`.

## Lingkungan

- Node.js 22+, npm. Lockfile: `package-lock.json`.
- `npm install`, `npm run dev` (http://127.0.0.1:5174), `npm run build` (keluaran `dist/`), `npm run preview` (http://127.0.0.1:4174).
- Port dipatok di `vite.config.js` agar tidak bentrok dengan project lain di 5173. Jangan ubah tanpa alasan.
- Warning chunk Three.js >500 kB saat build bukan kegagalan; Three.js sudah lazy-load.
- `.env*`, `node_modules/`, `dist/`, dan `.opencode/opencode.json` ada di `.gitignore`. Jangan di-commit.
- Status: **belum di-deploy**. Jangan deploy, membeli domain, atau menambah layanan berbayar tanpa persetujuan pemilik.

## Alur kerja

- **Branch per progress:** `feat/<nama>`, `fix/<nama>`, `refactor/<nama>`, `docs/<nama>`. Jangan commit langsung ke `main`.
- **Konvensi commit:** Conventional Commits `type(scope): deskripsi`, deskripsi Bahasa Inggris, imperatif, huruf kecil, tanpa titik akhir. Contoh: `fix(share): keep link copy working without clipboard`.
- **Jangan commit tanpa persetujuan pengguna.** Biarkan pengguna meninjau perubahan dulu. Jangan `git add`/`git commit` atas inisiatif sendiri.
- **Scope:** satu PR/commit per fitur atau perbaikan. Jangan keluar dari scope task; interview pengguna bila ambigu.
- Perlakukan perubahan yang tidak dibuat agen pada sesi ini sebagai pekerjaan pengguna; jangan revert atau timpa. `git status` saat ini memuat perubahan pengguna (README, skill, `GLOSSARY.md`, `docs/adr/`).
- **Verifikasi sebelum menyatakan selesai:** `npm run build` lulus, route yang diubah dicek manual di dev server, dan tidak ada error konsol.

## Task Checklist (per feature)

The following checklist tracks the implementation of the feature folder refactor. Each item is marked `[x]` when verified.

- [ ] **Task 1: Branch & spotify.js relocation**
  - [ ] Branch `refactor/feature-folders` created
  - [ ] `src/spotify.js` moved to `src/utils/spotify.js`
  - [ ] All imports updated (`../utils/spotify.js` or `./spotify.js`)
  - [ ] `npm run build` lulus

- [ ] **Task 2: Hapus modul mati**
  - [ ] `src/data/templates.js` dihapus
  - [ ] `src/components/featuredCategory.js` dihapus
  - [ ] `src/components/sectionHeading.js` dihapus
  - [ ] `src/components/templateCard.js` dihapus
  - [ ] Build lulus setelah penghapusan

- [ ] **Task 3: Hapus hasil audit di root**
  - [ ] 19 file `audit-*` dihapus dari root via `git rm audit-*`
  - [ ] Root project bersih (nol rujukan `audit-` di kode)
  - [ ] Build lulus

- [ ] **Task 4: Pindah fitur ke `src/features/`**
  - [ ] 7 folder dibuat: `home`, `categories`, `how-it-works`, `designs`, `customize`, `share`, `card`
  - [ ] 10 modul halaman dipindah (`home.js`, `categories.js`, `howItWorks.js`, `designs.js`, `designsController.js`, `customize.js`, `customizeController.js`, `previewShare.js`, `cardPage.js`, `cardExperience.js`)
  - [ ] `src/main.js` import paths diperbarui (`.` → `./features/...`, kedalaman `../` → `../../`)
  - [ ] Lazy import `cardExperience.js` di `main.js` ke `./features/card/cardExperience.js`
  - [ ] Build lulus
  - [ ] Semua 7 route diuji di `npm run dev` (console bersih, tanpa 404 modul)

- [ ] **Task 5: Landing.css cleanup**
  - [ ] `.sr-only` dipindah ke `src/styles/base.css`
  - [ ] `.page-section .back-link` dipindah ke `src/styles/base.css`
  - [ ] `src/styles/landing.css` dihapus
  - [ ] `npm run build` lulus
  - [ ] Screenshot visual 7 route @1440 & 390 px: navbar/hero/footer identik vs sebelum

- [ ] **Task 6: Cleanup dan persiapan commit**
  - [ ] `src/assets/` dibersihkan (hapus 3 file `.gitkeep` + folder kosong)
  - [ ] `git grep` memastikan tidak ada path basi (`src/pages/`, `landing.css` di kode)
  - [ ] Update `README.md` struktur folder (butuh izin pengguna)
  - [ ] Update `AGENTS.md` struktur proyek (sudah dilakukan)
  - [ ] Tampilkan `git status --short` + `git diff --stat` untuk persetujuan
  - [ ] Setelah disetujui: `git add -A` + `git commit -m "refactor(structure): move routes into feature folders"`
```

## Perencanaan

- Fitur atau perbaikan non-trivial dimulai dengan `brainstorming` untuk menyepakati desain sebelum menulis kode.
- Spec dan tiket tinggal di `.scratch/<feature-slug>/` sesuai `docs/agents/issue-tracker.md`: spec `.scratch/<feature-slug>/spec.md`, tiket `.scratch/<feature-slug>/issues/NN-<slug>.md`.
- Keputusan arsitektur dicatat di `docs/adr/NNNN-<slug>.md` (lanjutkan nomor terakhir). Jangan diam-diam melanggar ADR yang ada — sebutkan konfliknya.
- Jangan mulai implementasi sebelum desain/spec disetujui pengguna.
- Jangan backlog ide di file ini; simpan di `.scratch/`.

## Standar kode

- JavaScript ES modules. Tanpa framework, TypeScript, atau dependency baru tanpa persetujuan.
- **Router tetap sederhana:** route baru didaftarkan di `src/main.js` berbasis `window.location.pathname`, dengan satu modul di `src/pages/`. Setiap pindah halaman adalah page load penuh, bukan SPA.
- **Data domain tetap di `src/data/`** (`categories.js`, `designTemplates.js`, `steps.js`). Jangan tulis konten kategori/template langsung di penanda halaman atau komponen.
- **Komponen DOM reusable** di `src/components/`, helper DOM di `src/utils/dom.js`. Edit modul yang ada; jangan duplikasi komponen atau markup.
- **CSS per area** di `src/styles/`, diimpor dari `main.js`. Pakai token dan aturan `DESIGN.md`; jangan perkenalkan warna, radius, spacing, atau font ad-hoc.
- **Teks UI Bahasa Indonesia**, voice sesuai `PRODUCT.md`. Istilah mengikuti `GLOSSARY.md`, bukan sinonim yang dihindari.
- **Payload kartu:** normalisasi dan validasi hanya di `src/utils/cardData.js`. Jaga batas `LINK_LIMIT`; jangan menaruh informasi sensitif di fragment URL karena payload terlihat penerima.
- **Penyimpanan browser:** `sessionStorage`/`localStorage` dengan prefix `dearly:` dan modul pemiliknya; jangan menambah key baru tanpa memperbarui `README.md`.
- **Tanpa dead code:** hapus blok komentar, kode mati, dan `console.log` debug saat menyentuh file. Gunakan riwayat git untuk referensi.
- **Error dan status:** tampilkan umpan balik lewat `showToast` dari `src/utils/toast.js`; jangan pakai `alert()`/`prompt()`. Nonaktifkan tombol dan tampilkan status saat operasi async (unggah foto, ekspor PNG, salin tautan).
- **Aksesibilitas:** pertahankan `role`/`aria-live` yang ada (mis. `toast-root`), label pada kontrol editor, dan dukung `prefers-reduced-motion` untuk animasi 3D.
- **Performa:** 3D dan `cardExperience.js` tetap lazy-load; jangan menaikkan ukuran bundle awal tanpa alasan.
- **Tanpa jaringan tak perlu:** aplikasi harus tetap berfungsi offline setelah dimuat. Embed Spotify memakai URL publik, bukan API/OAuth.

## Dokumentasi & referensi

- Semua `.md` dalam Bahasa Indonesia, termasuk pesan commit tetap Bahasa Inggris.
- **Jangan memperbarui file `.md`** (termasuk `AGENTS.md`, `README.md`, `PRODUCT.md`, `DESIGN.md`, `GLOSSARY.md`, `docs/`) tanpa izin pengguna.
- Saat menambah route atau mengubah alur, perbarui `README.md` dan tabel route di `src/main.js` bersamaan.

### Skill yang terpasang

- **Superpowers** — plugin OpenCode global di `~/.config/opencode/superpowers`; menyediakan alur brainstorming → planning → implementation → review.
- **Impeccable** — `.opencode/skills/impeccable/` plus `/impeccable`; konteks produk di `PRODUCT.md`, sistem visual di `DESIGN.md`.
- **agent-browser** — `.agents/skills/agent-browser/`; dipakai untuk otomasi browser.
- **Matt Pocock skills** — `.agents/skills/` (40 skill); sumber dan versi tercatat di `skills-lock.json`.
- **graphify** — `.opencode/skills/graphify/`; untuk mengubah kode/dokumen/gambar menjadi knowledge graph.

### Issue tracker

Spec dan tiket berupa Markdown lokal di `.scratch/<feature>/`. Lihat `docs/agents/issue-tracker.md`.

### Triage labels

Label default: `needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`. Lihat `docs/agents/triage-labels.md`.

### Domain docs

Single-context: `GLOSSARY.md` + `docs/adr/` di root. Lihat `docs/agents/domain.md`.
