# DEARLY

**The Beauty of Little Things.**

A little gesture. A beautiful memory.

DEARLY adalah pengalaman kartu ucapan digital. Project ini dibangun dengan
Vite + HTML + CSS + JavaScript vanilla (ES modules), Three.js, dan Lucide Icons.

> Status: **Tahap 5 — audit & persiapan deployment selesai**. Semua halaman dan
> alur utama sudah diperiksa; publikasi belum dilakukan dan menunggu persetujuan.
> Fitur dari Tahap 1–4 tetap tersedia: homepage, Categories, How It Works,
> Choose Your Design, editor, preview akhir, amplop 3D, tautan mandiri, dan
> halaman penerima.
>
> Arah visual homepage: **Elegant, Minimal, Premium Landing Page**. Homepage
> hanya memuat navbar, hero, satu deskripsi, dua tombol, satu kartu 3D, dan
> footer sederhana. Kupu-kupu 3D prosedural melintang di latar belakang tanpa
> menutupi konten. Categories, How It Works, dan Templates punya halaman
> masing-masing, bukan anchor ke section homepage. Palet yang dipakai:
> Warm Champagne `#F5EFE7`, Soft Ivory `#FBF8F3`, Dusty Rose `#E6D6CC`,
> Deep Mocha `#49362F`, dan Champagne Gold `#B69A73` sebagai aksen kecil.
> Wordmark **dearly** memakai Bodoni Moda Bold Italic lowercase, headline
> Playfair Display Bold, navigasi/deskripsi Manrope Medium.

## Menjalankan project

Pastikan Node.js minimal versi 22 terpasang.

```bash
cd <folder-proyek>
npm install
npm run dev
```

Lalu buka di browser:

```text
http://127.0.0.1:5174/
```

Port `5174` dipilih supaya tidak bentrok dengan project lain yang mungkin
menggunakan `5173`.

Halaman lain:

```text
http://127.0.0.1:5174/categories
http://127.0.0.1:5174/how-it-works
http://127.0.0.1:5174/choose-your-design
http://127.0.0.1:5174/customize?template=wedding-romance
http://127.0.0.1:5174/preview-share?template=wedding-romance
http://127.0.0.1:5174/card#c=<payload-kartu>
```

Filter dan template terpilih juga tercermin di URL, misalnya
`/choose-your-design?category=wedding` dan `/customize?template=floral-wedding`.
Tombol **Choose Category** di halaman Categories membuka filter yang sesuai.

## Build produksi (opsional)

```bash
npm run build
npm run preview
```

Hasil build ada di folder `dist/`.

## Struktur folder

```text
dearly/
├── index.html                 # Entry HTML, meta DEARLY, font Bodoni/Cormorant/Playfair/Manrope
├── vite.config.js             # Konfigurasi Vite (port 5174)
├── public/
│   └── favicon.svg            # Butterfly monogram mark DEARLY
└── src/
    ├── main.js                # Router pathname ringan + interaksi + lazy 3D
    ├── pages/
    │   ├── home.js            # Homepage minimal: hero + dua tombol + kartu 3D
    │   ├── categoriesPage.js  # Halaman Categories tersendiri
    │   ├── howItWorksPage.js  # Halaman How It Works tersendiri
    │   ├── designs.js          # Halaman Choose Your Design
    │   ├── designsController.js# Filter, modal preview, tilt, dan handoff template
    │   ├── customize.js       # Markup editor tiga panel + modal preview
    │   ├── customizeController.js # State, live preview, draft, dan semua alat editor
    │   ├── previewShare.js    # Markup Preview & Share Tahap 4
    │   ├── cardPage.js        # Markup halaman penerima (/card)
    │   └── cardExperience.js  # Data akhir, amplop, modal, copy/WA/download
    ├── utils/cardData.js      # Normalisasi draft, snapshot, payload & tautan
    ├── utils/cardMarkup.js    # Render DOM kartu akhir yang dipakai bersama
    ├── utils/cardCanvas.js    # Tekstur amplop + unduhan PNG (Canvas 2D)
    ├── components/            # Navbar, footer, story steps, kartu, heading, ornamen SVG
    ├── data/                  # Kategori, langkah How It Works, dan 16 design template
    ├── styles/                # base, layout, components, home, designs, editor, share, landing
    ├── three/
    │   ├── butterfly.js       # Kupu-kupu 3D prosedural: sayap translusen + urat
    │   ├── heroMinimalScene.js# Satu kartu 3D ivory di homepage
    │   ├── storyScene.js      # Satu scene 3D untuk 3 visual How It Works
    │   ├── homeButterflies.js # Satu renderer untuk 3 kupu-kupu homepage
    │   ├── pageButterflies.js # Satu scene 3D kupu-kupu untuk halaman Phase 2
    │   ├── cardPreviewScene.js# Satu kanvas 3D untuk preview kartu besar di modal
    │   └── envelopeScene.js   # Amplop 3D prosedural + animasi kartu keluar
    ├── utils/                 # DOM helper, toast, data & render kartu akhir
    └── assets/                # images / audio / video (siap dipakai nanti)
```

