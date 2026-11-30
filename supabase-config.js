/* ==========================================================================
   SANNA COFFEE PURBALINGGA — Konfigurasi Koneksi Supabase
   Isi SUPABASE_URL dan SUPABASE_ANON_KEY dari:
   Supabase Dashboard -> Project Settings -> API
   ========================================================================== */

window.SANNA_SUPABASE_CONFIG = {
  // Contoh: "https://abcdefghijklmno.supabase.co"
  url: "https://urduqtjfvhbmshwmdqbo.supabase.co",
  // Contoh: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  anonKey: "sb_publishable_WrfEfPTzpd5QJLtwEU1cSw_hpfYLpSP",
  // Nama bucket Storage untuk upload foto dari Dasbor Admin
  storageBucket: "sanna-media",
};

/**
 * Mengembalikan instance Supabase client jika konfigurasi sudah diisi,
 * atau null jika belum dikonfigurasi (website tetap jalan pakai data lokal).
 */
window.getSannaSupabase = function getSannaSupabase() {
  if (window.__sannaSupabaseClient) return window.__sannaSupabaseClient;

  const cfg = window.SANNA_SUPABASE_CONFIG || {};
  const url = (cfg.url || "").trim();
  const key = (cfg.anonKey || "").trim();

  if (!url || !key || !window.supabase || typeof window.supabase.createClient !== "function") {
    return null;
  }

  window.__sannaSupabaseClient = window.supabase.createClient(url, key);
  return window.__sannaSupabaseClient;
};

window.isSannaSupabaseConfigured = function isSannaSupabaseConfigured() {
  const cfg = window.SANNA_SUPABASE_CONFIG || {};
  return Boolean((cfg.url || "").trim() && (cfg.anonKey || "").trim());
};
