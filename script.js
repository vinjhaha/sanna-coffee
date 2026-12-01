/* ==========================================================================
   SANNA COFFEE PURBALINGGA — Interactive Vanilla JS (Zero Dependencies)
   Edit bagian CONFIG & DATA di bawah ini untuk memperbarui nomor WA, harga,
   daftar menu, atau alamat cabang Bobotsari kapan saja.
   ========================================================================== */

const CONFIG = {
  brandName: "Sanna Coffee Purbalingga",
  instagramHandle: "@sanna_coffee",
  instagramUrl: "https://www.instagram.com/sanna_coffee/",
  threadsUrl: "https://www.threads.net/@sanna_coffee",
  // Ganti dengan nomor WhatsApp admin Sanna Coffee (format 628xxx tanpa + atau 0)
  whatsappNumber: "6281234567890",
  weddingWhatsappNumber: "6281234567890",
  openHourWib: 8,
  closeHourWib: 24,
};

/* ================= TERJEMAHAN BILINGUAL (ID / EN) ================= */
const TRANSLATIONS = {
  "nav.menu": { id: "Menu", en: "Menu" },
  "nav.wedding": { id: "Wedding Bar", en: "Wedding Bar" },
  "nav.community": { id: "Komunitas", en: "Community" },
  "nav.space": { id: "Ruang", en: "Space" },
  "nav.outlets": { id: "Lokasi", en: "Outlets" },
  "nav.bookWedding": { id: "Pesan Wedding", en: "Book Wedding" },

  "hero.eyebrow": {
    id: "Purbalingga Kota & Bobotsari • Buka 08.00 – 00.00 WIB",
    en: "Purbalingga City & Bobotsari • Open 8 AM – 12 AM",
  },
  "hero.titleLine1": { id: "Kopi, Matcha,", en: "Coffee, Matcha," },
  "hero.titleLine2": { id: "dan Cerita di", en: "and Moments at" },
  "hero.titleHighlight": { id: "Sanna Coffee.", en: "Sanna Coffee." },
  "hero.subtitle": {
    id: "Ruang singgah modern di Purbalingga & Bobotsari untuk kerja produktif sejak pagi, nongkrong hangat hingga tengah malam, hingga layanan Sanna Wedding Coffee Bar di hari bahagiamu.",
    en: "A modern coffee house in Purbalingga & Bobotsari crafted for focused morning WFC sessions, late-night hangouts, active communities, and our signature Sanna Wedding Coffee Bar.",
  },
  "hero.ctaPrimary": { id: "Jelajahi Menu", en: "Explore Menu" },
  "hero.ctaSecondary": { id: "Sanna Wedding Package", en: "Sanna Wedding Package" },
  "hero.stat1": { id: "Cabang Aktif (PBG & BBS)", en: "Active Outlets (PBG & BBS)" },
  "hero.stat2Val": { id: "16 Jam", en: "16 Hrs" },
  "hero.stat2": { id: "08.00 – 00.00 WIB Tiap Hari", en: "8 AM – 12 AM Every Day" },
  "hero.stat3": { id: "Cups Siap untuk Wedding Bar", en: "Cups Ready for Wedding Bar" },
  "hero.floatTopBadge": { id: "Signature Favorit", en: "House Signature" },
  "hero.floatTopDesc": {
    id: "Espresso lembut, velvet foam & crumble renyah",
    en: "Silky espresso, velvet foam & Biscoff crumble",
  },
  "hero.floatBottomTitle": { id: "Sanna Wedding Bar", en: "Sanna Wedding Bar" },
  "hero.floatBottomDesc": {
    id: "Dari Sanna untuk Hari Bahagia",
    en: "Crafted by Sanna for Your Special Day",
  },

  "menu.eyebrow": { id: "Menu Pilihan Sanna", en: "Curated Menu" },
  "menu.title": { id: "Racikan Rasa untuk Setiap Suasana", en: "Crafted Flavors for Every Mood" },
  "menu.subtitle": {
    id: "Dari Lion’s Tamer yang ikonik dan trio Matcha Series yang segar, hingga pastry hangat dan makanan berat pendamping nongkrong.",
    en: "From our iconic Lion’s Tamer and refreshing Matcha Series trio, to warm pastries and hearty bites made for sharing.",
  },
  "menu.orderCta": { id: "Tanya / Pesan via WhatsApp", en: "Order / Ask via WhatsApp" },
  "menu.note": {
    id: "* Harga & ketersediaan varian dapat berbeda sesuai promo musiman di outlet Purbalingga & Bobotsari.",
    en: "* Prices and seasonal availability may vary across our Purbalingga & Bobotsari outlets.",
  },

  "wedding.eyebrow": { id: "Sanna Wedding Package", en: "Sanna Wedding Package" },
  "wedding.title": { id: "Dari Sanna untuk Hari Bahagia.", en: "From Sanna for Your Happiest Day." },
  "wedding.subtitle": {
    id: "Hadirkan pengalaman coffee bar profesional langsung di resepsi pernikahan, lamaran, atau acara korporatmu. Lengkap dengan booth biru-putih khas Sanna dan tim barista berseragam.",
    en: "Bring a boutique coffee bar straight to your wedding reception, engagement, or private celebration—complete with Sanna’s iconic blue-white booth and uniformed baristas.",
  },
  "wedding.includedTitle": { id: "Sudah Termasuk dalam Paket", en: "Included in Every Package" },
  "wedding.estimatorTitle": { id: "Simulasi Paket Wedding Bar", en: "Wedding Bar Package Estimator" },
  "wedding.estimatorSubtitle": {
    id: "Atur jumlah cup & pilihan menu untuk langsung terhubung ke tim Wedding Sanna via WhatsApp.",
    en: "Customize your cup count and drink selection to send an instant inquiry via WhatsApp.",
  },
  "wedding.cupLabel": { id: "Estimasi Jumlah Cup", en: "Estimated Cup Count" },
  "wedding.menuMixLabel": { id: "Pilih Menu untuk Tamu (Min. 2)", en: "Select Guest Drinks (Min. 2)" },
  "wedding.addonsLabel": { id: "Tambahan Opsional", en: "Optional Add-Ons" },
  "wedding.nameLabel": { id: "Nama Pemesan / Pengantin", en: "Your Name / Couple Name" },
  "wedding.phoneLabel": { id: "Nomor WhatsApp", en: "WhatsApp Number" },
  "wedding.dateLabel": { id: "Rencana Tanggal Acara", en: "Planned Event Date" },
  "wedding.venueLabel": { id: "Lokasi / Area Acara", en: "Venue / Event Area" },
  "wedding.estimateRangeLabel": {
    id: "Kisaran Investasi Mulai Dari",
    en: "Estimated Investment Starting From",
  },
  "wedding.submitCta": { id: "Kirim Simulasi ke WhatsApp Sanna", en: "Send Inquiry via Sanna WhatsApp" },
  "wedding.disclaimer": {
    id: "Estimasi awal bersifat indikatif — tim Sanna akan kirimkan penawaran resmi & jadwal tasting gratis.",
    en: "Initial estimate is indicative — Sanna’s team will follow up with an official quote & tasting details.",
  },

  "community.eyebrow": { id: "Sanna Community Hub", en: "Sanna Community Hub" },
  "community.title": { id: "Lebih dari Sekadar Kedai Kopi.", en: "More Than Just a Coffee Shop." },
  "community.subtitle": {
    id: "Sanna adalah titik temu komunitas aktif Purbalingga. Mulai dari lari pagi 5K bareng hingga gowes santai yang ditutup dengan segelas kopi dingin.",
    en: "Sanna is where Purbalingga’s vibrant youth communities gather—from energetic 5K morning runs to scenic group rides ending over iced coffee.",
  },

  "space.eyebrow": { id: "Ruang & Suasana", en: "The Sanna Space" },
  "space.title": {
    id: "Nyaman untuk WFC Pagi, Seru untuk Nongkrong Malam.",
    en: "Built for Morning WFC, Alive for Midnight Hangouts.",
  },
  "space.subtitle": {
    id: "Desain minimalis putih-biru yang bersih, pencahayaan hangat, area indoor ber-AC dengan banyak colokan, sudut cermin ikonik, hingga halaman outdoor yang sejuk.",
    en: "Clean white-and-cobalt architecture, bright daylight seating with ample power outlets, our iconic curved mirror corner, and a breezy outdoor courtyard.",
  },
  "space.morningTitle": { id: "Mode Produktif & WFC", en: "Productive WFC Mode" },
  "space.morningDesc": {
    id: "Wi-Fi cepat, meja lapang, colokan di tiap sudut, dan kopi susu segar untuk temani deadline-mu.",
    en: "Fast Wi-Fi, spacious tables, power outlets within reach, and freshly pulled espresso to fuel your workday.",
  },
  "space.nightTitle": { id: "Nongkrong & Cerita Malam", en: "Evening & Late-Night Vibes" },
  "space.nightDesc": {
    id: "Suasana outdoor santai bersama teman, komunitas, dan dessert manis hingga tengah malam.",
    en: "Relaxed outdoor seating with friends, community stories, and comforting bites open until midnight.",
  },
  "space.wifiCard": {
    id: "Free High-Speed Wi-Fi & Colokan di Setiap Sudut",
    en: "Free High-Speed Wi-Fi & Power Outlets at Every Corner",
  },

  "outlets.eyebrow": { id: "Lokasi & Jam Operasional", en: "Locations & Hours" },
  "outlets.title": {
    id: "Temukan Sanna Terdekat di Purbalingga.",
    en: "Visit Our Outlets in Purbalingga.",
  },
  "outlets.subtitle": {
    id: "Hadir di dua titik strategis — Purbalingga Kota dan Bobotsari — buka setiap hari mulai pukul 08.00 hingga 00.00 WIB.",
    en: "Serving you across two strategic spots — Purbalingga City and Bobotsari — open daily from 8:00 AM to 12:00 AM.",
  },

  "instagram.eyebrow": { id: "Momen Terbaru", en: "Latest Moments" },
  "instagram.title": {
    id: "Ikuti Keseharian Kami di @sanna_coffee",
    en: "Follow Our Daily Pour on @sanna_coffee",
  },
  "instagram.subtitle": {
    id: "Menu musiman, jadwal Sanna Run & Sanna Ride berikutnya, hingga dokumentasi Sanna Wedding Package terbaru.",
    en: "Seasonal drops, upcoming Sanna Run & Sanna Ride schedules, and fresh highlights from Sanna Wedding Package.",
  },
  "instagram.followCta": {
    id: "Buka Instagram @sanna_coffee",
    en: "Open Instagram @sanna_coffee",
  },

  "footer.tagline": {
    id: "Ruang kopi modern, komunitas aktif, dan layanan wedding coffee bar kebanggaan Purbalingga.",
    en: "Purbalingga’s modern coffee house, active community hub, and boutique wedding coffee bar.",
  },
  "footer.quickLinks": { id: "Navigasi", en: "Navigation" },
  "footer.outletsTitle": { id: "Outlet Kami", en: "Our Outlets" },
  "footer.connectTitle": { id: "Terhubung", en: "Connect" },
  "footer.rights": { id: "Seluruh hak cipta dilindungi.", en: "All rights reserved." },
};

