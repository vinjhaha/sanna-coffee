# Panduan Praktis Sanna Coffee Landing Page (HTML + CSS + JS)

Proyek ini 100% **HTML, CSS, dan Vanilla JavaScript murni** tanpa instalasi atau build step.  
Anda cukup klik dua kali file `index.html` untuk langsung membukanya di browser, atau upload seluruh folder ini ke Netlify Drop / Vercel / GitHub Pages.

---

## 1. Cara Memasukkan Foto Asli dari Instagram `@sanna_coffee`

Cukup simpan foto asli dari IG Sanna Coffee ke folder `images/` dengan nama file di bawah ini — **tanpa perlu mengubah kode sama sekali**:

| Nama File (`images/...`) | Lokasi di Halaman | Saran Foto dari IG `@sanna_coffee` |
|---|---|---|
| `hero-main.jpg` | Hero Showcase Utama | Foto bar biru-putih / barista / pelanggan pegang cup Sanna |
| `menu-lions-tamer.jpg` | Menu & Floating Hero Card | Post **Lion's Tamer** (kopi + crumble Biscoff) |
| `menu-kopi-susu.jpg` | Menu Signature | Kopi Susu Sanna |
| `menu-butterscotch.jpg` | Menu Signature | Iced Signature Latte |
| `menu-matcha-classic.jpg` | Menu Matcha Series | Matcha Latte (post Matcha Series) |
| `menu-matcha-strawberry.jpg` | Menu Matcha Series | Strawberry Matcha (post Matcha Series) |
| `menu-matcha-blueberry.jpg` | Menu Matcha Series | Blueberry / Taro Matcha (post Matcha Series) |
| `menu-manual-brew.jpg` | Manual Brew | V60 / Japanese Iced |
| `menu-chocolate.jpg` | Non-Coffee | Iced Signature Chocolate |
| `menu-biscoff-bomb.jpg` | Pastry & Bites | Biscoff Bomb |
| `menu-cheesecake.jpg` | Pastry & Bites | Basque Burnt Cheesecake |
| `menu-croissant.jpg` | Pastry & Bites | Croissant + cup Sanna |
| `menu-nasi-goreng.jpg` | Pastry & Bites | Nasi Goreng Sanna |
| `wedding-booth.jpg` | Wedding Package (Utama) | Post *"Dari Sanna untuk Hari Bahagia"* (booth putih-biru) |
| `wedding-baristas.jpg` | Wedding Package (Kanan Atas) | Tim 3 barista berseragam di booth wedding |
| `wedding-serve.jpg` | Wedding Package (Kanan Bawah) | Penyajian kopi untuk tamu resepsi |
| `community-sanna-run.jpg` | Komunitas — Sanna Run | Poster/dokumentasi **SANNA RUN: Pengen Lari Vol. 01** |
| `community-sanna-ride.jpg` | Komunitas — Sanna Ride | Poster/dokumentasi **SANNA RIDE Vol. 1** |
| `space-bar.jpg` | Ruang — Bar Counter | Bar biru garis vertikal / maskot Sanna |
| `space-mirror.jpg` | Ruang — Mirror Corner | Sudut cermin melengkung putih-biru |
| `space-outdoor.jpg` | Ruang — Outdoor Area | Area duduk outdoor |
| `outlet-pbg.jpg` | Outlet Purbalingga Kota | Highlight **PBG** (Jl. Letkol Isdiman No. 82) |
| `outlet-bbs.jpg` | Outlet Bobotsari | Highlight **BBS** (Cabang Bobotsari) |
| `ig-1.jpg` s/d `ig-6.jpg` | Preview Feed Instagram | 6 foto terbaik terbaru `@sanna_coffee` |

> **Catatan:** Selama file foto belum dimasukkan, website otomatis menampilkan kartu grafis editorial biru-putih khas Sanna (tidak akan muncul ikon gambar rusak).

---

## 2. Cara Edit Nomor WhatsApp, Harga, & Alamat Bobotsari

Buka file `script.js` — semua pengaturan ada di bagian paling atas:
- **`CONFIG.whatsappNumber`** & **`CONFIG.weddingWhatsappNumber`**: ganti dengan nomor WA resmi (format `628xxx`).
- **`MENU_ITEMS`**: ubah nama, deskripsi, atau harga menu.
- **`OUTLETS`**: lengkapi nama jalan persis cabang Bobotsari (`id: "bbs"`).
