# TP15 — Full Stack Workspace

Monorepo tugas dengan folder terpisah untuk frontend, backend, database, dan jurnal.

## Struktur proyek

```text
backend/    NestJS API, konfigurasi CORS dan environment
frontend/   React + Vite, halaman status dan konfigurasi Vercel
database/   Skema PostgreSQL
docs/       Jawaban dan catatan pengerjaan jurnal
```

## Menjalankan lokal

### 1. Buat berkas environment

Jalankan dari root repository:

```powershell
Copy-Item backend/.env.example backend/.env
Copy-Item frontend/.env.example frontend/.env
```

Pada `backend/.env`, isi koneksi database dan secret lokal. Nilai di bawah hanya contoh; ganti dengan nilai milik Anda.

```env
DATABASE_URL="postgresql://USER:PASSWORD@HOST/DBNAME?sslmode=require"
DIRECT_URL="postgresql://USER:PASSWORD@HOST/DBNAME?sslmode=require"
JWT_SECRET="secret-acak-untuk-lokal"
PORT=3001
CORS_ORIGIN="http://localhost:5173"
GROQ_API_KEY="isi-jika-diperlukan"
```

`frontend/.env` seharusnya berisi:

```env
VITE_API_URL="http://localhost:3001"
```

Jangan commit berkas `.env` dan jangan menaruh connection string, password, atau API key di README, jurnal, maupun screenshot.

### 2. Install dependency

Buka terminal pertama:

```powershell
cd backend
npm install
```

Buka terminal kedua dari root repository:

```powershell
cd frontend
npm install
```

### 3. Jalankan aplikasi

Di terminal backend:

```powershell
cd backend
npm run start:dev
```

Di terminal frontend:

```powershell
cd frontend
npm run dev
```

Buka `http://localhost:5173`. Backend menyediakan endpoint pemeriksaan di `http://localhost:3001/api/health`, dengan respons seperti:

```json
{"status":"ok","service":"tp15-api"}
```

Build produksi lokal dapat diperiksa terpisah dari folder masing-masing dengan `npm run build`. Perintah shortcut dari root tersedia sebagai `npm run build:backend` dan `npm run build:frontend`.

## Mengambil connection string Neon

1. Login ke [Neon Console](https://console.neon.tech) dan buka project `dry-tooth-54967645`.
2. Klik **Connect** di halaman project.
3. Pilih branch yang dipakai (biasanya `main`), database, dan role.
4. Salin connection string pooled untuk `DATABASE_URL`. URL pooled biasanya memiliki akhiran `-pooler` pada hostname.
5. Pilih koneksi direct/unpooled dan salin untuk `DIRECT_URL`. Jika dashboard hanya menyediakan satu URL, connection string yang sama dapat dipakai untuk kedua variable pada konfigurasi tugas ini.
6. Tempel URL tersebut hanya ke `backend/.env` lokal. Jangan masukkan URL ke Git atau bagikan melalui screenshot.
7. Di Neon SQL Editor, jalankan isi [`database/schema.sql`](database/schema.sql) untuk membuat tabel dasar.

Dokumentasi Neon: [Connect to your database](https://neon.com/docs/serverless/serverless-driver) dan [connection pooling](https://neon.com/docs/guides/fly).

> Endpoint `/api/health` saat ini hanya memastikan server backend merespons; endpoint tersebut belum menjalankan query ke PostgreSQL.

## Deploy backend ke Render

1. Push repository ke GitHub, lalu di Render pilih **New → Web Service** dan hubungkan repository ini.
2. Isi **Root Directory** dengan `backend`.
3. Gunakan **Build Command** `npm install && npm run build` dan **Start Command** `npm run start`.
4. Tambahkan environment variables di dashboard Render:

   | Key | Value |
   |---|---|
   | `DATABASE_URL` | URL pooled dari Neon |
   | `DIRECT_URL` | URL direct/unpooled dari Neon |
   | `JWT_SECRET` | String acak panjang yang dibuat lokal |
   | `CORS_ORIGIN` | Domain frontend Vercel, isi setelah frontend dibuat |
   | `GROQ_API_KEY` | Isi hanya jika fitur tersebut dipakai |

   Render menyediakan variable `PORT` untuk Web Service; aplikasi membaca nilai tersebut dan memakai `3001` sebagai fallback lokal.

5. Deploy. Catat URL service, misalnya `https://nama-api.onrender.com`.
6. Periksa `https://nama-api.onrender.com/api/health`.

## Deploy frontend ke Vercel

1. Di Vercel pilih **Add New → Project**, lalu impor repository yang sama.
2. Set **Root Directory** ke `frontend`.
3. Pastikan framework Vite, build command `npm run build`, dan output directory `dist`.
4. Tambahkan environment variable `VITE_API_URL` dengan URL backend Render, tanpa `/api` di ujung. Contoh: `https://nama-api.onrender.com`.
5. Deploy, lalu buka URL Vercel dan pastikan halaman menampilkan status backend online.
6. Kembali ke Render dan set `CORS_ORIGIN` ke URL frontend Vercel persis, termasuk `https://` dan tanpa garis miring di akhir. Restart atau deploy ulang backend.

Vite memasukkan `VITE_API_URL` ke bundle saat build. Jika nilainya berubah, jalankan deployment frontend lagi.

## Pemecahan masalah

- **CORS error:** pastikan `CORS_ORIGIN` sama persis dengan domain Vercel, termasuk protokol.
- **Frontend masih memanggil localhost:** periksa `VITE_API_URL` di Vercel dan deploy ulang frontend.
- **API tidak terjangkau:** periksa log Render dan buka endpoint `/api/health` pada domain backend.
- **Refresh route Vercel menghasilkan 404:** pastikan `frontend/vercel.json` ter-commit dan deployment terbaru selesai.
- **Permintaan pertama ke Render lambat:** instance gratis dapat tidur ketika tidak menerima trafik.

## Catatan jurnal

Jawaban soal dan checklist lampiran ada di [docs/jurnal.md](docs/jurnal.md). Tambahkan tautan repository serta screenshot dashboard Neon, Render, dan Vercel pada jurnal akhir. Pastikan screenshot tidak menampilkan secret.