/* ================= DATA MENU ================= */
const MENU_CATEGORIES = [
  { id: "all", label: { id: "Semua Menu", en: "All Menu" } },
  { id: "signature", label: { id: "Signature Coffee", en: "Signature Coffee" } },
  { id: "matcha", label: { id: "Matcha Series", en: "Matcha Series" } },
  { id: "manual", label: { id: "Manual Brew & Non-Coffee", en: "Manual Brew & Non-Coffee" } },
  { id: "food", label: { id: "Pastry & Bites", en: "Pastry & Bites" } },
];

let MENU_ITEMS = [
  {
    id: "lions-tamer",
    name: "Lion's Tamer",
    category: "signature",
    price: "Rp 24.000",
    badge: { id: "Ikonik Sanna", en: "Sanna Icon" },
    featured: true,
    image: "images/menu-lions-tamer.jpg",
    theme: "biscoff",
    notes: { id: "Creamy • Caramel Crunch • Bold Espresso", en: "Creamy • Caramel Crunch • Bold Espresso" },
    desc: {
      id: "Signature andalan Sanna Coffee: espresso house-blend lembut berpadu velvet milk foam dan taburan crumble karamel renyah yang bikin ketagihan.",
      en: "Sanna’s flagship signature: velvety house-blend espresso layered with silky milk foam and generous caramelized crunchy crumble.",
    },
  },
  {
    id: "kopi-susu-sanna",
    name: "Kopi Susu Sanna",
    category: "signature",
    price: "Rp 20.000",
    badge: { id: "Best Seller", en: "Best Seller" },
    image: "images/menu-kopi-susu.jpg",
    theme: "coffee",
    notes: { id: "Gula Aren • Creamy • Seimbang", en: "Palm Sugar • Creamy • Balanced" },
    desc: {
      id: "Racikan kopi susu gula aren favorit harian warga Purbalingga—manis pas, body creamy, dan tetap terasa karakter kopinya.",
      en: "Purbalingga’s daily favorite palm-sugar iced latte—smooth, gently sweet, creamy texture with an expressive coffee finish.",
    },
  },
  {
    id: "butterscotch-sea-salt",
    name: "Butterscotch Sea Salt",
    category: "signature",
    price: "Rp 24.000",
    image: "images/menu-butterscotch.jpg",
    theme: "coffee",
    notes: { id: "Sweet Savory • Sea Salt Cream", en: "Sweet Savory • Sea Salt Cream" },
    desc: {
      id: "Perpaduan aroma butterscotch hangat, espresso aromatik, dan lapisan cream sea salt yang gurih menyegarkan.",
      en: "Aromatic espresso harmonized with golden butterscotch notes and topped with a delicate savory sea salt cream.",
    },
  },
  {
    id: "pure-matcha-latte",
    name: "Classic Matcha Latte",
    category: "matcha",
    price: "Rp 23.000",
    badge: { id: "Matcha Series", en: "Matcha Series" },
    image: "images/menu-matcha-classic.jpg",
    theme: "matcha",
    notes: { id: "Umami • Smooth Milk • Earthy", en: "Umami • Smooth Milk • Earthy" },
    desc: {
      id: "Matcha pilihan yang di-whisk lembut bersama susu segar—menghasilkan rasa umami autentik tanpa rasa pahit berlebih.",
      en: "Hand-whisked vibrant green tea layered over chilled fresh milk—naturally umami, silky, and refreshingly clean.",
    },
  },
  {
    id: "strawberry-matcha",
    name: "Strawberry Matcha",
    category: "matcha",
    price: "Rp 25.000",
    badge: { id: "Favorit", en: "Crowd Favorite" },
    image: "images/menu-matcha-strawberry.jpg",
    theme: "matcha",
    notes: { id: "Fruity Berry • Creamy Matcha", en: "Fruity Berry • Creamy Matcha" },
    desc: {
      id: "Tiga lapisan visual memikat: compote stroberi segar, susu creamy, dan shot matcha pekat di atasnya.",
      en: "Three vibrant layers of bright strawberry compote, velvety milk, and rich whisked matcha poured on top.",
    },
  },
  {
    id: "berry-taro-matcha",
    name: "Blueberry / Taro Matcha",
    category: "matcha",
    price: "Rp 25.000",
    badge: { id: "Series Baru", en: "New Series" },
    image: "images/menu-matcha-blueberry.jpg",
    theme: "matcha",
    notes: { id: "Sweet Floral • Vibrant Layer", en: "Sweet Floral • Vibrant Layer" },
    desc: {
      id: "Varian spesial dari Matcha Series Sanna dengan sentuhan manis lembut berry ungu yang segar diminum siang hari.",
      en: "A playful highlight from Sanna’s Matcha Series combining lush purple berry sweetness with earthy matcha.",
    },
  },
  {
    id: "manual-brew",
    name: "Manual Brew V60 / Japanese",
    category: "manual",
    price: "Rp 22.000",
    image: "images/menu-manual-brew.jpg",
    theme: "brew",
    notes: { id: "Single Origin • Clean Finish", en: "Single Origin • Clean Finish" },
    desc: {
      id: "Seduhan manual menggunakan biji kopi single-origin kurasi barista—tersedia panas maupun Japanese Iced yang cerah.",
      en: "Precision hand-poured single-origin beans curated by our baristas—available hot or bright Japanese Iced.",
    },
  },
  {
    id: "choco-velvet",
    name: "Sanna Signature Chocolate",
    category: "manual",
    price: "Rp 22.000",
    image: "images/menu-chocolate.jpg",
    theme: "coffee",
    notes: { id: "Rich Cocoa • Silky • Comforting", en: "Rich Cocoa • Silky • Comforting" },
    desc: {
      id: "Minuman cokelat pekat bertekstur lembut, pilihan non-kopi terbaik untuk menemani obrolan malam.",
      en: "Deep, indulgent dark cocoa blended smoothly with chilled milk—our top non-coffee pick for late-night talks.",
    },
  },
  {
    id: "biscoff-bomb",
    name: "Biscoff Bomb & Pastry",
    category: "food",
    price: "Rp 22.000",
    badge: { id: "Wajib Coba", en: "Must Try" },
    image: "images/menu-biscoff-bomb.jpg",
    theme: "pastry",
    notes: { id: "Warm Pastry • Lotus Spread", en: "Warm Pastry • Lotus Spread" },
    desc: {
      id: "Kudapan manis viral favorit pengunjung Sanna dengan isian krim lembut dan balutan selai Biscoff karamel.",
      en: "Our guest-favorite sweet treat filled with light cream and coated in rich caramelized Biscoff spread.",
    },
  },
  {
    id: "burnt-cheesecake",
    name: "Basque Burnt Cheesecake",
    category: "food",
    price: "Rp 26.000",
    image: "images/menu-cheesecake.jpg",
    theme: "pastry",
    notes: { id: "Creamy Center • Caramelized Top", en: "Creamy Center • Caramelized Top" },
    desc: {
      id: "Cheesecake lembut lumer di mulut dengan permukaan panggang keemasan—pasangan sempurna untuk secangkir kopi.",
      en: "Velvety melt-in-your-mouth cheesecake with a delicately caramelized crust—the ultimate coffee companion.",
    },
  },
  {
    id: "butter-croissant",
    name: "French Butter Croissant",
    category: "food",
    price: "Rp 20.000",
    image: "images/menu-croissant.jpg",
    theme: "pastry",
    notes: { id: "Flaky • Buttery • Freshly Warmed", en: "Flaky • Buttery • Freshly Warmed" },
    desc: {
      id: "Croissant berlapis renyah dengan aroma mentega harum, selalu disajikan hangat untuk sarapan pagi atau WFC.",
      en: "Crisp, golden flaky layers with fragrant butter aroma, served warm for morning coffee or afternoon breaks.",
    },
  },
  {
    id: "nasi-goreng-sanna",
    name: "Nasi Goreng Sanna",
    category: "food",
    price: "Rp 25.000",
    image: "images/menu-nasi-goreng.jpg",
    theme: "biscoff",
    notes: { id: "Savory • Comfort Food • Porsi Pas", en: "Savory • Comfort Food • Hearty" },
    desc: {
      id: "Hidangan berat andalan saat lapar melanda di jam kerja maupun nongkrong malam—gurih, hangat, dan mengenyangkan.",
      en: "Our comforting signature fried rice for lunch breaks or midnight cravings—savory, fragrant, and satisfying.",
    },
  },
];

