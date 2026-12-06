# NovaLearn+ Tutoring (demo)

Aplikasi web **bimbingan belajar online (LMS tutoring)** dengan empat peran: **siswa, tutor, orang tua, dan admin**.
Ini adalah demo **frontend saja**: seluruh data adalah data dummy fiktif, tidak ada backend, API, maupun kunci rahasia.

> Merek "NovaLearn+" dan semua nama, email, serta data di dalamnya fiktif. Logo dibuat khusus untuk demo ini.

## Fitur

| Peran | Yang tersedia |
|---|---|
| **Publik** | Landing page, pilih tipe akun, pendaftaran (orang tua / siswa / tutor), verifikasi kode, login, lupa dan reset password |
| **Siswa** | Dashboard, mata pelajaran, kelas live / replay / mendatang, kuis (kerjakan, hasil, tinjau jawaban), profil, pendaftaran mata pelajaran (pilih paket, kelas, timetable, ringkasan, pembayaran) |
| **Tutor** | Dashboard dengan kalender kelas, daftar kelas, jadwalkan kelas, unggah replay dan materi, pembuat kuis bertahap, performa dan langganan siswa |
| **Orang tua** | Beranda dengan progres anak, profil |
| **Admin** | Dashboard, manajemen pengguna (siswa, orang tua, tutor), langganan (perpanjang, refund, batalkan), kelas, materi belajar, performa siswa, laporan, customer support |

Total 83 rute. Peta lengkap dari halaman HTML asli ke rute ada di folder [`docs/`](docs).

## Teknologi

| Bagian | Pustaka |
|---|---|
| Framework | React 19 (JavaScript / JSX) |
| Build tool | Vite |
| Routing | React Router 7 (semua halaman di-lazy-load) |
| Styling | Tailwind CSS 4, tema warna dan font asli dipertahankan lewat `tailwind.config.js` |
| Ikon | Iconify (`@iconify/react`) dan SVG lokal |
| Kalender | FullCalendar 7 |
| Carousel | Swiper |
| Upload file | react-dropzone |
| Lint | ESLint |

## Cara menjalankan

Butuh Node.js 18 atau lebih baru.

```bash
npm install
npm run dev
```

Buka `http://localhost:5173`. Perintah lain:

```bash
npm run build     # build produksi ke dist/
npm run preview   # lihat hasil build
npm run lint      # cek kode
```

## Menjelajah demo

Membuka `/` langsung menampilkan halaman login. Di bawah form ada panel **Demo accounts**: klik salah satu akun
untuk mengisi email dan password otomatis, lalu tekan **Login** untuk masuk ke dashboard perannya.

| Peran | Email | Password | Tujuan |
|---|---|---|---|
| Siswa | student@example.com | demo1234 | `/student/dashboard` |
| Tutor | tutor@example.com | demo1234 | `/tutor/dashboard` |
| Orang tua | parent@example.com | demo1234 | `/parent/home` |
| Admin | admin@example.com | demo1234 | `/admin/dashboard` |

Kredensial selain akun demo ditolak. Halaman lain (landing `/home`, pendaftaran `/create-account`) tetap bisa dibuka langsung.

## Struktur proyek

```
src/
  components/
    layout/    Navbar, Footer, PortalLayout, AdminLayout, Logo, menu admin
    ui/        Button, Modal, Icon
    auth/ student/ tutor/ parent/ admin/   komponen khusus tiap peran
  pages/       satu komponen per halaman, dikelompokkan per peran
  routes/      daftar rute per peran (auth, student, tutor, parent, admin)
  data/        data dummy per peran
  styles/      CSS global bawaan (kalender, dropzone, scrollbar)
public/        logo, ikon, ilustrasi
docs/          pemetaan halaman asli ke rute dan keputusan penggabungan versi
```

## Catatan

- Halaman asli berupa HTML statis dengan banyak versi bernomor untuk layar yang sama. Versi yang terlengkap dipilih,
  versi lain digabung sebagai state atau modal. Alasannya dicatat di `docs/`.
- Form hanya berupa state React; tombol kirim membuka modal sukses atau berpindah halaman.
- Gambar tutor dan poster adalah ilustrasi fiktif, bukan foto orang sungguhan.

## Deploy

Hasil `npm run build` adalah situs statis di `dist/`. Untuk hosting statis (Netlify, Vercel, GitHub Pages) tambahkan aturan
fallback agar semua rute diarahkan ke `index.html`; file `vercel.json` (Vercel) dan `netlify.toml` (Netlify) sudah disiapkan.
