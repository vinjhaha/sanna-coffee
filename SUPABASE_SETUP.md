# Panduan Setup Database Supabase & Dasbor Admin — Sanna Coffee

Website Sanna Coffee kini sudah terintegrasi dengan **Supabase (PostgreSQL + Auth + Storage)** lengkap dengan **Dasbor Admin** (`admin.html`).

Ikuti 4 langkah singkat berikut agar database & dasbor admin langsung aktif:

---

## 1. Buat Project Supabase (Gratis)
1. Buka [https://supabase.com](https://supabase.com) lalu login / daftar akun gratis.
2. Klik **New Project**, beri nama misalnya `sanna-coffee`, pilih region terdekat (**Singapore**), dan simpan password databasenya.
3. Tunggu ±1 menit sampai project selesai dibuat.

## 2. Jalankan SQL Schema & Data Awal
1. Di dashboard Supabase, buka menu **SQL Editor** → **New Query**.
2. Buka file `supabase/schema.sql` di folder proyek ini, **copy seluruh isinya**, lalu **paste** ke SQL Editor.
3. Klik **Run**.
4. Ini otomatis membuat:
   - Tabel `site_settings`, `menu_items`, `wedding_inquiries`, `community_events`, dan `outlets`
   - Data awal (12 menu Sanna, 2 event komunitas, 2 cabang PBG & BBS)
   - Keamanan **Row Level Security (RLS)** (pengunjung hanya bisa baca + kirim form wedding; hanya admin login yang bisa edit/hapus)
   - Storage bucket `sanna-media` untuk upload foto dari dasbor admin.

## 3. Buat Akun Admin
1. Di dashboard Supabase, buka menu **Authentication** → **Users**.
2. Klik **Add user** → **Create new user**.
3. Masukkan **Email** dan **Password** admin Sanna Coffee, centang **Auto Confirm User**, lalu klik **Create user**.

## 4. Hubungkan ke Website (`supabase-config.js`)
1. Di dashboard Supabase, buka **Project Settings** → **API**.
2. Salin **Project URL** dan **anon / public key**.
3. Buka file `supabase-config.js` di folder proyek ini dan tempelkan nilainya:

```js
window.SANNA_SUPABASE_CONFIG = {
  url: "https://xxxx.supabase.co",
  anonKey: "eyJhbGciOiJIUzI1NiIs...",
  storageBucket: "sanna-media",
};
```

---

## Cara Pakai
- **Website Utama:** buka `index.html` (data menu, komunitas, outlet, nomor WA otomatis diambil dari Supabase; form Wedding Bar otomatis tersimpan ke database saat diklik).
- **Dasbor Admin:** buka `admin.html` (atau klik link **Admin Dashboard** di footer website), lalu login dengan email & password yang dibuat di langkah 3.