/* ================= DATA WEDDING PACKAGE ================= */
const WEDDING_PRESETS = [
  { id: "intimate", name: { id: "Intimate", en: "Intimate" }, tag: { id: "Lamaran / Akad", en: "Intimate" }, cups: 100 },
  { id: "celebration", name: { id: "Celebration", en: "Celebration" }, tag: { id: "Paling Diminati", en: "Most Popular" }, cups: 200 },
  { id: "grand", name: { id: "Grand Wedding", en: "Grand Wedding" }, tag: { id: "Resepsi Besar", en: "Grand Event" }, cups: 350 },
];

const WEDDING_DRINKS = [
  { id: "kopsu", name: "Kopi Susu Sanna" },
  { id: "lions-tamer", name: "Lion's Tamer Signature" },
  { id: "americano", name: "Iced Americano" },
  { id: "matcha-latte", name: "Matcha Latte" },
  { id: "strawberry-matcha", name: "Strawberry Matcha" },
  { id: "choco", name: "Signature Chocolate" },
  { id: "lychee", name: "Lychee Refresher" },
];

const WEDDING_ADDONS = [
  {
    id: "custom-sleeve",
    label: { id: "Custom Sticker Cup Nama Pengantin", en: "Custom Couple Name Cup Stickers" },
    priceFlat: 250000,
  },
  {
    id: "pastry-corner",
    label: { id: "Mini Croissant & Biscoff Corner (50 pcs)", en: "Mini Croissant & Biscoff Corner (50 pcs)" },
    priceFlat: 650000,
  },
  {
    id: "extra-hour",
    label: { id: "Tambahan Durasi Bar (+2 Jam)", en: "Extended Bar Service (+2 Hours)" },
    priceFlat: 350000,
  },
];

const WEDDING_INCLUDES = [
  {
    id: "Booth Portable Eksklusif biru-putih khas Sanna Coffee",
    en: "Signature Sanna Coffee blue-and-white portable bar booth",
  },
  {
    id: "2–3 Barista Profesional berseragam rapi melayani tamu langsung",
    en: "2–3 uniformed professional baristas serving guests live",
  },
  {
    id: "Dispenser & peralatan seduh lengkap — minuman selalu dingin & segar",
    en: "Complete brewing & chilling setup — fresh cold drinks all event long",
  },
  {
    id: "Cup berlogo Sanna, sedotan, es batu higienis, & standing menu board",
    en: "Branded Sanna cups, straws, hygienic ice & tabletop menu signage",
  },
  {
    id: "Gratis transportasi & instalasi untuk wilayah Purbalingga",
    en: "Complimentary delivery & setup across Purbalingga area",
  },
];

/* ================= DATA KOMUNITAS ================= */
let COMMUNITY_EVENTS = [
  {
    id: "sanna-run",
    series: "VOL. 01",
    title: "SANNA RUN: Pengen Lari",
    category: { id: "Komunitas Lari 5K", en: "5K Running Community" },
    metric: "5K Fun Run",
    htm: "Open Community",
    image: "images/community-sanna-run.jpg",
    theme: "run",
    desc: {
      id: "Lari santai bareng 5 kilometer menyusuri sudut kota Purbalingga di pagi hari, lanjut ngopi dingin, stretching, dan kenalan dengan teman baru di Sanna Coffee.",
      en: "An energetic 5K community fun run weaving through Purbalingga’s morning streets, finishing with iced coffee, good music, and new friendships at Sanna.",
    },
    highlights: [
      { id: "Pace santai & ramah pemula", en: "Beginner-friendly social pace" },
      { id: "Refreshment & kopi dingin di garis finish", en: "Iced coffee & refreshments at finish line" },
      { id: "Dokumentasi foto komunitas", en: "Community photo documentation" },
    ],
  },
  {
    id: "sanna-ride",
    series: "VOL. 01",
    title: "SANNA RIDE",
    category: { id: "Komunitas Gowes Pagi", en: "Morning Cycling Club" },
    metric: "City Ride",
    htm: "HTM 25K",
    image: "images/community-sanna-ride.jpg",
    theme: "ride",
    desc: {
      id: "Kolaborasi gowes bareng pecinta sepeda Purbalingga—rute seru, vibes positif, lengkap dengan refreshment kopi Sanna dan obrolan hangat di halaman outlet.",
      en: "Collaborative morning cycling rides across Purbalingga—scenic routes, great energy, inclusive for all bikes, capped off with cold brews at Sanna.",
    },
    highlights: [
      { id: "Terbuka untuk semua jenis sepeda", en: "Open to road, gravel, folding & MTB bikes" },
      { id: "Termasuk signature drink Sanna", en: "Includes a refreshing Sanna signature drink" },
      { id: "Kolaborasi komunitas lokal Purbalingga", en: "In collaboration with local Purbalingga clubs" },
    ],
  },
];

