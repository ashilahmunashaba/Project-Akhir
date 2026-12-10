# Restrukturisasi struktur folder: feature folders

Tanggal: 2026-12-10
Status: menunggu persetujuan

## Intent

DEARLY sekarang menaruh semua halaman di `src/pages/`, bercampur antara modul
markup (`designs.js`) dan modul logic (`designsController.js`), plus satu
controller besar (`customizeController.js`, 36 KB). Tujuannya merapikan agar
satu alur kerja terlihat utuh dalam satu folder, tanpa mengubah perilaku,
tampilan, atau dependency.

## Goals

- Satu folder per alur pengguna di `src/features/`, berisi markup dan logic
  alur tersebut.
- Modul bersama tetap di tempatnya: `components/`, `data/`, `styles/`,
  `utils/`, `three/`.
- Hapus kode dan artefak mati yang tidak dirujuk siapa pun.
- `npm run build` lulus dan ketujuh route berperilaku identik.

## Non-goals

- Tidak memecah CSS per fitur (opsi C ditolak: `dispatch.css` dipakai lintas
  halaman, risiko visual tidak sepadan).
- Tidak mengubah nama file, isi logika, markup, atau gaya. Nama modul
  dipertahankan supaya riwayat git mudah diikuti.
- Tidak menambah dependency, framework, TypeScript, test runner, atau linter.
- Tidak mengubah router pathname atau alur page-load penuh (lihat ADR 0002).

## Constraints

- Bahasa UI tetap Indonesia; istilah mengikuti `GLOSSARY.md`.
- `LINK_LIMIT` dan semua batas editor tidak berubah.
- Perubahan `.md` selain dokumen ini tidak dilakukan tanpa izin.
- Tidak commit ke `main`; kerja di `refactor/feature-folders`.

## Pendekatan

Tiga opsi dipertimbangkan:

- **A — `src/pages/` + `src/controllers/`**: diff sedang, tetapi satu fitur
  terbelah dua folder dan `cardExperience.js` (markup + logic) tetap ambigu.
- **B — feature folder (dipilih)**: `src/features/<alur>/` menyatukan markup dan
  logic. Graph import saat ini menunjukkan tidak ada page yang saling impor,
  semuanya hanya bergantung ke modul bersama, jadi pemindahan ini tidak membuat
  coupling baru.
- **C — B + CSS per fitur**: paling bersih secara teori, tetapi `dispatch.css`
  (39 KB) dipakai navbar, footer, rak, dan editor lintas halaman; memecahnya
  butuh audit visual tiap breakpoint. Ditunda.

## Struktur target

```text
src/
├── main.js                       # router pathname (path import diperbarui)
├── features/
│   ├── home/home.js
│   ├── categories/categories.js
│   ├── how-it-works/howItWorks.js
│   ├── designs/{designs.js, designsController.js}
│   ├── customize/{customize.js, customizeController.js}
│   ├── share/previewShare.js
│   └── card/{cardPage.js, cardExperience.js}
├── components/                   # shared, tidak berubah
├── data/                         # shared, tidak berubah
├── styles/                       # shared, tidak berubah (kecuali landing.css)
├── three/                        # shared, tidak berubah
├── utils/                        # shared + spotify.js yang dipindah
└── assets/                       # dihapus (hanya berisi .gitkeep)
```

`cardExperience.js` ditaruh di `features/card/` karena inti pengalamannya
(amplop, kartu akhir, tautan, unduhan) adalah halaman penerima; `src/main.js`
mengimpornya secara lazy untuk route `/preview-share` dan `/card`. Arah
dependensi tetap satu arah karena `previewShare.js` sendiri tidak mengimpor
modul fitur lain — keduanya hanya berbagi modul di `utils/`, `components/`,
`data/`, dan `three/`.

## Pembersihan yang menyertai

| Item | Aksi | Alasan |
| --- | --- | --- |
| `src/data/templates.js` | hapus | 0 import, digantikan `designTemplates.js` |
| `src/components/featuredCategory.js` | hapus | 0 import |
| `src/components/sectionHeading.js` | hapus | 0 import |
| `src/components/templateCard.js` | hapus | 0 import |
| `src/assets/{audio,images,video}/.gitkeep` | hapus folder | kosong, tidak dirujuk |
| `audit-*.json`, `audit-*.png` (19 file, 16 MB) | hapus | artefak QA, 0 rujukan (lihat di bawah) |
| `src/spotify.js` | pindah ke `src/utils/spotify.js` | konsisten dengan helper lain |
| `src/styles/landing.css` | hapus setelah memindahkan dua aturan | desain homepage lama; selector lain sudah didefinisikan `layout.css`/`dispatch.css` |

