# DEARLY — Panduan Deployment

Panduan ini untuk menyiapkan build produksi **tanpa melakukan deployment**.
Jangan menjalankan perintah deploy atau membeli domain tanpa persetujuan.

## 1. Prasyarat

- Node.js **22 LTS** atau lebih baru.
- npm (bundled dengan Node).
- Tidak ada backend, database, API key, atau environment variable yang wajib
  diisi. Seluruh data kartu disimpan di browser dan dikirim lewat fragment URL.

## 2. Build produksi

```bash
npm install
npm run build
```

Hasil build ada di folder `dist/`. Untuk mencoba hasil build secara lokal:

```bash
npm run preview
```

Lalu buka `http://127.0.0.1:4174/`.

Build yang diharapkan: tanpa error. Satu warning yang masih muncul adalah chunk
Three.js >500 kB. File Three.js sudah di-*lazy load* dan hanya dimuat saat
halaman yang membutuhkan 3D dibuka, jadi warning ini bukan kegagalan build.

## 3. Routing SPA (wajib)

Aplikasi memakai pathname untuk:

```text
/
/categories
/how-it-works
/choose-your-design
/customize
/preview-share
/card
```

Hosting harus mengembalikan `index.html` untuk path di atas. Tanpa fallback,
refresh langsung di `/card` atau `/preview-share` akan 404.

### Netlify / Cloudflare Pages

File `public/_redirects` sudah disiapkan dan akan ikut ke `dist/_redirects`:

```text
/* /index.html 200
```

### Vercel

File `vercel.json` sudah disiapkan:

```json
{
  "rewrites": [{ "source": "/:path*", "destination": "/index.html" }]
}
```

### GitHub Pages (subpath)

GitHub Pages tidak membaca `_redirects`. Jika dipakai:

1. Set `base` di `vite.config.js`, misalnya `base: "/cardly/"`.
2. Salin `dist/index.html` menjadi `dist/404.html` setelah build.
3. Pastikan tautan internal memakai path absolut sesuai base yang dipilih.

Untuk deployment di root domain, `base` default (`"/"`) sudah benar.

## 4. Environment variables & keamanan

- Saat ini **tidak ada** `import.meta.env`, API key, token, atau secret di
  frontend. Jangan menambah variabel dengan prefix `VITE_` untuk data rahasia:
  nilainya akan ikut ter-bundle dan bisa dibaca siapa pun.
- Jika nanti ada backend, simpan secret hanya di server. Frontend boleh
  menerima public ID atau URL yang memang boleh dibuka publik.
- Upload foto dibatasi JPG/PNG/WebP maksimal 10 MB per file, lalu dikompres ke
  sisi klien. Tidak ada file yang dikirim ke server.
- Payload kartu di `/card#c=...` divalidasi dan dibatasi panjangnya. Jangan
  memasukkan data sensitif ke dalam kartu karena payload ikut di URL.

## 5. Checklist sebelum publikasi

- [ ] Jalankan `npm run build` dan `npm run preview`; buka semua route di atas.
- [ ] Pastikan hosting mengembalikan `index.html` saat refresh di `/card`.
- [ ] Cek console browser: tidak ada error.
- [ ] Cek font Google (Bodoni Moda, Cormorant Garamond, Playfair Display,
      Manrope) termuat.
- [ ] Cek tautan WhatsApp, salin tautan, dan unduhan PNG di browser nyata.
- [ ] Uji reduced motion dan WebGL fallback.
- [ ] Pastikan tidak ada secret/API key yang ikut ke bundle.
- [ ] Putuskan apakah short link/public storage diperlukan. Saat ini tidak ada.

## 6. Status backend

Tidak ada backend atau database. Tautan kartu bersifat mandiri (payload di URL),
bukan short link, tidak bisa diperbarui setelah dibagikan, dan tidak punya
analitik. Ini sudah dijelaskan jujur di UI halaman Preview & Share.