/* ================= DATA 2 CABANG ================= */
let OUTLETS = [
  {
    id: "pbg",
    code: "PBG",
    name: { id: "Sanna Coffee Purbalingga Kota", en: "Sanna Coffee Purbalingga City" },
    shortName: { id: "Purbalingga (PBG)", en: "Purbalingga (PBG)" },
    tagline: { id: "Flagship Outlet • Pusat Nongkrong & WFC", en: "Flagship Outlet • WFC & Hangout Hub" },
    address: "Jl. Letkol Isdiman No. 82, Bancar, Purbalingga, Jawa Tengah",
    landmark: { id: "Depan Kantor Inspektorat Kabupaten Purbalingga", en: "Across from Purbalingga Inspectorate Office" },
    hours: "08.00 – 00.00 WIB",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Sanna+Coffee+Jl+Letkol+Isdiman+No+82+Purbalingga",
    embedQuery: "Jl.+Letkol+Isdiman+No.+82,+Bancar,+Purbalingga,+Jawa+Tengah",
    image: "images/outlet-pbg.jpg",
    facilities: [
      { id: "Indoor AC Minimalis", en: "Minimalist AC Indoor" },
      { id: "Halaman Outdoor Nyaman", en: "Cozy Outdoor Courtyard" },
      { id: "Wi-Fi Cepat & Colokan WFC", en: "Fast Wi-Fi & WFC Outlets" },
      { id: "Mirror Selfie Corner", en: "Iconic Mirror Corner" },
      { id: "Parkir Motor & Mobil", en: "Car & Bike Parking" },
      { id: "Mushola", en: "Prayer Room" },
    ],
  },
  {
    id: "bbs",
    code: "BBS",
    name: { id: "Sanna Coffee Bobotsari", en: "Sanna Coffee Bobotsari" },
    shortName: { id: "Bobotsari (BBS)", en: "Bobotsari (BBS)" },
    tagline: { id: "Cabang Utara • Hangat, Dekat, & Nyaman", en: "North Branch • Warm, Accessible & Cozy" },
    // Ganti dengan nama jalan lengkap cabang Bobotsari jika sudah dikonfirmasi
    address: "Kawasan Bobotsari, Kec. Bobotsari, Purbalingga, Jawa Tengah",
    landmark: { id: "Akses strategis pusat keramaian Bobotsari", en: "Conveniently situated near central Bobotsari" },
    hours: "08.00 – 00.00 WIB",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Sanna+Coffee+Bobotsari+Purbalingga",
    embedQuery: "Sanna+Coffee+Bobotsari+Purbalingga",
    image: "images/outlet-bbs.jpg",
    facilities: [
      { id: "Indoor AC Nyaman", en: "Air-Conditioned Indoor" },
      { id: "Area Nongkrong Outdoor", en: "Open-Air Hangout Area" },
      { id: "Wi-Fi & Area Kerja", en: "Wi-Fi & Study Tables" },
      { id: "Signature Menu Lengkap", en: "Full Signature Menu" },
      { id: "Parkir Mudah", en: "Easy Parking" },
    ],
  },
];

/* ================= DATA INSTAGRAM PREVIEW ================= */
const IG_TILES = [
  { src: "images/ig-1.jpg", label: "Lion's Tamer", sub: "Signature Drop", theme: "biscoff" },
  { src: "images/ig-2.jpg", label: "Sanna Ride Vol. 1", sub: "Community Ride", theme: "ride" },
  { src: "images/ig-3.jpg", label: "Wedding Package", sub: "Hari Bahagia", theme: "wedding" },
  { src: "images/ig-4.jpg", label: "Matcha Series", sub: "Fresh Whisked", theme: "matcha" },
  { src: "images/ig-5.jpg", label: "Sanna Run 5K", sub: "Pengen Lari", theme: "run" },
  { src: "images/ig-6.jpg", label: "Sanna Counter", sub: "PBG & Bobotsari", theme: "space" },
];

const MARQUEE_ITEMS = [
  "SANNA COFFEE PURBALINGGA",
  "LION'S TAMER SIGNATURE",
  "MATCHA SERIES",
  "SANNA WEDDING PACKAGE",
  "SANNA RUN 5K",
  "SANNA RIDE",
  "PURBALINGGA & BOBOTSARI",
  "BUKA 08.00 – 00.00 WIB",
];

/* ================= APP STATE ================= */
const state = {
  lang: loadSavedLang(),
  activeMenuCategory: "all",
  activeOutletId: "pbg",
  wedding: {
    customerName: "",
    customerPhone: "",
    cups: 200,
    drinks: ["kopsu", "lions-tamer", "matcha-latte"],
    addons: ["custom-sleeve"],
    date: "",
    venue: "",
  },
};

function loadSavedLang() {
  try {
    const saved = localStorage.getItem("sanna-lang");
    if (saved === "id" || saved === "en") return saved;
  } catch {
    // Ignore storage errors on restricted file:// environments
  }
  return "id";
}

function t(obj) {
  return obj[state.lang] || obj.id;
}

function formatRupiah(amount) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);
}

function buildWaUrl(phone, text) {
  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
}

/* ================= SMART IMAGE FALLBACK ENGINE ================= */
const THEME_ICONS = {
  hero: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M17 8h1a4 4 0 1 1 0 8h-1M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V8ZM6 2v3M10 2v3M14 2v3"/></svg>`,
  coffee: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M17 8h1a4 4 0 1 1 0 8h-1M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V8ZM6 2v3M10 2v3M14 2v3"/></svg>`,
  biscoff: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3c.5 3.5-3 5-3 9a5 5 0 0 0 10 0c0-3-2-5.5-3.5-7-.5 2-2 3-3.5 2 1-1.5 1-3 0-4Z"/></svg>`,
  matcha: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>`,
  pastry: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4.6 13.11 5.79 9.89a3 3 0 0 1 4.21-1.6l3.9 1.9a3 3 0 0 1 1.6 4.21l-1.19 3.22a3 3 0 0 1-4.21 1.6l-3.9-1.9a3 3 0 0 1-1.6-4.21Z"/><path d="M9.5 6.5 11 4a3 3 0 0 1 5.2 1.2l1.2 3.3"/></svg>`,
  brew: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 4h14l-4 7v7a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2v-7L5 4Z"/></svg>`,
  wedding: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 21s-7-4.5-9.5-9A5.5 5.5 0 0 1 12 6.5 5.5 5.5 0 0 1 21.5 12C19 16.5 12 21 12 21Z"/></svg>`,
  run: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="15" cy="4" r="2"/><path d="m10 17 2-5 3 2 2 5M7 11l3-3 4 1 3-2M6 20l4-3"/></svg>`,
  ride: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="5.5" cy="17.5" r="3.5"/><circle cx="18.5" cy="17.5" r="3.5"/><path d="M15 6a1 1 0 1 0 0-2 1 1 0 0 0 0 2Zm-3 11.5V14l-3-3 4-3 2 3h2"/></svg>`,
  space: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="m12 3 1.9 5.8H20l-4.9 3.6 1.9 5.8-5-3.6-5 3.6 1.9-5.8L4 8.8h6.1L12 3Z"/></svg>`,
  outlet: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0Z"/><circle cx="12" cy="10" r="3"/></svg>`,
};

