# DEARLY

DEARLY adalah pengalaman kartu ucapan digital tanpa backend: pengirim menyusun
**Kartu** dari **Template**, lalu membagikannya sebagai **Tautan Kartu** yang
dibuka **Penerima** di browser.

## Language

**Kartu**:
Satu kartu ucapan personal yang dibuat **Pengirim** dari satu **Template** dan
ditujukan ke satu **Penerima**.
_Avoid_: desain, greeting, e-card

**Momen**:
Alasan sosial sebuah **Kartu**, dinyatakan sebagai **Kategori**. Satu **Momen**
punya tepat dua **Template**.
_Avoid_: event, acara, tema

**Kategori**:
Kelompok **Momen** yang terdaftar di `src/data/categories.js` (Ulang Tahun,
Pernikahan, Wisuda, dan seterusnya).
_Avoid_: jenis kartu, tipe

**Template**:
Rancangan awal sebuah **Kartu** yang menentukan motif, tone, dan teks bawaan.
Terdaftar di `src/data/designTemplates.js`.
_Avoid_: desain, theme, skin

**Draft**:
**Kartu** yang sedang disunting di editor dan disimpan sementara di browser
sebelum dibagikan.
_Avoid_: project, file, simpanan

**Isi Kartu**:
Data yang membentuk sebuah **Kartu**: teks **Pengirim**, **Penerima**, dan
pesan, foto, warna, font, dekorasi, serta musik. Bentuk kanoniknya
dinormalisasi oleh `normalizeCardState`.
_Avoid_: state, model, data kartu

**Pengirim**:
Orang yang membuat dan membagikan **Kartu**.
_Avoid_: user, pemilik, sender (nama variabel tetap `sender`)

**Penerima**:
Orang yang membuka **Tautan Kartu** dan membaca **Kartu**.
_Avoid_: recipient (nama variabel tetap `recipient`), tamu, audience

**Tautan Kartu**:
URL mandiri berisi seluruh **Isi Kartu** pada fragment `#c=`. **Penerima**
membukanya tanpa akun dan tanpa server.
_Avoid_: share link, short link, URL publik

**Snapshot**:
Salinan **Isi Kartu** yang disimpan di `localStorage` sebagai cadangan saat
**Draft** tidak tersedia.
_Avoid_: backup, cache

**Amplop**:
Tampilan 3D yang menutupi **Kartu** di halaman **Penerima** sampai dibuka.
_Avoid_: cover, wrapper, envelope (nama modul tetap `envelopeScene`)