## Homepage minimal & halaman tersendiri

- Homepage hanya berisi navbar, hero, satu headline, satu deskripsi, tombol
  **Create Your Card** (`/categories`), tombol **Explore Designs**
  (`/choose-your-design`), satu kartu ivory 3D dengan aksen emas kecil, dan
  footer sederhana. Tidak ada Categories, How It Works, atau Templates penuh
  di homepage.
- Navbar memakai wordmark **DEARLY** Bodoni Moda Bold Italic dan menu
  **Categories**, **How It Works**, **Templates** yang masing-masing membuka
  halaman tersendiri. Brand, back link, dan footer kembali ke homepage.
- Konten Tahap 1 tidak dibuang: delapan kategori sekarang ada di
  `/categories`, tiga langkah How It Works beserta satu scene 3D ada di
  `/how-it-works`, dan kupu-kupu latar Phase 2 tetap ada di halaman yang
  memerlukannya.
- Tombol **Choose Category** di `/categories` membuka
  `/choose-your-design?category=<id>`, sehingga alur Create Your Card
  berlanjut ke galeri dengan filter yang sudah aktif.
- Homepage sengaja tidak memakai page frame ganda, watermark, bunga, mutiara,
  atau ribbon. Gold hanya berupa aksen kecil.
- Kupu-kupu homepage memakai satu renderer Three.js tetap untuk tiga kupu-kupu
  (dua di layar ≤700px). Geometrinya prosedural dari `butterfly.js`: sayap
  translusen berurat, warna champagne/ivory/dusty rose, kepakan dan jalur
  melengkung dengan variasi kedalaman. Kanvasnya `position: fixed`,
  `z-index: 1`, `pointer-events: none`, dan berhenti saat tab tidak terlihat.
  Gerak vertikal berbasis waktu sehingga scroll tetap halus;
  `prefers-reduced-motion` menampilkan satu frame statis.
- Kartu 3D homepage adalah satu `BoxGeometry` dengan tekstur kertas halus,
  foil tipis, bayangan lembut, dan tilt pointer yang diredam. Fallback CSS
  dipakai bila WebGL tidak tersedia.
- `prefers-reduced-motion` menonaktifkan animasi; layout desktop/tablet/mobile
  memakai whitespace lapang tanpa horizontal overflow.

## Yang sudah ada di Tahap 2 — Choose Your Design

- Halaman `/choose-your-design` dengan judul **Choose Your Design**, subjudul
  *Find a design for your moment.*, taut kembali ke homepage, dan wordmark
  DEARLY yang sama dengan homepage.
- Sembilan filter (All Designs + delapan kategori) yang bekerja tanpa reload;
  filter aktif memakai pill Deep Mocha berbatas emas dan tercermin di query URL.
- 16 template editorial: tepat dua desain untuk masing-masing delapan kategori.
  Setiap pasangan memakai motif dan tone berbeda, tekstur kertas, foil
  champagne, nama Playfair Display SemiBold, kategori, tombol **Preview** dan
  **Customize Design**. Tidak ada gambar raster di galeri.