function syncLoadedSmartImages(root = document) {
  root.querySelectorAll(".smart-media img").forEach((img) => {
    if (img.complete) {
      if (img.naturalWidth > 0) {
        img.classList.add("is-loaded");
        if (img.parentElement) img.parentElement.classList.add("has-photo");
      } else {
        img.remove();
      }
    }
  });
}

function createSmartMediaHTML({ src, alt, theme = "coffee", label = "", sub = "", eager = false }) {
  const isDark = ["hero", "wedding", "run", "ride"].includes(theme);
  const iconSvg = THEME_ICONS[theme] || THEME_ICONS.coffee;
  return `
    <div class="smart-media theme-${theme} ${isDark ? "is-dark" : ""}" data-hydrated="1">
      <div class="smart-media-fallback">
        <div class="smart-media-arch"></div>
        <div class="smart-media-icon">${iconSvg}</div>
        ${label ? `<p class="smart-media-label">${label}</p>` : ""}
        ${sub ? `<p class="smart-media-sub">${sub}</p>` : ""}
        <span class="smart-media-stamp">sanna coffee</span>
      </div>
      <img
        src="${src}"
        alt="${alt}"
        ${eager ? 'decoding="async"' : 'loading="lazy" decoding="async"'}
        onload="this.classList.add('is-loaded'); this.parentElement.classList.add('has-photo')"
        onerror="this.remove()"
      />
    </div>
  `;
}

function hydrateStaticSmartMedia() {
  document.querySelectorAll(".smart-media[data-src]:not([data-hydrated])").forEach((el) => {
    const src = el.getAttribute("data-src") || "";
    const alt = el.getAttribute("data-alt") || "Sanna Coffee";
    const theme = el.getAttribute("data-theme") || "coffee";
    const label = el.getAttribute("data-label") || "";
    const sub = el.getAttribute("data-sub") || "";
    const isDark = ["hero", "wedding", "run", "ride"].includes(theme);
    const iconSvg = THEME_ICONS[theme] || THEME_ICONS.coffee;

    if (isDark) el.classList.add("is-dark");
    el.setAttribute("data-hydrated", "1");
    el.innerHTML = `
      <div class="smart-media-fallback">
        <div class="smart-media-arch"></div>
        <div class="smart-media-icon">${iconSvg}</div>
        ${label ? `<p class="smart-media-label">${label}</p>` : ""}
        ${sub ? `<p class="smart-media-sub">${sub}</p>` : ""}
        <span class="smart-media-stamp">sanna coffee</span>
      </div>
      <img
        src="${src}"
        alt="${alt}"
        decoding="async"
        onload="this.classList.add('is-loaded'); this.parentElement.classList.add('has-photo')"
        onerror="this.remove()"
      />
    `;
  });
  syncLoadedSmartImages();
}

/* ================= LIVE WIB OPEN STATUS ================= */
function updateOpenStatus() {
  let isOpen = true;
  try {
    const formatter = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Jakarta",
      hour: "2-digit",
      hour12: false,
    });
    const hour = Number(formatter.format(new Date()));
    isOpen = hour >= CONFIG.openHourWib && hour < CONFIG.closeHourWib;
  } catch {
    isOpen = true;
  }

  const labelText = isOpen
    ? state.lang === "id"
      ? "Buka • s/d 00.00 WIB"
      : "Open • until 12 AM"
    : state.lang === "id"
      ? "Buka Pukul 08.00 WIB"
      : "Opens at 8:00 AM";

  document.querySelectorAll("[data-status-badge]").forEach((badge) => {
    badge.classList.toggle("is-closed", !isOpen);
    const labelEl = badge.querySelector(".status-label");
    if (labelEl) labelEl.textContent = labelText;
  });
}

/* ================= MARQUEE ================= */
function renderMarquee() {
  const track = document.getElementById("marqueeTrack");
  if (!track) return;
  const doubled = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];
  track.innerHTML = doubled
    .map(
      (item) => `
      <span class="marquee-item">
        <span>${item}</span>
        <span class="marquee-dot"></span>
      </span>
    `
    )
    .join("");
}

/* ================= MENU SECTION ================= */
function renderMenuTabs() {
  const tabsEl = document.getElementById("menuTabs");
  if (!tabsEl) return;
  tabsEl.innerHTML = MENU_CATEGORIES.map(
    (cat) => `
      <button
        type="button"
        role="tab"
        aria-selected="${state.activeMenuCategory === cat.id}"
        class="tab-btn ${state.activeMenuCategory === cat.id ? "is-active" : ""}"
        data-menu-cat="${cat.id}"
      >
        ${t(cat.label)}
      </button>
    `
  ).join("");

  tabsEl.querySelectorAll("[data-menu-cat]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.activeMenuCategory = btn.getAttribute("data-menu-cat");
      renderMenuTabs();
      renderMenuGrid();
    });
  });
}

function renderMenuGrid() {
  const gridEl = document.getElementById("menuGrid");
  if (!gridEl) return;
  const filtered =
    state.activeMenuCategory === "all"
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === state.activeMenuCategory);

  gridEl.innerHTML = filtered
    .map((item) => {
      const isSoldOut = item.available === false;
      const badgeClass = isSoldOut
        ? "badge-soldout"
        : item.featured
          ? "badge-featured"
          : item.category === "matcha"
            ? "badge-matcha"
            : "";
      const badgeText = isSoldOut
        ? state.lang === "id"
          ? "Stok Habis"
          : "Sold Out"
        : item.badge && (item.badge.id || item.badge.en)
          ? t(item.badge)
          : "";
      return `
        <article class="menu-card ${item.featured ? "is-featured" : ""} ${isSoldOut ? "is-sold-out" : ""}">
          <div class="menu-card-media">
            ${createSmartMediaHTML({
              src: item.image,
              alt: item.name,
              theme: item.theme,
              label: item.name,
              sub: item.price,
              eager: true,
            })}
            ${badgeText ? `<span class="menu-badge ${badgeClass}">${badgeText}</span>` : ""}
          </div>
          <div class="menu-card-body">
            <div class="menu-card-top">
              <h3 class="menu-name">${item.name}</h3>
              <span class="menu-price">${item.price}</span>
            </div>
            <p class="menu-notes">${t(item.notes)}</p>
            <p class="menu-desc">${t(item.desc)}</p>
          </div>
        </article>
      `;
    })
    .join("");

  syncLoadedSmartImages(gridEl);

  const orderBtn = document.getElementById("menuOrderBtn");
  if (orderBtn) {
    const msg =
      state.lang === "id"
        ? "Halo Sanna Coffee Purbalingga! Saya mau tanya daftar menu terbaru & pemesanan."
        : "Hi Sanna Coffee Purbalingga! I would like to ask about your latest menu and orders.";
    orderBtn.href = buildWaUrl(CONFIG.whatsappNumber, msg);
  }
}

/* ================= WEDDING ESTIMATOR ================= */
function computeWeddingTotal() {
  const { cups, addons } = state.wedding;
  const unitPrice = cups >= 350 ? 15500 : cups >= 200 ? 16500 : 17500;
  const addonTotal = addons.reduce((sum, id) => {
    const found = WEDDING_ADDONS.find((a) => a.id === id);
    return sum + (found ? found.priceFlat : 0);
  }, 0);
  return cups * unitPrice + addonTotal;
}

