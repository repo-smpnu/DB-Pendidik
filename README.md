# 🏫 Sistem Database Guru & Staf Sekolah Modern dengan Autentikasi Administrator

Aplikasi Web Profesional Manajemen Database Guru dan Staf Administrasi Sekolah terintegrasi dengan **Supabase** (Database & Autentikasi) dan siap dideploy ke **Vercel** dengan satu kali klik. Dibuat menggunakan **Next.js 14 (App Router)** dan **Tailwind CSS**.

Aplikasi ini dilengkapi dengan **Sistem Autentikasi Administrator** modern yang melindung data sekolah dari pengeditan ilegal oleh pihak luar. Pengunjung umum hanya dapat melakukan pencarian, filtering, melihat statistik, dan mengekspor data (Read-Only), sementara operasi penambahan, pengeditan, dan penghapusan data (CRUD) dilindungi secara ketat di sisi klien dan server menggunakan **Supabase Row Level Security (RLS)**!

---

## ✨ Fitur Unggulan

1. **🔒 Autentikasi Administrator Profesional**:
   * **Mode Tamu (Read-Only)**: Pengunjung biasa/staf umum hanya bisa mencari, memfilter, melihat statistik, dan mengekspor data ke CSV. Tombol edit/hapus/tambah dilindungi secara visual dan logis.
   * **Form Login Modern**: Floating login modal eksklusif dengan efek visual gradien, indikator kekuatan password, validasi langsung, dan tombol visibilitas password.
   * **Supabase Auth Integration**: Token sesi tersimpan otomatis di browser, mendukung auto-login saat halaman dimuat ulang.
   * **Mode Demo Otomatis**: Jika Supabase belum dikonfigurasi, sistem tetap dapat diuji coba secara aman di komputer lokal Anda menggunakan kredensial dummy super aman.

2. **📊 Dashboard Statistik Real-time**:
   * Jumlah Total Pegawai & Status Keaktifan.
   * Rasio Guru vs Staf Administrasi.
   * Grafik Distribusi Status Kepegawaian (PNS, PPPK, Honorer, Magang).
   * Grafik Jabatan Staf Administrasi terpopuler.
   * Daftar Pegawai Terbaru ditambahkan.

3. **📝 Manajemen Database Lengkap (CRUD Terproteksi)**:
   * **Create**: Tambah data pegawai dengan formulir terperinci (NIP, Nama, Jabatan, Tipe Pegawai, Status Kepegawaian, No. Telepon, Email, Alamat, Tanggal Lahir, Tanggal Masuk, dll).
   * **Read**: Tampilan tabel modern yang rapi dilengkapi detail lengkap modal saat nama atau baris diklik.
   * **Update**: Edit data pegawai yang sudah ada secara langsung dengan instan.
   * **Delete**: Hapus data pegawai dengan konfirmasi keamanan.

4. **🔍 Pencarian & Filtering Pintar (Khusus untuk Administrasi/TU)**:
   * Kolom pencarian multi-field (cari berdasarkan Nama, NIP, Jabatan, Email, No. Telp sekaligus).
   * Filter cepat berdasarkan **Tipe Pegawai** (Guru / Staf Administrasi).
   * Filter berdasarkan **Status Kepegawaian** (PNS, PPPK, Honor Komite, Honor Daerah, Magang).
   * Filter berdasarkan **Kondisi Keaktifan** (Aktif / Tidak Aktif).
   * Sistem Pengurutan (Sorting) interaktif berdasarkan Nama, Tipe, Jabatan, Status, dan Tanggal Masuk.

5. **📥 Ekspor Data**:
   * Ekspor data hasil filter ke format **CSV** dengan standar UTF-8 (bisa dibuka langsung di Excel tanpa masalah karakter/tanda baca pecah).

---

## 📂 Struktur Folder Proyek

```text
school-db/
├── app/
│   ├── layout.js          # Layout utama Next.js & font Plus Jakarta Sans
│   ├── globals.css        # Konfigurasi Tailwind & style kustom scrollbar
│   └── page.js            # Antarmuka Dashboard & Database (CRUD Terproteksi, filter, login modal)
├── lib/
│   └── supabaseClient.js  # Inisialisasi koneksi SDK Supabase Client
├── package.json           # Dependensi aplikasi (React, Next.js, Supabase)
├── tailwind.config.js     # Konfigurasi Tailwind CSS
├── postcss.config.js      # Konfigurasi PostCSS
├── next.config.js         # Konfigurasi Next.js
├── schema.sql             # Skrip SQL untuk Setup Database & Row Level Security (RLS)
└── README.md              # Dokumentasi lengkap panduan instalasi
```

---

## 🚀 Langkah 1: Setup Database di Supabase