- Preview kartu memakai CSS 3D per kartu (kedalaman, bayangan, tilt pointer
  halus) dan **satu** kanvas Three.js yang hanya dimuat saat modal Preview
  dibuka: kartu BoxGeometry berketebalan, tekstur kertas canvas, foil,
  pencahayaan lembut, bayangan jatuh, ornamen per motif, dan tilt pointer.
- Modal bisa ditutup lewat tombol, backdrop, atau Escape; fokus dikembalikan ke
  tombol asal dan kanvas 3D dibersihkan saat ditutup.
- **Customize Design** menyimpan id template di sessionStorage dan mengirimkan
  pilihan lewat `/customize?template=<id>`; halaman penerima langsung membuka
  editor dengan motif, tone, dan nama template yang masih utuh.
- `prefers-reduced-motion` menonaktifkan animasi, dan filter menyusut menjadi
  daftar bisa digeser di mobile tanpa horizontal overflow.

## Tahap 3 — Customize Your Card

Alur lengkap: Homepage → Categories → Choose Your Design → klik
**Customize Design** → `/customize?template=<id>` → **Continue** →
`/preview-share?template=<id>`. Template terpilih diteruskan lewat URL, jadi
pengguna tidak memilih ulang.

Editor memakai tiga area: **Editing Tools** (kiri), **Live Card Preview**
(tengah), dan **Properties** (kanan). Di layar ≤980px panel ditumpuk dengan
preview tampil lebih dulu.

- Teks: tambah, pilih, sunting isi, ubah ukuran serta posisi X/Y, hapus. Teks
  Recipient, Sender, dan Message bawaan template tidak bisa dihapus.
- Recipient & Sender dan Message: perubahan langsung tampil di kartu.
- Photos: upload satu atau beberapa gambar (dikompres ke maks 900px sebelum
  disimpan), pilih, ubah ukuran/posisi, dan hapus. Maksimal 6 foto per kartu.
- Colors: swatch dan color picker untuk teks, background, dan aksen.
- Fonts: Playfair Display, Bodoni Moda, Cormorant Garamond, dan Manrope.
- Decorations: tambah flower/ribbon/spark/heart, ubah ukuran/posisi, dan hapus.
- Music: tombol **Cari lagu di Spotify** membuka `open.spotify.com/search`;
  setelah memilih, tempel tautan lagu/album/playlist (atau URI `spotify:track:…`).
  Pemutar Spotify tampil di panel editor, kartu menampilkan penanda ♫, dan
  penerima bisa memutar lagu dari halaman `/card`. Tidak butuh API/OAuth.
- **Preview Card** membuka modal kartu ukuran penuh tanpa mengubah draft.
- **Save Draft** menyimpan ke `sessionStorage` per template. Jika kuota penuh,
  draft tetap disimpan tanpa foto dan toast menjelaskannya. Draft otomatis
  dipulihkan saat halaman editor dibuka ulang.
- **Back to Templates** kembali ke `/choose-your-design`; **Continue** menyimpan
  draft lalu membuka halaman Preview & Share.

Seluruh perubahan di atas langsung tampil di preview tanpa reload.

## Tahap 4 — Preview & Share

- `/preview-share?template=<id>` menampilkan kartu akhir yang identik dengan
  editor (nama, pesan, foto, warna, font, dan dekorasi diambil dari draft
  `sessionStorage`; snapshot `localStorage` jadi cadangan). Tombol **Back to
  Editor**, **Preview Card**, dan **Share Your Card** semuanya berfungsi.
- **Amplop 3D prosedural** memakai Three.js: badan amplop ivory/champagne,
  pita dusty rose, segel emas bermonogram D, tekstur kertas, bayangan, dan
  pencahayaan lembut. Klik amplop atau **Open Your Card** → flap terbuka → kartu
  keluar → kartu tampil. Setelah animasi, kartu DOM/JPEG resolusi tinggi
  menggantikan kanvas agar teks nyaman dibaca. Tombol **Lihat lagi** mengulang.
  `prefers-reduced-motion` langsung menampilkan hasil akhir tanpa animasi.