function updateWeddingEstimateAndLink() {
  const total = computeWeddingTotal();
  const cupsDisplay = document.getElementById("cupsDisplay");
  const totalEl = document.getElementById("weddingEstimateTotal");
  const waBtn = document.getElementById("weddingWhatsappBtn");

  if (cupsDisplay) cupsDisplay.textContent = `${state.wedding.cups} Cups`;
  if (totalEl) totalEl.textContent = formatRupiah(total);

  const selectedDrinkNames = state.wedding.drinks
    .map((id) => WEDDING_DRINKS.find((d) => d.id === id)?.name)
    .filter(Boolean)
    .join(", ");

  const selectedAddonNames = state.wedding.addons
    .map((id) => {
      const a = WEDDING_ADDONS.find((item) => item.id === id);
      return a ? t(a.label) : null;
    })
    .filter(Boolean)
    .join(", ");

  const dateText = state.wedding.date || (state.lang === "id" ? "Belum ditentukan" : "TBD");
  const venueText = state.wedding.venue.trim() || (state.lang === "id" ? "Area Purbalingga" : "Purbalingga Area");
  const nameText = state.wedding.customerName.trim();
  const phoneText = state.wedding.customerPhone.trim();

  const message =
    state.lang === "id"
      ? [
          "Halo tim Sanna Wedding Package! ☕💍",
          "Saya tertarik memesan Sanna Coffee Bar untuk acara kami:",
          "",
          ...(nameText ? [`• Nama: ${nameText}`] : []),
          ...(phoneText ? [`• WhatsApp: ${phoneText}`] : []),
          `• Estimasi Jumlah: ${state.wedding.cups} Cups`,
          `• Pilihan Menu: ${selectedDrinkNames}`,
          `• Tambahan: ${selectedAddonNames || "Tidak ada"}`,
          `• Tanggal Acara: ${dateText}`,
          `• Lokasi / Area: ${venueText}`,
          `• Estimasi Awal Website: ${formatRupiah(total)}`,
          "",
          "Mohon info ketersediaan tanggal & pricelist resminya ya. Terima kasih!",
        ].join("\n")
      : [
          "Hi Sanna Wedding Package team! ☕💍",
          "We are interested in booking Sanna Coffee Bar for our upcoming event:",
          "",
          ...(nameText ? [`• Name: ${nameText}`] : []),
          ...(phoneText ? [`• WhatsApp: ${phoneText}`] : []),
          `• Estimated Quantity: ${state.wedding.cups} Cups`,
          `• Drink Selection: ${selectedDrinkNames}`,
          `• Optional Add-Ons: ${selectedAddonNames || "None"}`,
          `• Event Date: ${dateText}`,
          `• Venue / Area: ${venueText}`,
          `• Initial Estimate: ${formatRupiah(total)}`,
          "",
          "Could you please share date availability and official package details? Thank you!",
        ].join("\n");

  if (waBtn) {
    waBtn.href = buildWaUrl(CONFIG.weddingWhatsappNumber, message);
  }
}

function renderWeddingSection() {
  // 1. Inclusions
  const incList = document.getElementById("weddingIncludesList");
  if (incList) {
    incList.innerHTML = WEDDING_INCLUDES.map(
      (item) => `<li><span class="check-dot">✓</span><span>${t(item)}</span></li>`
    ).join("");
  }

  // 2. Presets
  const presetsEl = document.getElementById("weddingPresets");
  if (presetsEl) {
    presetsEl.innerHTML = WEDDING_PRESETS.map(
      (preset) => `
        <button
          type="button"
          class="preset-btn ${state.wedding.cups === preset.cups ? "is-active" : ""}"
          data-preset-cups="${preset.cups}"
        >
          <span class="preset-tag">${t(preset.tag)}</span>
          <span class="preset-name">${t(preset.name)}</span>
          <span class="preset-cups">${preset.cups} Cups</span>
        </button>
      `
    ).join("");

    presetsEl.querySelectorAll("[data-preset-cups]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const cups = Number(btn.getAttribute("data-preset-cups"));
        state.wedding.cups = cups;
        const slider = document.getElementById("cupsSlider");
        if (slider) slider.value = String(cups);
        renderWeddingSection();
      });
    });
  }

  // 3. Drink multi-select pills
  const drinksEl = document.getElementById("weddingDrinkPills");
  if (drinksEl) {
    drinksEl.innerHTML = WEDDING_DRINKS.map((drink) => {
      const selected = state.wedding.drinks.includes(drink.id);
      return `
        <button
          type="button"
          class="drink-pill ${selected ? "is-selected" : ""}"
          data-drink-id="${drink.id}"
        >
          ${selected ? "✓ " : ""}${drink.name}
        </button>
      `;
    }).join("");

    drinksEl.querySelectorAll("[data-drink-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-drink-id");
        const exists = state.wedding.drinks.includes(id);
        if (exists) {
          if (state.wedding.drinks.length <= 2) return; // Min 2 drinks
          state.wedding.drinks = state.wedding.drinks.filter((d) => d !== id);
        } else {
          state.wedding.drinks.push(id);
        }
        renderWeddingSection();
      });
    });
  }

  // 4. Add-ons
  const addonsEl = document.getElementById("weddingAddonsList");
  if (addonsEl) {
    addonsEl.innerHTML = WEDDING_ADDONS.map((addon) => {
      const checked = state.wedding.addons.includes(addon.id);
      return `
        <label class="addon-row ${checked ? "is-checked" : ""}">
          <span class="addon-left">
            <input type="checkbox" data-addon-id="${addon.id}" ${checked ? "checked" : ""} />
            <span>${t(addon.label)}</span>
          </span>
          <span class="addon-price">+${formatRupiah(addon.priceFlat)}</span>
        </label>
      `;
    }).join("");

    addonsEl.querySelectorAll("[data-addon-id]").forEach((input) => {
      input.addEventListener("change", () => {
        const id = input.getAttribute("data-addon-id");
        if (input.checked) {
          if (!state.wedding.addons.includes(id)) state.wedding.addons.push(id);
        } else {
          state.wedding.addons = state.wedding.addons.filter((a) => a !== id);
        }
        renderWeddingSection();
      });
    });
  }

  // Venue placeholder localization
  const venueInput = document.getElementById("weddingVenue");
  if (venueInput) {
    venueInput.placeholder =
      state.lang === "id"
        ? "Contoh: Gedung Purbalingga / Purwokerto"
        : "e.g., Purbalingga Hall / Purwokerto";
  }

  updateWeddingEstimateAndLink();
}

function bindWeddingInputsOnce() {
  const slider = document.getElementById("cupsSlider");
  const nameInput = document.getElementById("weddingCustomerName");
  const phoneInput = document.getElementById("weddingCustomerPhone");
  const dateInput = document.getElementById("weddingDate");
  const venueInput = document.getElementById("weddingVenue");
  const waBtn = document.getElementById("weddingWhatsappBtn");

  if (slider) {
    slider.addEventListener("input", (e) => {
      state.wedding.cups = Number(e.target.value);
      document.querySelectorAll("[data-preset-cups]").forEach((btn) => {
        btn.classList.toggle("is-active", Number(btn.getAttribute("data-preset-cups")) === state.wedding.cups);
      });
      updateWeddingEstimateAndLink();
    });
  }

  if (nameInput) {
    nameInput.addEventListener("input", (e) => {
      state.wedding.customerName = e.target.value;
      updateWeddingEstimateAndLink();
    });
  }

  if (phoneInput) {
    phoneInput.addEventListener("input", (e) => {
      state.wedding.customerPhone = e.target.value;
      updateWeddingEstimateAndLink();
    });
  }

  if (dateInput) {
    dateInput.addEventListener("input", (e) => {
      state.wedding.date = e.target.value;
      updateWeddingEstimateAndLink();
    });
  }

  if (venueInput) {
    venueInput.addEventListener("input", (e) => {
      state.wedding.venue = e.target.value;
      updateWeddingEstimateAndLink();
    });
  }

  if (waBtn) {
    waBtn.addEventListener("click", () => {
      saveWeddingInquiryToDb();
    });
  }
}

async function saveWeddingInquiryToDb() {
  const sb = typeof window.getSannaSupabase === "function" ? window.getSannaSupabase() : null;
  if (!sb) return;

  const selectedDrinkNames = state.wedding.drinks
    .map((id) => WEDDING_DRINKS.find((d) => d.id === id)?.name)
    .filter(Boolean);

  const selectedAddonNames = state.wedding.addons
    .map((id) => {
      const a = WEDDING_ADDONS.find((item) => item.id === id);
      return a ? a.label.id : null;
    })
    .filter(Boolean);

  try {
    await sb.from("wedding_inquiries").insert([
      {
        customer_name: state.wedding.customerName.trim() || "Tamu Website",
        customer_phone: state.wedding.customerPhone.trim(),
        cups: state.wedding.cups,
        drinks: selectedDrinkNames,
        addons: selectedAddonNames,
        event_date: state.wedding.date || "",
        venue: state.wedding.venue.trim() || "Area Purbalingga",
        estimated_total: computeWeddingTotal(),
        status: "new",
      },
    ]);
  } catch (err) {
    console.warn("Gagal menyimpan inquiry wedding ke Supabase:", err);
  }
}

