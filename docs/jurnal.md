# Catatan Jawaban Jurnal TP14

> Sesuaikan `NIM_Nama` pada nama berkas jurnal final dan tambahkan tangkapan layar dashboard akun milik sendiri. Jangan menyertakan nilai rahasia dari berkas `.env`.

## 1. Development vs Production

| Aspek | Development (lokal) | Production (cloud) |
|---|---|---|
| Alamat frontend | `http://localhost:5173` | URL proyek Vercel, misalnya `https://nama.vercel.app` |
| Alamat backend | `http://localhost:3001` | URL Web Service Render, misalnya `https://nama.onrender.com` |
| Basis data | PostgreSQL lokal | PostgreSQL cloud (Neon) |
| Sumber konfigurasi | Berkas `.env` lokal | Dashboard Render dan Vercel |
| Menjalankan backend | `npm run start:dev` | Perintah Start Render: `npm run start` |
| Protokol | HTTP | HTTPS |

`JWT_SECRET` tidak ditulis langsung dalam kode karena nilainya rahasia: bila ditanam dalam source code, nilainya ikut tersimpan di Git dan dapat terbaca orang lain. Gunakan environment variable dan isi nilainya di konfigurasi lokal/hosting.

## 2. `main.ts`: port dan CORS dari environment

`backend/src/main.ts` membaca port dari `process.env.PORT` (fallback lokal `3001`) dan origin yang diizinkan dari `CORS_ORIGIN`. Daftar origin dipisah koma bila lebih dari satu. Backend dipasang pada `0.0.0.0` agar dapat menerima koneksi dari platform hosting. Gunakan URL frontend production yang persis di `CORS_ORIGIN`, termasuk protokol dan tanpa garis miring tambahan.

## 3. `auth.constants.ts` dan `JWT_SECRET`

`backend/src/auth/auth.constants.ts` membaca `process.env.JWT_SECRET`. Fallback `dev-secret-ganti-di-produksi` hanya untuk lokal; proses production berhenti jika secret belum diatur. Untuk membuat nilai acak, jalankan `node -e "console.log(require('crypto').randomBytes(48).toString('base64url'))"` di terminal pribadi. Simpan hasilnya langsung sebagai secret di Render, jangan kirim ke Git atau jurnal.

Jika `JWT_SECRET` production bocor, pihak lain dapat memalsukan token yang ditandatangani dengan secret tersebut. Ganti secret di dashboard, cabut sesi/token lama, dan jangan pernah memasukkan nilai asli ke laporan.

## 4. `.env.example` dan `.gitignore`

Template ada di `backend/.env.example` dan `frontend/.env.example`; isinya nama variable dan contoh non-rahasia. `.gitignore` mengabaikan semua berkas `.env` tetapi memperbolehkan `.env.example`. Berkas lokal `.env` jangan di-commit. `VITE_API_URL` boleh dibaca browser karena memang konfigurasi publik; `JWT_SECRET`, `DATABASE_URL`, dan `GROQ_API_KEY` hanya untuk backend.

## 5. `VITE_API_URL` dan `vercel.json`

Frontend membaca `import.meta.env.VITE_API_URL` pada `frontend/src/lib/api.ts`, dengan fallback lokal `http://localhost:3001`. Vite membundel variable berawalan `VITE_` saat build, jadi ubah variable lalu build ulang. Di Vercel set `VITE_API_URL` ke URL backend Render. `frontend/vercel.json` mengarahkan route SPA ke `index.html`, sehingga refresh route tidak menghasilkan 404. Atur juga `CORS_ORIGIN` backend ke domain frontend production.

## 6. Diagnosis error

| No | Gejala | Penyebab paling mungkin |
|---|---|---|
| 1 | Console menampilkan CORS error, padahal backend hidup | **C** — `CORS_ORIGIN` tidak sama persis dengan origin frontend (termasuk protokol). |
| 2 | Setelah deploy, me-refresh halaman `/login` menghasilkan 404 | **B** — belum ada rewrite SPA ke `index.html` pada `vercel.json`. |
| 3 | Semua request ke API diblokir, console menyebut mixed content | **A** — `VITE_API_URL` masih memakai `http://` saat halaman production memakai HTTPS. |
| 4 | Request pertama setelah lama tidak dipakai butuh sekitar 1 menit | **D** — instance gratis Render tidur saat tidak ada trafik. |

## 7. Akun dan repositori

Siapkan akun Neon (PostgreSQL), Render, dan Vercel dengan login GitHub sendiri. Push kode ke repositori GitHub terpisah atau monorepo ini. Deploy folder `backend` sebagai Web Service dan folder `frontend` sebagai proyek Vercel; isi environment variable production pada dashboard masing-masing. Lampirkan tautan GitHub dan screenshot dashboard setelah login pada jurnal akhir. Jangan lampirkan secret/token.

## Checklist lampiran

- Jawaban soal 1–7 dan kode hasil lengkap.
- Tautan repositori GitHub.
- Tangkapan layar dashboard Neon, Render, dan Vercel setelah login.
- Tidak menyertakan isi `.env`, password, API key, atau nilai JWT secret.