1. Buka [Supabase](https://supabase.com/) dan masuk/buat akun gratis.
2. Buat proyek baru (*New Project*) dengan nama pilihan Anda (misalnya: `sekolah-database`).
3. Setelah proyek dibuat, buka menu **SQL Editor** di sidebar kiri.
4. Klik **New Query**.
5. Salin dan tempelkan (paste) seluruh isi file `schema.sql` yang ada dalam folder ini ke editor SQL Supabase.
6. Klik **Run** (tombol hijau di kanan bawah).
   * *Skrip ini akan membuat tabel `teachers_staff`, mengonfigurasi Row Level Security (RLS) di mana akses SELECT dibuka untuk umum, tetapi akses INSERT, UPDATE, dan DELETE diproteksi secara ketat hanya untuk user yang lolos Supabase Auth (`authenticated`).*
7. Buat akun Administrator pertama Anda di Supabase:
   * Buka menu **Authentication** di sidebar kiri -> **Users**.
   * Klik **Add User** -> **Create User**.
   * Masukkan Email dan Kata Sandi admin yang Anda inginkan (misalnya: `admin@sekolah.sch.id`).
   * Hilangkan centang pada pilihan "Auto-confirm User" jika ingin memverifikasi manual, atau biarkan tercentang agar akun langsung aktif secara instan.
   * Klik **Save**.
8. Pergi ke menu **Project Settings** (ikon gerigi di kiri bawah) -> **API**.
9. Temukan dan salin nilai dari:
   * **Project API keys** `anon public` -> Ini akan menjadi `NEXT_PUBLIC_SUPABASE_ANON_KEY` Anda.
   * **Project URL** -> Ini akan menjadi `NEXT_PUBLIC_SUPABASE_URL` Anda.

---

## 🚀 Langkah 2: Menjalankan di Komputer Lokal (Local Development)

1. Pastikan Anda sudah menginstal [Node.js](https://nodejs.org/) (versi 18 ke atas).
2. Ekstrak file zip proyek ini ke komputer Anda.
3. Buka terminal/command prompt di dalam folder proyek tersebut.
4. Instal dependensi dengan menjalankan perintah:
   ```bash
   npm install
   ```
5. Buat file baru bernama `.env.local` di root folder proyek dan isi dengan kredensial Supabase Anda:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://your-supabase-url.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
   ```
6. Jalankan server lokal:
   ```bash
   npm run dev
   ```
7. Buka browser dan buka alamat `http://localhost:3000`. Aplikasi siap digunakan!

---

## 🚀 Langkah 3: Deploy ke Vercel (Gratis & Mudah)

1. Push atau upload folder proyek Anda ke repositori pribadi di **GitHub**, **GitLab**, atau **Bitbucket**.
2. Masuk ke [Vercel](https://vercel.com/) menggunakan akun GitHub Anda.
3. Klik tombol **Add New...** -> **Project**.
4. Impor repositori GitHub proyek sekolah ini.
5. Pada bagian **Environment Variables**, tambahkan dua variabel penting berikut:
   * Name: `NEXT_PUBLIC_SUPABASE_URL` | Value: *(Isi dengan Project URL Supabase Anda)*
   * Name: `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Value: *(Isi dengan Anon Public Key Supabase Anda)*
6. Klik **Deploy**.
7. Tunggu sekitar 1-2 menit hingga proses build selesai. Vercel akan memberikan tautan (URL) domain gratis yang bisa Anda bagikan langsung ke pihak sekolah atau staf tata usaha untuk mulai mengelola data!

---

## ⚙️ Penjelasan Desain Database Keamanan (`schema.sql`)

Sistem keamanan database mengandalkan fitur bawaan Postgres tingkat tinggi (Row Level Security):
- **Akses Publik**: Siapapun dapat membaca daftar staf sekolah. Kebijakan ini diatur melalui query RLS:
  ```sql
  CREATE POLICY "Enable read access for all users" ON public.teachers_staff FOR SELECT USING (true);
  ```
- **Akses Admin Terproteksi**: Modifikasi data (tambah, edit, hapus) dihalangi langsung di level database postgres kecuali jika request membawa JSON Web Token (JWT) autentikasi yang valid dari Supabase Auth:
  ```sql
  CREATE POLICY "Enable insert for authenticated users only" ON public.teachers_staff FOR INSERT TO authenticated WITH CHECK (true);
  CREATE POLICY "Enable update for authenticated users only" ON public.teachers_staff FOR UPDATE TO authenticated USING (true);
  CREATE POLICY "Enable delete for authenticated users only" ON public.teachers_staff FOR DELETE TO authenticated USING (true);
  ```
  Ini berarti, bahkan jika seseorang berhasil membobol front-end atau memodifikasi Javascript di browser mereka, Supabase akan menolak request mutasi data tersebut karena tidak memiliki token otentikasi administrator yang sah!

---

Dibuat dengan ❤️ untuk sistem tata usaha sekolah yang aman, modern, dan transparan. Jika Anda mengalami kesulitan dalam deploy, silakan ikuti petunjuk konfigurasi di atas.