/* ================= COMMUNITY SECTION ================= */
function renderCommunity() {
  const grid = document.getElementById("communityGrid");
  if (!grid) return;

  const ctaLabel = state.lang === "id" ? "Gabung Info Event Berikutnya" : "Join Next Event Updates";

  grid.innerHTML = COMMUNITY_EVENTS.map((ev) => {
    const waText =
      state.lang === "id"
        ? `Halo Sanna Coffee! Saya tertarik ikut event komunitas ${ev.title} berikutnya. Mohon infonya ya!`
        : `Hi Sanna Coffee! I would love to join the next ${ev.title} community event. Please share the updates!`;

    return `
      <article class="community-card">
        <div class="community-media">
          ${createSmartMediaHTML({
            src: ev.image,
            alt: ev.title,
            theme: ev.theme,
            label: ev.title,
            sub: `${ev.series} • ${ev.metric}`,
            eager: true,
          })}
          <div class="community-badges">
            <span class="badge-series">${ev.series}</span>
            <span class="badge-htm">${ev.htm}</span>
          </div>
        </div>
        <div class="community-body">
          <div class="community-meta">
            <span class="community-cat">${t(ev.category)}</span>
            <span class="community-metric">${ev.metric}</span>
          </div>
          <h3 class="community-title">${ev.title}</h3>
          <p class="community-desc">${t(ev.desc)}</p>
          <ul class="community-list">
            ${ev.highlights.map((h) => `<li>${t(h)}</li>`).join("")}
          </ul>
          <div class="community-cta">
            <a
              href="${buildWaUrl(CONFIG.whatsappNumber, waText)}"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-outline btn-block"
            >
              <span>${ctaLabel}</span>
              <span>↗</span>
            </a>
          </div>
        </div>
      </article>
    `;
  }).join("");

  syncLoadedSmartImages(grid);
}

/* ================= OUTLETS SECTION ================= */
function renderOutlets() {
  const switcher = document.getElementById("outletSwitcher");
  const detail = document.getElementById("outletDetailCard");
  if (!switcher || !detail) return;

  switcher.innerHTML = OUTLETS.map(
    (outlet) => `
      <button
        type="button"
        role="tab"
        aria-selected="${state.activeOutletId === outlet.id}"
        class="outlet-tab ${state.activeOutletId === outlet.id ? "is-active" : ""}"
        data-outlet-id="${outlet.id}"
      >
        <span class="outlet-code">${outlet.code}</span>
        <span>${t(outlet.shortName)}</span>
      </button>
    `
  ).join("");

  switcher.querySelectorAll("[data-outlet-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.activeOutletId = btn.getAttribute("data-outlet-id");
      renderOutlets();
      updateOpenStatus();
    });
  });

  const active = OUTLETS.find((o) => o.id === state.activeOutletId) || OUTLETS[0];
  const waMsg =
    state.lang === "id"
      ? `Halo Sanna Coffee ${t(active.shortName)}! Saya ingin tanya ketersediaan meja atau reservasi.`
      : `Hi Sanna Coffee ${t(active.shortName)}! I would like to ask about table availability or reservations.`;

  const facilitiesHeading = state.lang === "id" ? "Fasilitas Outlet" : "Outlet Facilities";
  const directionsLabel =
    state.lang === "id" ? "Petunjuk Arah di Google Maps" : "Get Directions on Google Maps";
  const waLabel =
    state.lang === "id" ? "Reservasi Meja / Tanya Barista" : "Reserve a Table / Ask Barista";
  const dailyLabel = state.lang === "id" ? "Buka Setiap Hari" : "Open Daily";

  detail.innerHTML = `
    <div class="outlet-info">
      <div>
        <div class="outlet-top-row">
          <span class="eyebrow">${t(active.tagline)}</span>
          <div class="status-badge" data-status-badge>
            <span class="status-dot"><span></span></span>
            <span class="status-label">Buka • s/d 00.00 WIB</span>
          </div>
        </div>

        <h3 class="outlet-name">${t(active.name)}</h3>

        <div class="outlet-details">
          <div class="outlet-detail-row">
            <div class="detail-icon">📍</div>
            <div>
              <p class="detail-main">${active.address}</p>
              <p class="detail-sub">${t(active.landmark)}</p>
            </div>
          </div>
          <div class="outlet-detail-row">
            <div class="detail-icon">🕒</div>
            <div>
              <p class="detail-main">${dailyLabel}</p>
              <p class="detail-sub">${active.hours}</p>
            </div>
          </div>
        </div>

        <div class="facilities-wrap">
          <span class="field-label">${facilitiesHeading}</span>
          <div class="facilities-list">
            ${active.facilities.map((f) => `<span class="facility-pill">${t(f)}</span>`).join("")}
          </div>
        </div>
      </div>

      <div class="outlet-actions">
        <a
          href="${active.mapsUrl}"
          target="_blank"
          rel="noopener noreferrer"
          class="btn btn-primary"
        >
          <span>${directionsLabel}</span>
          <span>↗</span>
        </a>
        <a
          href="${buildWaUrl(CONFIG.whatsappNumber, waMsg)}"
          target="_blank"
          rel="noopener noreferrer"
          class="btn btn-outline"
        >
          <span>${waLabel}</span>
        </a>
      </div>
    </div>

    <div class="outlet-media-col">
      ${createSmartMediaHTML({
        src: active.image,
        alt: t(active.name),
        theme: "outlet",
        label: t(active.name),
        sub: `${active.code} • ${active.hours}`,
        eager: true,
      })}
      <iframe
        title="Peta ${t(active.name)}"
        src="https://maps.google.com/maps?q=${active.embedQuery}&t=&z=15&ie=UTF8&iwloc=&output=embed"
        class="outlet-map-frame"
        loading="lazy"
        referrerpolicy="no-referrer-when-downgrade"
      ></iframe>
    </div>
  `;

  syncLoadedSmartImages(detail);
}

/* ================= INSTAGRAM GRID ================= */
function renderInstagramGrid() {
  const igGrid = document.getElementById("igGrid");
  if (!igGrid) return;

  igGrid.innerHTML = IG_TILES.map(
    (tile) => `
      <a
        href="${CONFIG.instagramUrl}"
        target="_blank"
        rel="noopener noreferrer"
        class="ig-tile"
      >
        ${createSmartMediaHTML({
          src: tile.src,
          alt: `@sanna_coffee — ${tile.label}`,
          theme: tile.theme,
          label: tile.label,
          sub: tile.sub,
          eager: true,
        })}
        <div class="ig-overlay">
          <span class="ig-pill">@sanna_coffee</span>
        </div>
      </a>
    `
  ).join("");

  syncLoadedSmartImages(igGrid);
}

/* ================= LANGUAGE SWITCHER ================= */
function applyTranslations() {
  document.documentElement.lang = state.lang;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (key && TRANSLATIONS[key]) {
      el.textContent = t(TRANSLATIONS[key]);
    }
  });

  document.querySelectorAll("[data-lang-set]").forEach((btn) => {
    btn.classList.toggle("is-active", btn.getAttribute("data-lang-set") === state.lang);
  });

  // Update footer WhatsApp link
  const footerWa = document.getElementById("footerWaBtn");
  if (footerWa) {
    const msg =
      state.lang === "id"
        ? "Halo Sanna Coffee Purbalingga! Saya ingin bertanya tentang menu atau reservasi."
        : "Hi Sanna Coffee Purbalingga! I would like to ask about your menu or reservations.";
    footerWa.href = buildWaUrl(CONFIG.whatsappNumber, msg);
  }

  renderMenuTabs();
  renderMenuGrid();
  renderWeddingSection();
  renderCommunity();
  renderOutlets();
  updateOpenStatus();
}

