# Vanilla ES modules dengan page load penuh, tanpa framework SPA

Aplikasi memakai JavaScript vanilla dan Vite saja. `src/main.js` membaca
`window.location.pathname`, merender satu modul halaman, lalu menginisialisasi
controller-nya; perpindahan halaman adalah page load penuh. Ini dipilih agar
setiap halaman membuang listener dan konteks WebGL lama secara alami
(perpindahan penuh lebih aman daripada membersihkan scene Three.js manual), dan
agar tidak ada dependency runtime yang perlu dirawat.

## Considered Options

- **React/Vue + router** — memudahkan state bersama dan transisi, tetapi
  menambah dependency dan bundel untuk tujuh halaman yang state-nya hampir
  seluruhnya lokal per halaman.
- **SPA dengan router kustom** — menghindari reload, tetapi berisiko konteks
  Three.js dan listener menumpuk antarhalaman.

## Consequences

State lintas halaman harus lewat URL (query template, fragment payload) atau
`sessionStorage`; bukan lewat store bersama.
