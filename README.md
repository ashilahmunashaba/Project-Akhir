# DEARLY

**The Beauty of Little Things.** — kartu kecil, kenangan tetap.

DEARLY adalah aplikasi kartu ucapan digital. Pengirim memilih momen lewat
kategori dan template, menulis kartu di editor dengan pratinjau langsung, lalu
membagikan satu tautan. Penerima membuka amplop 3D dan membaca kartunya tanpa
akun, tanpa unduhan, dan tanpa server.

Frontend-only: **Vite + HTML + CSS + JavaScript vanilla (ES modules)**, Three.js
untuk amplop/pratinjau 3D, dan Lucide untuk ikon. Tidak ada backend, database,
API key, atau environment variable. Seluruh data kartu tinggal di browser dan,
saat dibagikan, dikodekan ke dalam fragment URL.

> Status: build produksi lulus, 7 route selesai, **belum di-deploy**. Lihat
> `DEPLOYMENT.md`; jangan deploy atau membeli domain tanpa persetujuan.

## Menjalankan

Butuh Node.js 22 atau lebih baru.

```bash
npm install
npm run dev      # http://127.0.0.1:5174
npm run build    # keluaran di dist/
npm run preview  # http://127.0.0.1:4174
```

Port 5174 (dev) dan 4174 (preview) dipatok di `vite.config.js`, jadi projekt
tidak bentrok dengan yang memakai 5173.

## Route

Router sederhana berbasis `window.location.pathname` di `src/main.js`. Setiap
perpindahan halaman adalah page load penuh (bukan SPA).

| Route | Fungsi | Modul |
| --- | --- | --- |
| `/` | Homepage: hero, formulir dispatch, rak kategori | `pages/home.js` |
| `/categories` | Delapan kategori | `pages/categoriesPage.js` |
| `/how-it-works` | Tiga langkah pembuatan kartu | `pages/howItWorksPage.js` |
| `/choose-your-design` (alias `/templates`) | Galeri 16 template + filter | `pages/designs.js`, `pages/designsController.js` |
| `/customize?template=<id>` | Editor tiga panel | `pages/customize.js`, `pages/customizeController.js` |
| `/preview-share?template=<id>` | Pratinjau akhir, amplop 3D, panel bagikan | `pages/previewShare.js`, `pages/cardExperience.js` |
| `/card#c=<payload>` | Halaman penerima | `pages/cardPage.js`, `pages/cardExperience.js` |

Filter dan template aktif tercermin di URL, mis. `/choose-your-design?category=wedding`
dan `/customize?template=floral-wedding`. `cardExperience.js` diimpor secara lazy
hanya saat route preview/penerima dibuka.

## Alur

Homepage → kategori → galeri template → **Customize Design** →
`/customize?template=<id>` → **Continue** → `/preview-share?template=<id>` →
salin tautan / WhatsApp / unduh PNG → penerima membuka `/card#c=<payload>`.

Template terpilih diteruskan lewat query string; `sessionStorage` hanya cadangan,
jadi pengguna tidak memilih ulang di setiap halaman.

## Kategori dan template

Delapan kategori di `src/data/categories.js`: Ulang Tahun, Pernikahan, Wisuda,
Ulang Tahun Pernikahan, Terima Kasih, Selamat, Cinta & Persahabatan, Momen
Lainnya. Masing-masing punya tepat dua template di `src/data/designTemplates.js`
(16 total, mis. `birthday-classic`, `wedding-romance`, `love-letter`,
`forever-friends`).

## Editor

Halaman `/customize` memakai tiga area: **Editing Tools** (kiri), **Live Card
Preview** (tengah), **Properties** (kanan); di layar ≤980px panel ditumpuk dengan
pratinjau lebih dulu.

- Teks: teks bawaan Recipient, Sender, dan Message bisa disunting tetapi tidak
  bisa dihapus; teks tambahan bisa ditambah, dipindah, diubah ukuran, dan
  dihapus (maksimal 12 lapis).
- Foto: unggah JPG/PNG/WebP (maks 10 MB per file, dikompres ke sisi terpanjang
  900 px, maksimal 6 foto per kartu).
- Warna: teks, latar, dan aksen lewat swatch atau color picker.
- Font: Playfair Display, Bodoni Moda, Cormorant Garamond, Manrope.
- Dekorasi: flower, ribbon, spark, heart (maksimal 10).
- Musik: cari lagu di Spotify, lalu tempel tautan track/album/playlist/URI.
  Tidak memakai API atau OAuth; pemutar memakai embed publik.