- **Tautan kartu mandiri**: seluruh payload kartu dikodekan di fragment
  `/card#c=...`, jadi penerima tidak perlu login dan tidak ada backend. Foto
  diperkecil agar URL tetap pendek; bila tetap terlalu besar, foto tidak ikut
  dan status memberi tahu. Kolom tautan readonly disediakan untuk salin manual
  bila browser menolak clipboard otomatis.
- **Bagikan**: salin tautan (clipboard + fallback manual), buka WhatsApp dengan
  pesan dan tautan, dan unduh kartu sebagai PNG 1200×1680 lewat Canvas 2D.
  Notifikasi muncul di status dan toast.
- **Halaman penerima** `/card` menampilkan amplop tertutup, tombol Open Your
  Card, animasi yang sama, lalu kartu personal. Tanpa menu editor; nyaman di
  layar kecil. Jika payload tidak ada, halaman mengatakan dengan jujur bahwa
  kartu tidak ditemukan.

### Batasan backend (jujur)

Tidak ada server/database, jadi tautan ini **bukan short link**, tidak bisa
diperbarui setelah dibagikan, dan tidak punya analitik. Payload ikut di URL,
jadi jangan memasukkan informasi sensitif. Foto mungkin tidak ikut bila URL
melebihi batas praktis; unduhan PNG tetap memakai foto lengkap. Lagu memakai
embed Spotify publik (bukan akun/login DEARLY); video, pembayaran, dan akun
belum dibuat.

## Tahap 5 — Final polish & QA

- Audit tujuh route: `/`, `/categories`, `/how-it-works`,
  `/choose-your-design`, `/customize`, `/preview-share`, dan `/card`.
- Konsistensi visual dicek: wordmark **dearly** lowercase Bodoni Moda Bold
  Italic, heading Playfair Display, body Manrope, palet champagne/ivory/dusty
  rose/deep mocha, tombol
  berbentuk pill dengan tinggi 44 px, dan grid yang beradaptasi di breakpoint
  980 px/600 px.
- QA fungsional: navigasi, kategori, 16 template, filter, preview 3D, editor,
  live preview, upload foto (JPG/PNG/WebP ≤10 MB, SVG ditolak), Save Draft,
  preview akhir, amplop, download PNG, salin tautan, WhatsApp, dan halaman
  penerima.
- Responsive diuji pada lebar 1440, 1000, 768, dan 390 px lewat iframe
  berukuran tetap: tidak ada horizontal overflow, tidak ada teks terpotong,
  grid menjadi satu kolom di layar kecil, dan menu toggle bekerja.
- Lighthouse produksi: Accessibility 100, Best Practices 100, SEO 100.
- `robots.txt`, `_redirects` (Netlify/Cloudflare Pages), dan `vercel.json`
  disiapkan. Panduan lengkap ada di `DEPLOYMENT.md`.
- Belum ada backend/database; tautan bukan short link. Video, musik, akun,
  pembayaran, dan analitik belum dibuat.

## Rencana tahap

1. ✅ Struktur project & homepage DEARLY
2. ✅ Choose Your Design + template gallery 3D
3. ✅ Card editor dengan live preview & kupu-kupu 3D homepage
4. ✅ Preview & Share: kartu akhir, amplop 3D, tautan mandiri, halaman penerima
5. ✅ Final polish, QA, dan persiapan deployment
6. Video, musik, dan pengalaman amplop lanjutan
7. Backend opsional untuk short link & penyimpanan kartu

## Catatan dependency

- `vite` — development server dan build tool.
- `three` — merender kartu hero minimal, visual How It Works, kupu-kupu 3D,
  preview kartu besar, dan amplop 3D Tahap 4.
- `lucide` — ikon SVG yang dipakai di seluruh antarmuka.

Tidak ada dependency baru yang ditambahkan untuk penyempurnaan visual ini.