function initLanguageButtons() {
  document.querySelectorAll("[data-lang-set]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const next = btn.getAttribute("data-lang-set");
      if (next !== "id" && next !== "en") return;
      state.lang = next;
      try {
        localStorage.setItem("sanna-lang", next);
      } catch {
        // Ignore storage error
      }
      applyTranslations();
    });
  });
}

/* ================= MOBILE MENU & SCROLL REVEAL ================= */
function initMobileDrawer() {
  const btn = document.getElementById("mobileMenuBtn");
  const drawer = document.getElementById("mobileDrawer");
  const header = document.querySelector(".site-header");
  if (!btn || !drawer) return;

  function closeDrawer() {
    btn.setAttribute("aria-expanded", "false");
    drawer.hidden = true;
  }

  btn.addEventListener("click", () => {
    const expanded = btn.getAttribute("aria-expanded") === "true";
    btn.setAttribute("aria-expanded", String(!expanded));
    drawer.hidden = expanded;
  });

  drawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeDrawer);
  });

  document.addEventListener("click", (e) => {
    if (!drawer.hidden && header && !header.contains(e.target)) {
      closeDrawer();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !drawer.hidden) {
      closeDrawer();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth >= 1024 && !drawer.hidden) {
      closeDrawer();
    }
  });
}

function initScrollReveal() {
  const els = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    els.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  els.forEach((el) => observer.observe(el));
}

/* ================= SUPABASE LIVE DATA HYDRATION ================= */
async function loadDatabaseContent() {
  const sb = typeof window.getSannaSupabase === "function" ? window.getSannaSupabase() : null;
  if (!sb) return;

  try {
    const [settingsRes, menuRes, communityRes, outletsRes] = await Promise.all([
      sb.from("site_settings").select("*").eq("id", 1).maybeSingle(),
      sb.from("menu_items").select("*").order("sort_order", { ascending: true }).order("created_at", { ascending: true }),
      sb.from("community_events").select("*").eq("is_active", true).order("sort_order", { ascending: true }),
      sb.from("outlets").select("*").order("sort_order", { ascending: true }),
    ]);

    if (settingsRes.data) {
      const s = settingsRes.data;
      if (s.brand_name) CONFIG.brandName = s.brand_name;
      if (s.instagram_handle) CONFIG.instagramHandle = s.instagram_handle;
      if (s.instagram_url) CONFIG.instagramUrl = s.instagram_url;
      if (s.threads_url) CONFIG.threadsUrl = s.threads_url;
      if (s.whatsapp_number) CONFIG.whatsappNumber = s.whatsapp_number;
      if (s.wedding_whatsapp_number) CONFIG.weddingWhatsappNumber = s.wedding_whatsapp_number;
      if (typeof s.open_hour_wib === "number") CONFIG.openHourWib = s.open_hour_wib;
      if (typeof s.close_hour_wib === "number") CONFIG.closeHourWib = s.close_hour_wib;
    }

    if (Array.isArray(menuRes.data) && menuRes.data.length > 0) {
      const fallbackBySlug = {
        "lions-tamer": "images/menu-lions-tamer.jpg",
        "kopi-susu-sanna": "images/menu-kopi-susu.jpg",
        "butterscotch-sea-salt": "images/menu-butterscotch.jpg",
        "pure-matcha-latte": "images/menu-matcha-classic.jpg",
        "strawberry-matcha": "images/menu-matcha-strawberry.jpg",
        "berry-taro-matcha": "images/menu-matcha-blueberry.jpg",
        "manual-brew": "images/menu-manual-brew.jpg",
        "choco-velvet": "images/menu-chocolate.jpg",
        "biscoff-bomb": "images/menu-biscoff-bomb.jpg",
        "burnt-cheesecake": "images/menu-cheesecake.jpg",
        "butter-croissant": "images/menu-croissant.jpg",
        "nasi-goreng-sanna": "images/menu-nasi-goreng.jpg",
      };
      const fallbackByCategory = {
        signature: "images/menu-kopi-susu.jpg",
        matcha: "images/menu-matcha-classic.jpg",
        manual: "images/menu-manual-brew.jpg",
        food: "images/menu-croissant.jpg",
      };

      MENU_ITEMS = menuRes.data.map((row) => ({
        id: row.slug || row.id,
        name: row.name,
        category: row.category,
        price: formatRupiah(Number(row.price) || 0),
        badge:
          row.badge_id || row.badge_en
            ? { id: row.badge_id || row.badge_en, en: row.badge_en || row.badge_id }
            : null,
        featured: Boolean(row.featured),
        available: row.available !== false,
        image:
          row.image_url ||
          fallbackBySlug[row.slug] ||
          fallbackByCategory[row.category] ||
          "images/menu-kopi-susu.jpg",
        theme: row.theme || "coffee",
        notes: { id: row.notes_id || "", en: row.notes_en || row.notes_id || "" },
        desc: { id: row.desc_id || "", en: row.desc_en || row.desc_id || "" },
      }));
    }

    if (Array.isArray(communityRes.data) && communityRes.data.length > 0) {
      COMMUNITY_EVENTS = communityRes.data.map((row) => {
        const hiId = Array.isArray(row.highlights_id) ? row.highlights_id : [];
        const hiEn = Array.isArray(row.highlights_en) ? row.highlights_en : [];
        const highlights = hiId.map((item, idx) => ({
          id: item,
          en: hiEn[idx] || item,
        }));
        return {
          id: row.slug || row.id,
          series: row.series || "VOL. 01",
          title: row.title,
          category: { id: row.category_id || "Komunitas", en: row.category_en || row.category_id || "Community" },
          metric: row.metric || "",
          htm: row.htm || "Open Community",
          image:
            row.image_url ||
            (row.theme === "ride" || (row.slug && row.slug.includes("ride"))
              ? "images/community-sanna-ride.jpg"
              : "images/community-sanna-run.jpg"),
          theme: row.theme || "run",
          desc: { id: row.desc_id || "", en: row.desc_en || row.desc_id || "" },
          highlights,
        };
      });
    }

    if (Array.isArray(outletsRes.data) && outletsRes.data.length > 0) {
      OUTLETS = outletsRes.data.map((row) => {
        const facId = Array.isArray(row.facilities_id) ? row.facilities_id : [];
        const facEn = Array.isArray(row.facilities_en) ? row.facilities_en : [];
        return {
          id: row.id,
          code: row.code,
          name: { id: row.name_id, en: row.name_en || row.name_id },
          shortName: { id: row.short_name_id, en: row.short_name_en || row.short_name_id },
          tagline: { id: row.tagline_id || "", en: row.tagline_en || row.tagline_id || "" },
          address: row.address,
          landmark: { id: row.landmark_id || "", en: row.landmark_en || row.landmark_id || "" },
          hours: row.hours || "08.00 – 00.00 WIB",
          mapsUrl: row.maps_url || "#",
          embedQuery: row.embed_query || encodeURIComponent(row.address),
          image:
            row.image_url ||
            (row.id === "bbs" ? "images/outlet-bbs.jpg" : "images/outlet-pbg.jpg"),
          facilities: facId.map((f, idx) => ({ id: f, en: facEn[idx] || f })),
        };
      });
    }

    renderInstagramGrid();
    applyTranslations();
  } catch (err) {
    console.warn("Menggunakan data lokal karena Supabase belum terhubung:", err);
  }
}

/* ================= BOOTSTRAP ================= */
document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("copyrightYear");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  hydrateStaticSmartMedia();
  renderMarquee();
  renderInstagramGrid();
  bindWeddingInputsOnce();
  initLanguageButtons();
  initMobileDrawer();
  applyTranslations();
  initScrollReveal();
  loadDatabaseContent();

  window.setInterval(updateOpenStatus, 60000);
});