- **Save Draft** menyimpan ke `sessionStorage` per template dan dipulihkan saat
  editor dibuka lagi. **Preview Card** membuka modal tanpa mengubah draft.

## Berbagi dan halaman penerima

- Amplop 3D prosedural (Three.js) di `/preview-share` dan `/card`: klik amplop →
  flap terbuka → kartu keluar → kartu DOM beresolusi tinggi menggantikan kanvas
  agar teks nyaman dibaca. `prefers-reduced-motion` melewati animasi.
- Payload kartu dinormalisasi (`utils/cardData.js`), dikodekan ke `#c=` di URL,
  dan dipulihkan penerima tanpa jaringan. Batas praktis tautan `LINK_LIMIT` 1800
  karakter; foto diperkecil lebih dulu, dan bila tetap terlalu besar foto tidak
  ikut (status memberi tahu, unduhan PNG tetap memakai foto lengkap).
- Bagikan: salin tautan (dengan fallback kolom readonly jika clipboard ditolak),
  buka WhatsApp dengan pesan dan tautan, unduh PNG 1200×1680 lewat Canvas 2D
  (`utils/cardCanvas.js`).
- Halaman penerima `/card` tanpa menu editor; jika payload tidak ada, halaman
  menyatakan kartu tidak ditemukan.

## Batasan

Tanpa backend, tautan ini **bukan short link**, tidak bisa diubah setelah
dibagikan, dan tidak punya analitik. Payload ada di URL, jadi jangan masukkan
informasi sensitif. Video, akun, pembayaran, dan penyimpanan server belum ada.
Build memunculkan satu warning chunk Three.js >500 kB; Three.js sudah lazy-load,
jadi ini bukan kegagalan.

## Struktur folder

```text
dearly/
├── index.html                 # Entry HTML, meta, dan font
├── vite.config.js             # Vite: dev 5174, preview 4174
├── vercel.json                # Rewrite semua path ke index.html
├── public/                    # favicon.svg, robots.txt, _redirects
├── docs/
│   ├── agents/                # Konfigurasi skill agen (issue tracker, label, domain)
│   └── adr/                   # Architecture Decision Records
└── src/
    ├── main.js                # Router pathname + ikon Lucide + lazy 3D
    ├── pages/                 # Satu modul per route, plus controller-nya
    ├── components/            # Navbar, footer, kartu, heading, ornamen, frame
    ├── data/                  # Kategori, 16 template, langkah How It Works
    ├── styles/                # base, layout, components, home, designs,
    │                          # editor, share, landing, dispatch
    ├── three/                 # cardPreviewScene (modal), envelopeScene (amplop)
    ├── utils/                 # cardData, cardMarkup, cardCanvas, dom, toast
    ├── spotify.js             # Validasi tautan + embed Spotify
    └── assets/                # images, audio, video (siap dipakai)
```

Penyimpanan browser yang dipakai:

| Key | Isi |
| --- | --- |
| `dearly:selected-design` | Template terpilih (cadangan) |
| `dearly:customize-draft:<template>` | Draft editor |
| `dearly:card:<id>` / `dearly:card:latest` | Snapshot kartu akhir |

## Deployment

Build statis. `vercel.json` menulis ulang semua path ke `index.html` sehingga
deep link seperti `/card` tetap jalan; `public/_redirects` menyediakan aturan
serupa untuk Netlify/Cloudflare Pages. Langkah lengkap ada di `DEPLOYMENT.md`.

## Dokumentasi

- `PRODUCT.md` — pengguna, tujuan, batasan produk.
- `DESIGN.md` — arah visual: palet dispatch/postal, tipografi, komponen.
- `GLOSSARY.md` — istilah domain (kartu, draft, payload, kategori, template).
- `docs/adr/` — keputusan arsitektur beserta alasannya.
- `AGENTS.md` — konvensi kerja untuk agen: issue tracker lokal, label triage,
  layout dokumen domain.

## Dependency

- `vite` — dev server dan build.
- `three` — amplop 3D dan pratinjau kartu di modal.
- `lucide` — ikon SVG.

Tidak ada dependency runtime lain; kartu, kompresi foto, dan PNG digambar dengan
Canvas 2D.
