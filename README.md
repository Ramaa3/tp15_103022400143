# TP15 — Full Stack Workspace

Monorepo tugas dengan folder terpisah untuk frontend, backend, database, dan jurnal.

## Struktur

```text
backend/    NestJS API, konfigurasi CORS dan environment
frontend/   React + Vite, halaman status dan konfigurasi deployment Vercel
database/   Skema PostgreSQL
docs/       Jawaban dan catatan pengerjaan jurnal
```

## Menjalankan lokal

1. Salin `backend/.env.example` ke `backend/.env`, lalu isi koneksi PostgreSQL dan secret lokal. Salin `frontend/.env.example` ke `frontend/.env`.
2. Terminal pertama: `cd backend`, `npm install`, `npm run start:dev`.
3. Terminal kedua: `cd frontend`, `npm install`, `npm run dev`.
4. Buka `http://localhost:5173`; endpoint pemeriksaan adalah `http://localhost:3001/api/health`.

Perintah dari root repositori tersedia sebagai `npm run dev:backend` dan `npm run dev:frontend` (masing-masing tetap dijalankan di terminal sendiri). Konfigurasi produksi Next.js yang ada di root adalah scaffold awal proyek; aplikasi tugas React + Vite yang dideploy berada di `frontend/`.

Untuk registrasi proyek cloud, deploy backend sebagai Web Service dan frontend sebagai proyek Vercel terpisah. Catatan variable dan jawaban soal ada di [docs/jurnal.md](docs/jurnal.md).
