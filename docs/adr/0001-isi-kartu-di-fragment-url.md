# Isi Kartu dikirim di fragment URL, bukan backend

DEARLY menyimpan seluruh Isi Kartu ke dalam fragment `#c=` pada Tautan Kartu,
sehingga Penerima bisa membuka kartu tanpa akun, tanpa database, dan tanpa
biaya server. Konsekuensinya disengaja: tautan bukan short link, tidak bisa
diubah setelah dibagikan, tidak punya analitik, dan foto bisa terlewat bila
melewati batas panjang URL (`LINK_LIMIT` 1800 karakter).

## Considered Options

- **Backend + short link** — lebih ramah tautan dan bisa diedit, tetapi butuh
  hosting, database, biaya, dan alur akun; ditolak untuk tahap ini.
- **File HTML mandiri yang diunduh** — tidak bisa dibuka lewat chat dengan
  mudah; ditolak.