Dua aturan yang hanya hidup di `landing.css` dipindah lebih dulu ke
`src/styles/base.css`: `.sr-only` dan `.page-section .back-link`. Sisanya
(`.page--home .hero*`, `.home-butterflies*`, `.site-header`, `.footer-simple*`,
`.page--home`) juga ada di `dispatch.css`/`layout.css`, yang diimpor sesudahnya.

### Hapus semua hasil audit di root project

Seluruh 19 file hasil audit QA Tahap 5 di root project dihapus, tanpa kecuali:

```text
audit-categories-a11y.json   audit-categories-desktop.png   audit-categories-mobile.png
audit-customize-a11y.json    audit-customize-desktop.png    audit-customize-mobile.png
audit-designs-a11y.json      audit-designs-desktop.png      audit-designs-mobile.png
audit-home-a11y.json         audit-home-desktop.png         audit-home-mobile.png
audit-home-new-mobile.png    audit-home-new.png
audit-how-a11y.json          audit-how-desktop.png          audit-how-mobile.png
audit-preview-a11y.json      audit-preview-desktop.png
```

- Total ±16 MB. Nol rujukan dari kode, dokumen, atau konfigurasi.
- Semuanya sudah dilacak git, jadi penghapusan memakai `git rm audit-*`
  (bukan hapus biasa) agar terlihat jelas di commit. Riwayatnya tetap ada di
  `git log`/`git show` bila suatu saat dibutuhkan.
- Perintahnya satu pola saja: `git rm audit-*`. Tidak ada file lain di root yang
  cocok dengan pola itu.
- Yang **tidak** dihapus: `.impeccable/config.json` dan `.impeccable/design.json`
  (konfigurasi, bukan hasil audit), begitu pula `skills-lock.json`,
  `DEPLOYMENT.md`, `PRODUCT.md`, `DESIGN.md`.
- Audit ulang nanti disimpan di luar root (mis. `C:\Users\anaka\AppData\Local\Temp`)
  atau di `.scratch/<feature>/`, bukan lagi di root project.


## Perubahan yang dikerjakan

1. `git switch -c refactor/feature-folders`.
2. `git mv` 10 modul dari `src/pages/` ke `src/features/<alur>/`.
3. `git mv src/spotify.js src/utils/spotify.js`.
4. Perbarui path import relatif: di fitur memakai `../../`, di `components/`
   `../utils/spotify.js`, di `utils/` `./spotify.js`.
5. Perbarui import di `src/main.js`, termasuk lazy import
   `./features/card/cardExperience.js`.
6. Pindahkan `.sr-only` dan `.page-section .back-link` ke `base.css`, hapus
   `landing.css` beserta importnya.
7. Hapus modul mati, folder `src/assets/`, dan seluruh hasil audit di root
   dengan `git rm audit-*` (19 file).
8. Perbarui struktur folder di `README.md` dan `AGENTS.md` (izin menyusul,
   dicatat sebagai langkah terpisah).

## Verifikasi

- `npm run build` lulus; satu warning chunk Three.js >500 kB tetap dianggap
  normal.
- `npm run dev`, lalu periksa console bersih dan tanpa 404 untuk ketujuh route:
  `/`, `/categories`, `/how-it-works`, `/choose-your-design`, `/customize`,
  `/preview-share`, `/card`.
- Alur manual: filter kategori, buka modal preview, Customize → ubah teks →
  Save Draft → Continue, buka amplop, salin tautan, buka `/card#c=...`, unduh
  PNG.
- Perbandingan visual sebelum/sesudah pada lebar 1440 dan 390 px untuk tujuh
  route (screenshot), khususnya navbar, hero, dan footer setelah
  `landing.css` dihapus.
- `git grep` untuk `pages/`, `spotify.js` lama, dan `landing.css` memastikan
  tidak ada path basi.

## Risiko dan mitigasi

- **Cascade CSS berubah** karena `landing.css` hilang → screenshot
  sebelum/sesudah; jika ada perbedaan, pindahkan aturan yang terbukti dipakai.
- **Path import terlewat** → build Vite gagal cepat; runtime dicek lewat console.
- **Tidak ada test otomatis** → verifikasi manual di atas wajib, bukan opsional.

## Rollback

Semua langkah dalam satu branch dan satu commit (setelah disetujui). Rollback =
`git switch main`, atau `git revert` commit tersebut. Riwayat `git mv` menjaga
sejarah file tetap terlacak.

## Yang diserahkan ke pelaksana

- Penamaan folder `how-it-works` dan `card` (dipilih agar cocok dengan route).
- Urutan pemindahan file dalam satu commit.
- Apakah `src/assets/` perlu dipertahankan sebagai dokumentasi placeholder;
  default: dihapus, dibuat ulang saat aset pertama dipakai.
