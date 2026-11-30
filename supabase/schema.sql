-- ==========================================================================
-- SANNA COFFEE PURBALINGGA — Supabase Database Schema, RLS & Seed Data
-- Cara pakai:
--   1. Buka Supabase Dashboard -> SQL Editor -> New Query
--   2. Copy-paste seluruh isi file ini, lalu klik "Run"
-- ==========================================================================

-- 1. TABEL PENGATURAN SITUS (Singleton row id = 1)
create table if not exists public.site_settings (
  id integer primary key default 1 check (id = 1),
  brand_name text not null default 'Sanna Coffee Purbalingga',
  instagram_handle text not null default '@sanna_coffee',
  instagram_url text not null default 'https://www.instagram.com/sanna_coffee/',
  threads_url text not null default 'https://www.threads.net/@sanna_coffee',
  whatsapp_number text not null default '6281234567890',
  wedding_whatsapp_number text not null default '6281234567890',
  open_hour_wib integer not null default 8,
  close_hour_wib integer not null default 24,
  updated_at timestamptz not null default now()
);

-- 2. TABEL MENU
create table if not exists public.menu_items (
  id uuid primary key default gen_random_uuid(),
  slug text unique,
  name text not null,
  category text not null check (category in ('signature', 'matcha', 'manual', 'food')),
  price integer not null default 0,
  badge_id text default '',
  badge_en text default '',
  featured boolean not null default false,
  available boolean not null default true,
  image_url text default '',
  theme text not null default 'coffee',
  notes_id text default '',
  notes_en text default '',
  desc_id text default '',
  desc_en text default '',
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 3. TABEL INQUIRY / BOOKING WEDDING BAR
create table if not exists public.wedding_inquiries (
  id uuid primary key default gen_random_uuid(),
  customer_name text default '',
  customer_phone text default '',
  cups integer not null default 200,
  drinks text[] not null default '{}',
  addons text[] not null default '{}',
  event_date text default '',
  venue text default '',
  estimated_total integer not null default 0,
  status text not null default 'new' check (status in ('new', 'contacted', 'confirmed', 'completed', 'cancelled')),
  admin_notes text default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 4. TABEL EVENT KOMUNITAS (SANNA RUN & SANNA RIDE)
create table if not exists public.community_events (
  id uuid primary key default gen_random_uuid(),
  slug text unique,
  series text not null default 'VOL. 01',
  title text not null,
  category_id text not null default 'Komunitas Sanna',
  category_en text not null default 'Sanna Community',
  metric text default '',
  htm text default 'Open Community',
  image_url text default '',
  theme text not null default 'run',
  desc_id text default '',
  desc_en text default '',
  highlights_id text[] not null default '{}',
  highlights_en text[] not null default '{}',
  is_active boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 5. TABEL OUTLET / CABANG
create table if not exists public.outlets (
  id text primary key,
  code text not null,
  name_id text not null,
  name_en text not null,
  short_name_id text not null,
  short_name_en text not null,
  tagline_id text default '',
  tagline_en text default '',
  address text not null,
  landmark_id text default '',
  landmark_en text default '',
  hours text not null default '08.00 – 00.00 WIB',
  maps_url text default '',
  embed_query text default '',
  image_url text default '',
  facilities_id text[] not null default '{}',
  facilities_en text[] not null default '{}',
  sort_order integer not null default 0,
  updated_at timestamptz not null default now()
);

-- ==========================================================================
-- TRIGGER AUTO-UPDATE updated_at
-- ==========================================================================
create or replace function public.handle_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists set_updated_at_site_settings on public.site_settings;
create trigger set_updated_at_site_settings before update on public.site_settings
  for each row execute function public.handle_updated_at();

drop trigger if exists set_updated_at_menu_items on public.menu_items;
create trigger set_updated_at_menu_items before update on public.menu_items
  for each row execute function public.handle_updated_at();

drop trigger if exists set_updated_at_wedding_inquiries on public.wedding_inquiries;
create trigger set_updated_at_wedding_inquiries before update on public.wedding_inquiries
  for each row execute function public.handle_updated_at();

drop trigger if exists set_updated_at_community_events on public.community_events;
create trigger set_updated_at_community_events before update on public.community_events
  for each row execute function public.handle_updated_at();

drop trigger if exists set_updated_at_outlets on public.outlets;
create trigger set_updated_at_outlets before update on public.outlets
  for each row execute function public.handle_updated_at();

-- ==========================================================================
-- ROW LEVEL SECURITY (RLS)
-- Pengunjung umum (anon):
--   - Boleh SELECT: site_settings, menu_items, community_events, outlets
--   - Boleh INSERT: wedding_inquiries
-- Admin (authenticated):
--   - Boleh semua operasi (SELECT, INSERT, UPDATE, DELETE) di semua tabel
-- ==========================================================================
alter table public.site_settings enable row level security;
alter table public.menu_items enable row level security;
alter table public.wedding_inquiries enable row level security;
alter table public.community_events enable row level security;
alter table public.outlets enable row level security;

-- Grant hak akses tabel untuk role anon & authenticated
grant usage on schema public to anon, authenticated;
grant select on public.site_settings, public.menu_items, public.community_events, public.outlets to anon;
grant insert on public.wedding_inquiries to anon;
grant select, insert, update, delete on public.site_settings, public.menu_items, public.wedding_inquiries, public.community_events, public.outlets to authenticated;

-- site_settings
drop policy if exists "Public read site_settings" on public.site_settings;
create policy "Public read site_settings" on public.site_settings
  for select using (true);

drop policy if exists "Admin manage site_settings" on public.site_settings;
create policy "Admin manage site_settings" on public.site_settings
  for all to authenticated using (true) with check (true);

-- menu_items
drop policy if exists "Public read menu_items" on public.menu_items;
create policy "Public read menu_items" on public.menu_items
  for select using (true);

drop policy if exists "Admin manage menu_items" on public.menu_items;
create policy "Admin manage menu_items" on public.menu_items
  for all to authenticated using (true) with check (true);

-- wedding_inquiries
drop policy if exists "Public insert wedding_inquiries" on public.wedding_inquiries;
create policy "Public insert wedding_inquiries" on public.wedding_inquiries
  for insert to anon, authenticated with check (true);

drop policy if exists "Admin manage wedding_inquiries" on public.wedding_inquiries;
create policy "Admin manage wedding_inquiries" on public.wedding_inquiries
  for all to authenticated using (true) with check (true);

-- community_events
drop policy if exists "Public read community_events" on public.community_events;
create policy "Public read community_events" on public.community_events
  for select using (true);

drop policy if exists "Admin manage community_events" on public.community_events;
create policy "Admin manage community_events" on public.community_events
  for all to authenticated using (true) with check (true);

-- outlets
drop policy if exists "Public read outlets" on public.outlets;
create policy "Public read outlets" on public.outlets
  for select using (true);

drop policy if exists "Admin manage outlets" on public.outlets;
create policy "Admin manage outlets" on public.outlets
  for all to authenticated using (true) with check (true);

-- ==========================================================================
-- STORAGE BUCKET UNTUK FOTO MENU & EVENT (sanna-media)
-- ==========================================================================
insert into storage.buckets (id, name, public)
values ('sanna-media', 'sanna-media', true)
on conflict (id) do nothing;

drop policy if exists "Public read sanna-media" on storage.objects;
create policy "Public read sanna-media" on storage.objects
  for select using (bucket_id = 'sanna-media');

drop policy if exists "Admin upload sanna-media" on storage.objects;
create policy "Admin upload sanna-media" on storage.objects
  for insert to authenticated with check (bucket_id = 'sanna-media');

drop policy if exists "Admin update sanna-media" on storage.objects;
create policy "Admin update sanna-media" on storage.objects
  for update to authenticated using (bucket_id = 'sanna-media');

drop policy if exists "Admin delete sanna-media" on storage.objects;
create policy "Admin delete sanna-media" on storage.objects
  for delete to authenticated using (bucket_id = 'sanna-media');

-- ==========================================================================
-- SEED DATA AWAL SANNA COFFEE PURBALINGGA
-- ==========================================================================

insert into public.site_settings (
  id, brand_name, instagram_handle, instagram_url, threads_url,
  whatsapp_number, wedding_whatsapp_number, open_hour_wib, close_hour_wib
) values (
  1,
  'Sanna Coffee Purbalingga',
  '@sanna_coffee',
  'https://www.instagram.com/sanna_coffee/',
  'https://www.threads.net/@sanna_coffee',
  '6281234567890',
  '6281234567890',
  8,
  24
) on conflict (id) do nothing;

insert into public.menu_items (
  slug, name, category, price, badge_id, badge_en, featured, available, image_url, theme,
  notes_id, notes_en, desc_id, desc_en, sort_order
) values
  (
    'lions-tamer', 'Lion''s Tamer', 'signature', 24000, 'Ikonik Sanna', 'Sanna Icon', true, true,
    'images/menu-lions-tamer.jpg', 'biscoff',
    'Creamy • Caramel Crunch • Bold Espresso', 'Creamy • Caramel Crunch • Bold Espresso',
    'Signature andalan Sanna Coffee: espresso house-blend lembut berpadu velvet milk foam dan taburan crumble karamel renyah yang bikin ketagihan.',
    'Sanna’s flagship signature: velvety house-blend espresso layered with silky milk foam and generous caramelized crunchy crumble.',
    1
  ),
  (
    'kopi-susu-sanna', 'Kopi Susu Sanna', 'signature', 20000, 'Best Seller', 'Best Seller', false, true,
    'images/menu-kopi-susu.jpg', 'coffee',
    'Gula Aren • Creamy • Seimbang', 'Palm Sugar • Creamy • Balanced',
    'Racikan kopi susu gula aren favorit harian warga Purbalingga—manis pas, body creamy, dan tetap terasa karakter kopinya.',
    'Purbalingga’s daily favorite palm-sugar iced latte—smooth, gently sweet, creamy texture with an expressive coffee finish.',
    2
  ),
  (
    'butterscotch-sea-salt', 'Butterscotch Sea Salt', 'signature', 24000, '', '', false, true,
    'images/menu-butterscotch.jpg', 'coffee',
    'Sweet Savory • Sea Salt Cream', 'Sweet Savory • Sea Salt Cream',
    'Perpaduan aroma butterscotch hangat, espresso aromatik, dan lapisan cream sea salt yang gurih menyegarkan.',
    'Aromatic espresso harmonized with golden butterscotch notes and topped with a delicate savory sea salt cream.',
    3
  ),
  (
    'pure-matcha-latte', 'Classic Matcha Latte', 'matcha', 23000, 'Matcha Series', 'Matcha Series', false, true,
    'images/menu-matcha-classic.jpg', 'matcha',
    'Umami • Smooth Milk • Earthy', 'Umami • Smooth Milk • Earthy',
    'Matcha pilihan yang di-whisk lembut bersama susu segar—menghasilkan rasa umami autentik tanpa rasa pahit berlebih.',
    'Hand-whisked vibrant green tea layered over chilled fresh milk—naturally umami, silky, and refreshingly clean.',
    4
  ),
  (
    'strawberry-matcha', 'Strawberry Matcha', 'matcha', 25000, 'Favorit', 'Crowd Favorite', false, true,
    'images/menu-matcha-strawberry.jpg', 'matcha',
    'Fruity Berry • Creamy Matcha', 'Fruity Berry • Creamy Matcha',
    'Tiga lapisan visual memikat: compote stroberi segar, susu creamy, dan shot matcha pekat di atasnya.',
    'Three vibrant layers of bright strawberry compote, velvety milk, and rich whisked matcha poured on top.',
    5
  ),
  (
    'berry-taro-matcha', 'Blueberry / Taro Matcha', 'matcha', 25000, 'Series Baru', 'New Series', false, true,
    'images/menu-matcha-blueberry.jpg', 'matcha',
    'Sweet Floral • Vibrant Layer', 'Sweet Floral • Vibrant Layer',
    'Varian spesial dari Matcha Series Sanna dengan sentuhan manis lembut berry ungu yang segar diminum siang hari.',
    'A playful highlight from Sanna’s Matcha Series combining lush purple berry sweetness with earthy matcha.',
    6
  ),
  (
    'manual-brew', 'Manual Brew V60 / Japanese', 'manual', 22000, '', '', false, true,
    'images/menu-manual-brew.jpg', 'brew',
    'Single Origin • Clean Finish', 'Single Origin • Clean Finish',
    'Seduhan manual menggunakan biji kopi single-origin kurasi barista—tersedia panas maupun Japanese Iced yang cerah.',
    'Precision hand-poured single-origin beans curated by our baristas—available hot or bright Japanese Iced.',
    7
  ),
  (
    'choco-velvet', 'Sanna Signature Chocolate', 'manual', 22000, '', '', false, true,
    'images/menu-chocolate.jpg', 'coffee',
    'Rich Cocoa • Silky • Comforting', 'Rich Cocoa • Silky • Comforting',
    'Minuman cokelat pekat bertekstur lembut, pilihan non-kopi terbaik untuk menemani obrolan malam.',
    'Deep, indulgent dark cocoa blended smoothly with chilled milk—our top non-coffee pick for late-night talks.',
    8
  ),
  (
    'biscoff-bomb', 'Biscoff Bomb & Pastry', 'food', 22000, 'Wajib Coba', 'Must Try', false, true,
    'images/menu-biscoff-bomb.jpg', 'pastry',
    'Warm Pastry • Lotus Spread', 'Warm Pastry • Lotus Spread',
    'Kudapan manis viral favorit pengunjung Sanna dengan isian krim lembut dan balutan selai Biscoff karamel.',
    'Our guest-favorite sweet treat filled with light cream and coated in rich caramelized Biscoff spread.',
    9
  ),
  (
    'burnt-cheesecake', 'Basque Burnt Cheesecake', 'food', 26000, '', '', false, true,
    'images/menu-cheesecake.jpg', 'pastry',
    'Creamy Center • Caramelized Top', 'Creamy Center • Caramelized Top',
    'Cheesecake lembut lumer di mulut dengan permukaan panggang keemasan—pasangan sempurna untuk secangkir kopi.',
    'Velvety melt-in-your-mouth cheesecake with a delicately caramelized crust—the ultimate coffee companion.',
    10
  ),
  (
    'butter-croissant', 'French Butter Croissant', 'food', 20000, '', '', false, true,
    'images/menu-croissant.jpg', 'pastry',
    'Flaky • Buttery • Freshly Warmed', 'Flaky • Buttery • Freshly Warmed',
    'Croissant berlapis renyah dengan aroma mentega harum, selalu disajikan hangat untuk sarapan pagi atau WFC.',
    'Crisp, golden flaky layers with fragrant butter aroma, served warm for morning coffee or afternoon breaks.',
    11
  ),
  (
    'nasi-goreng-sanna', 'Nasi Goreng Sanna', 'food', 25000, '', '', false, true,
    'images/menu-nasi-goreng.jpg', 'biscoff',
    'Savory • Comfort Food • Porsi Pas', 'Savory • Comfort Food • Hearty',
    'Hidangan berat andalan saat lapar melanda di jam kerja maupun nongkrong malam—gurih, hangat, dan mengenyangkan.',
    'Our comforting signature fried rice for lunch breaks or midnight cravings—savory, fragrant, and satisfying.',
    12
  )
on conflict (slug) do nothing;

insert into public.community_events (
  slug, series, title, category_id, category_en, metric, htm, image_url, theme,
  desc_id, desc_en, highlights_id, highlights_en, is_active, sort_order
) values
  (
    'sanna-run', 'VOL. 01', 'SANNA RUN: Pengen Lari',
    'Komunitas Lari 5K', '5K Running Community', '5K Fun Run', 'Open Community',
    'images/community-sanna-run.jpg', 'run',
    'Lari santai bareng 5 kilometer menyusuri sudut kota Purbalingga di pagi hari, lanjut ngopi dingin, stretching, dan kenalan dengan teman baru di Sanna Coffee.',
    'An energetic 5K community fun run weaving through Purbalingga’s morning streets, finishing with iced coffee, good music, and new friendships at Sanna.',
    array['Pace santai & ramah pemula', 'Refreshment & kopi dingin di garis finish', 'Dokumentasi foto komunitas'],
    array['Beginner-friendly social pace', 'Iced coffee & refreshments at finish line', 'Community photo documentation'],
    true, 1
  ),
  (
    'sanna-ride', 'VOL. 01', 'SANNA RIDE',
    'Komunitas Gowes Pagi', 'Morning Cycling Club', 'City Ride', 'HTM 25K',
    'images/community-sanna-ride.jpg', 'ride',
    'Kolaborasi gowes bareng pecinta sepeda Purbalingga—rute seru, vibes positif, lengkap dengan refreshment kopi Sanna dan obrolan hangat di halaman outlet.',
    'Collaborative morning cycling rides across Purbalingga—scenic routes, great energy, inclusive for all bikes, capped off with cold brews at Sanna.',
    array['Terbuka untuk semua jenis sepeda', 'Termasuk signature drink Sanna', 'Kolaborasi komunitas lokal Purbalingga'],
    array['Open to road, gravel, folding & MTB bikes', 'Includes a refreshing Sanna signature drink', 'In collaboration with local Purbalingga clubs'],
    true, 2
  )
on conflict (slug) do nothing;

insert into public.outlets (
  id, code, name_id, name_en, short_name_id, short_name_en, tagline_id, tagline_en,
  address, landmark_id, landmark_en, hours, maps_url, embed_query, image_url,
  facilities_id, facilities_en, sort_order
) values
  (
    'pbg', 'PBG',
    'Sanna Coffee Purbalingga Kota', 'Sanna Coffee Purbalingga City',
    'Purbalingga (PBG)', 'Purbalingga (PBG)',
    'Flagship Outlet • Pusat Nongkrong & WFC', 'Flagship Outlet • WFC & Hangout Hub',
    'Jl. Letkol Isdiman No. 82, Bancar, Purbalingga, Jawa Tengah',
    'Depan Kantor Inspektorat Kabupaten Purbalingga', 'Across from Purbalingga Inspectorate Office',
    '08.00 – 00.00 WIB',
    'https://www.google.com/maps/search/?api=1&query=Sanna+Coffee+Jl+Letkol+Isdiman+No+82+Purbalingga',
    'Jl.+Letkol+Isdiman+No.+82,+Bancar,+Purbalingga,+Jawa+Tengah',
    'images/outlet-pbg.jpg',
    array['Indoor AC Minimalis', 'Halaman Outdoor Nyaman', 'Wi-Fi Cepat & Colokan WFC', 'Mirror Selfie Corner', 'Parkir Motor & Mobil', 'Mushola'],
    array['Minimalist AC Indoor', 'Cozy Outdoor Courtyard', 'Fast Wi-Fi & WFC Outlets', 'Iconic Mirror Corner', 'Car & Bike Parking', 'Prayer Room'],
    1
  ),
  (
    'bbs', 'BBS',
    'Sanna Coffee Bobotsari', 'Sanna Coffee Bobotsari',
    'Bobotsari (BBS)', 'Bobotsari (BBS)',
    'Cabang Utara • Hangat, Dekat, & Nyaman', 'North Branch • Warm, Accessible & Cozy',
    'Kawasan Bobotsari, Kec. Bobotsari, Purbalingga, Jawa Tengah',
    'Akses strategis pusat keramaian Bobotsari', 'Conveniently situated near central Bobotsari',
    '08.00 – 00.00 WIB',
    'https://www.google.com/maps/search/?api=1&query=Sanna+Coffee+Bobotsari+Purbalingga',
    'Sanna+Coffee+Bobotsari+Purbalingga',
    'images/outlet-bbs.jpg',
    array['Indoor AC Nyaman', 'Area Nongkrong Outdoor', 'Wi-Fi & Area Kerja', 'Signature Menu Lengkap', 'Parkir Mudah'],
    array['Air-Conditioned Indoor', 'Open-Air Hangout Area', 'Wi-Fi & Study Tables', 'Full Signature Menu', 'Easy Parking'],
    2
  )
on conflict (id) do nothing;
