/* ==========================================================================
   SANNA COFFEE PURBALINGGA — Admin Dashboard Logic (Supabase Auth + CRUD)
   ========================================================================== */

const adminState = {
  sb: null,
  user: null,
  activeSection: "overview",
  menuItems: [],
  menuSearch: "",
  menuCategory: "all",
  weddingInquiries: [],
  weddingStatusFilter: "all",
  communityEvents: [],
  outlets: [],
  settings: null,
};

const SECTION_META = {
  overview: {
    title: "Ringkasan",
    subtitle: "Pantau menu, booking wedding bar, dan aktivitas Sanna Coffee.",
  },
  menu: {
    title: "Manajemen Menu",
    subtitle: "Tambah, ubah harga, upload foto, atau atur stok menu secara real-time.",
  },
  wedding: {
    title: "Booking Wedding Bar",
    subtitle: "Kelola simulasi & permintaan Sanna Wedding Package yang masuk dari website.",
  },
  community: {
    title: "Event Komunitas",
    subtitle: "Perbarui jadwal dan detail Sanna Run, Sanna Ride, dan kolaborasi komunitas.",
  },
  settings: {
    title: "Outlet & Pengaturan",
    subtitle: "Atur nomor WhatsApp, jam buka WIB, dan detail cabang Purbalingga & Bobotsari.",
  },
};

const CATEGORY_LABELS = {
  signature: "Signature Coffee",
  matcha: "Matcha Series",
  manual: "Manual Brew & Non-Coffee",
  food: "Pastry & Bites",
};

const WEDDING_STATUS_LABELS = {
  new: "Baru",
  contacted: "Follow-up",
  confirmed: "Deal",
  completed: "Selesai",
  cancelled: "Batal",
};

/* ================= HELPERS ================= */
function esc(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatRupiah(amount) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(Number(amount) || 0);
}

function formatDateTime(iso) {
  if (!iso) return "-";
  try {
    return new Intl.DateTimeFormat("id-ID", {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

function normalizeWaPhone(raw) {
  const digits = String(raw || "").replace(/\D/g, "");
  if (!digits) return "";
  if (digits.startsWith("0")) return "62" + digits.slice(1);
  if (digits.startsWith("62")) return digits;
  return "62" + digits;
}

function slugify(text) {
  return String(text || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48);
}

let toastTimer = null;
function showToast(message, type = "success") {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = message;
  el.className = `toast is-${type}`;
  el.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    el.hidden = true;
  }, 3200);
}

function openModal(id) {
  const el = document.getElementById(id);
  if (el) el.hidden = false;
}

function closeModal(id) {
  const el = document.getElementById(id);
  if (el) el.hidden = true;
}

/* ================= AUTH & SHELL ================= */
function showLoginScreen() {
  document.getElementById("loginScreen").hidden = false;
  document.getElementById("dashboardApp").hidden = true;
}

function showDashboard(user) {
  adminState.user = user;
  document.getElementById("loginScreen").hidden = true;
  document.getElementById("dashboardApp").hidden = false;
  const emailEl = document.getElementById("adminEmailLabel");
  if (emailEl && user?.email) emailEl.textContent = user.email;
}

function switchSection(sectionId) {
  if (!SECTION_META[sectionId]) return;
  adminState.activeSection = sectionId;

  document.querySelectorAll(".admin-section").forEach((sec) => {
    sec.hidden = sec.id !== `sec-${sectionId}`;
  });
  document.querySelectorAll(".nav-item[data-section]").forEach((btn) => {
    btn.classList.toggle("is-active", btn.getAttribute("data-section") === sectionId);
  });

  document.getElementById("pageTitle").textContent = SECTION_META[sectionId].title;
  document.getElementById("pageSubtitle").textContent = SECTION_META[sectionId].subtitle;

  closeMobileSidebar();
}

function closeMobileSidebar() {
  document.getElementById("adminSidebar")?.classList.remove("is-open");
  const backdrop = document.getElementById("sidebarBackdrop");
  if (backdrop) backdrop.hidden = true;
}

function applyAdminTheme(theme) {
  const isDark = theme === "dark";
  document.documentElement.setAttribute("data-theme", isDark ? "dark" : "light");
  const btn = document.getElementById("themeToggleBtn");
  if (btn) {
    btn.textContent = isDark ? "☀️ Mode Terang" : "🌙 Mode Gelap";
  }
  try {
    localStorage.setItem("sanna-admin-theme", isDark ? "dark" : "light");
  } catch {
    // Ignore storage error
  }
}

function initAdminPreferences() {
  try {
    const savedTheme = localStorage.getItem("sanna-admin-theme");
    applyAdminTheme(savedTheme === "dark" ? "dark" : "light");

    const collapsed = localStorage.getItem("sanna-admin-sidebar-collapsed") === "1";
    if (collapsed) {
      document.getElementById("dashboardApp")?.classList.add("is-sidebar-collapsed");
    }
  } catch {
    applyAdminTheme("light");
  }
}

function toggleSidebar() {
  if (window.innerWidth <= 860) {
    const sidebar = document.getElementById("adminSidebar");
    const backdrop = document.getElementById("sidebarBackdrop");
    const willOpen = !sidebar?.classList.contains("is-open");
    sidebar?.classList.toggle("is-open", willOpen);
    if (backdrop) backdrop.hidden = !willOpen;
    return;
  }

  const shell = document.getElementById("dashboardApp");
  if (!shell) return;
  const collapsed = shell.classList.toggle("is-sidebar-collapsed");
  try {
    localStorage.setItem("sanna-admin-sidebar-collapsed", collapsed ? "1" : "0");
  } catch {
    // Ignore storage error
  }
}

/* ================= DATA LOADING ================= */
async function loadAllData() {
  const sb = adminState.sb;
  if (!sb) return;

  try {
    const [menuRes, weddingRes, commRes, outletsRes, settingsRes] = await Promise.all([
      sb.from("menu_items").select("*").order("sort_order", { ascending: true }).order("created_at", { ascending: true }),
      sb.from("wedding_inquiries").select("*").order("created_at", { ascending: false }),
      sb.from("community_events").select("*").order("sort_order", { ascending: true }),
      sb.from("outlets").select("*").order("sort_order", { ascending: true }),
      sb.from("site_settings").select("*").eq("id", 1).maybeSingle(),
    ]);

    if (menuRes.error) throw menuRes.error;
    if (weddingRes.error) throw weddingRes.error;
    if (commRes.error) throw commRes.error;
    if (outletsRes.error) throw outletsRes.error;

    adminState.menuItems = menuRes.data || [];
    adminState.weddingInquiries = weddingRes.data || [];
    adminState.communityEvents = commRes.data || [];
    adminState.outlets = outletsRes.data || [];
    adminState.settings = settingsRes.data || null;

    renderAll();
  } catch (err) {
    console.error("Load error:", err);
    showToast("Gagal memuat data: " + (err.message || "Periksa koneksi & schema SQL"), "error");
  }
}

function renderAll() {
  renderOverview();
  renderMenuTable();
  renderWeddingCards();
  renderCommunityList();
  renderSettingsForm();
  renderOutletsList();
}

/* ================= OVERVIEW ================= */
function renderOverview() {
  const totalMenu = adminState.menuItems.length;
  const availMenu = adminState.menuItems.filter((m) => m.available !== false).length;
  const totalWedding = adminState.weddingInquiries.length;
  const newWedding = adminState.weddingInquiries.filter((w) => w.status === "new").length;
  const activeComm = adminState.communityEvents.filter((c) => c.is_active !== false).length;

  document.getElementById("kpiMenuCount").textContent = String(availMenu);
  document.getElementById("kpiMenuSub").textContent = `dari ${totalMenu} total menu`;
  document.getElementById("kpiWeddingNew").textContent = String(newWedding);
  document.getElementById("kpiWeddingSub").textContent = `dari ${totalWedding} total inquiry`;
  document.getElementById("kpiCommunityCount").textContent = String(activeComm);
  document.getElementById("kpiOutletCount").textContent = String(adminState.outlets.length);

  const badge = document.getElementById("weddingNavBadge");
  if (badge) {
    badge.textContent = String(newWedding);
    badge.hidden = newWedding === 0;
  }

  const wrap = document.getElementById("overviewWeddingList");
  const latest = adminState.weddingInquiries.slice(0, 5);
  if (latest.length === 0) {
    wrap.innerHTML = `<div class="empty-state">Belum ada inquiry Wedding Bar yang masuk.</div>`;
    return;
  }

  wrap.innerHTML = `
    <table>
      <thead>
        <tr>
          <th>Pemesan</th>
          <th>Paket</th>
          <th>Tanggal &amp; Venue</th>
          <th>Estimasi</th>
          <th>Status</th>
        </tr>
      </thead>
      <tbody>
        ${latest
          .map(
            (w) => `
          <tr>
            <td>
              <strong>${esc(w.customer_name || "Tamu Website")}</strong>
              <div class="muted-text">${esc(w.customer_phone || "-")}</div>
            </td>
            <td>${esc(w.cups)} Cups</td>
            <td>
              <div>${esc(w.event_date || "Belum ditentukan")}</div>
              <div class="muted-text">${esc(w.venue || "-")}</div>
            </td>
            <td><strong>${formatRupiah(w.estimated_total)}</strong></td>
            <td><span class="badge badge-${esc(w.status)}">${esc(WEDDING_STATUS_LABELS[w.status] || w.status)}</span></td>
          </tr>
        `
          )
          .join("")}
      </tbody>
    </table>
  `;
}

/* ================= MENU MANAGEMENT ================= */
function renderMenuTable() {
  const wrap = document.getElementById("menuTableWrap");
  const q = adminState.menuSearch.trim().toLowerCase();
  const cat = adminState.menuCategory;

  const filtered = adminState.menuItems.filter((item) => {
    const matchCat = cat === "all" || item.category === cat;
    const matchSearch = !q || item.name.toLowerCase().includes(q);
    return matchCat && matchSearch;
  });

  if (filtered.length === 0) {
    wrap.innerHTML = `<div class="empty-state">Tidak ada menu yang cocok.</div>`;
    return;
  }

  wrap.innerHTML = `
    <table>
      <thead>
        <tr>
          <th>Menu</th>
          <th>Kategori</th>
          <th>Harga</th>
          <th>Status</th>
          <th>Aksi</th>
        </tr>
      </thead>
      <tbody>
        ${filtered
          .map(
            (item) => `
          <tr>
            <td>
              <div class="menu-cell">
                ${
                  item.image_url
                    ? `<img class="menu-thumb" src="${esc(item.image_url)}" alt="${esc(item.name)}" onerror="this.style.display='none'" />`
                    : `<div class="menu-thumb"></div>`
                }
                <div>
                  <strong>${esc(item.name)} ${item.featured ? "⭐" : ""}</strong>
                  <div class="muted-text">${esc(item.notes_id || "")}</div>
                </div>
              </div>
            </td>
            <td>${esc(CATEGORY_LABELS[item.category] || item.category)}</td>
            <td><strong>${formatRupiah(item.price)}</strong></td>
            <td>
              <span class="badge ${item.available !== false ? "badge-available" : "badge-soldout"}">
                ${item.available !== false ? "Tersedia" : "Habis"}
              </span>
            </td>
            <td>
              <div class="row-actions">
                <button type="button" class="btn btn-outline btn-sm" data-toggle-menu="${esc(item.id)}">
                  ${item.available !== false ? "Set Habis" : "Set Tersedia"}
                </button>
                <button type="button" class="btn btn-outline btn-sm" data-edit-menu="${esc(item.id)}">
                  Edit
                </button>
                <button type="button" class="btn btn-ghost-danger btn-sm" data-delete-menu="${esc(item.id)}">
                  Hapus
                </button>
              </div>
            </td>
          </tr>
        `
          )
          .join("")}
      </tbody>
    </table>
  `;

  wrap.querySelectorAll("[data-toggle-menu]").forEach((btn) => {
    btn.addEventListener("click", () => toggleMenuAvailability(btn.getAttribute("data-toggle-menu")));
  });
  wrap.querySelectorAll("[data-edit-menu]").forEach((btn) => {
    btn.addEventListener("click", () => openMenuForm(btn.getAttribute("data-edit-menu")));
  });
  wrap.querySelectorAll("[data-delete-menu]").forEach((btn) => {
    btn.addEventListener("click", () => deleteMenuItem(btn.getAttribute("data-delete-menu")));
  });
}

function openMenuForm(id = null) {
  const form = document.getElementById("menuForm");
  form.reset();
  document.getElementById("menuId").value = "";

  if (id) {
    const item = adminState.menuItems.find((m) => m.id === id);
    if (!item) return;
    document.getElementById("menuModalTitle").textContent = "Edit Menu";
    document.getElementById("menuId").value = item.id;
    document.getElementById("menuName").value = item.name || "";
    document.getElementById("menuCategory").value = item.category || "signature";
    document.getElementById("menuPrice").value = item.price || 0;
    document.getElementById("menuTheme").value = item.theme || "coffee";
    document.getElementById("menuBadgeId").value = item.badge_id || "";
    document.getElementById("menuBadgeEn").value = item.badge_en || "";
    document.getElementById("menuNotesId").value = item.notes_id || "";
    document.getElementById("menuNotesEn").value = item.notes_en || "";
    document.getElementById("menuDescId").value = item.desc_id || "";
    document.getElementById("menuDescEn").value = item.desc_en || "";
    document.getElementById("menuImageUrl").value = item.image_url || "";
    document.getElementById("menuSortOrder").value = item.sort_order ?? 10;
    document.getElementById("menuAvailable").checked = item.available !== false;
    document.getElementById("menuFeatured").checked = Boolean(item.featured);
  } else {
    document.getElementById("menuModalTitle").textContent = "Tambah Menu Baru";
    document.getElementById("menuAvailable").checked = true;
    document.getElementById("menuSortOrder").value = adminState.menuItems.length + 1;
  }

  openModal("menuModal");
}

async function saveMenuForm(e) {
  e.preventDefault();
  const id = document.getElementById("menuId").value.trim();
  const name = document.getElementById("menuName").value.trim();

  const payload = {
    name,
    category: document.getElementById("menuCategory").value,
    price: Number(document.getElementById("menuPrice").value) || 0,
    theme: document.getElementById("menuTheme").value,
    badge_id: document.getElementById("menuBadgeId").value.trim(),
    badge_en: document.getElementById("menuBadgeEn").value.trim(),
    notes_id: document.getElementById("menuNotesId").value.trim(),
    notes_en: document.getElementById("menuNotesEn").value.trim(),
    desc_id: document.getElementById("menuDescId").value.trim(),
    desc_en: document.getElementById("menuDescEn").value.trim(),
    image_url: document.getElementById("menuImageUrl").value.trim(),
    sort_order: Number(document.getElementById("menuSortOrder").value) || 0,
    available: document.getElementById("menuAvailable").checked,
    featured: document.getElementById("menuFeatured").checked,
  };

  try {
    if (id) {
      const { error } = await adminState.sb.from("menu_items").update(payload).eq("id", id);
      if (error) throw error;
      showToast("Menu berhasil diperbarui!");
    } else {
      payload.slug = `${slugify(name)}-${Date.now().toString(36).slice(-4)}`;
      const { error } = await adminState.sb.from("menu_items").insert([payload]);
      if (error) throw error;
      showToast("Menu baru berhasil ditambahkan!");
    }
    closeModal("menuModal");
    await loadAllData();
  } catch (err) {
    showToast("Gagal menyimpan menu: " + err.message, "error");
  }
}

async function toggleMenuAvailability(id) {
  const item = adminState.menuItems.find((m) => m.id === id);
  if (!item) return;
  const next = item.available === false;
  const { error } = await adminState.sb.from("menu_items").update({ available: next }).eq("id", id);
  if (error) {
    showToast("Gagal ubah status: " + error.message, "error");
    return;
  }
  showToast(next ? `${item.name} sekarang Tersedia` : `${item.name} ditandai Habis`);
  await loadAllData();
}

async function deleteMenuItem(id) {
  const item = adminState.menuItems.find((m) => m.id === id);
  if (!item) return;
  if (!confirm(`Hapus menu "${item.name}"? Tindakan ini tidak bisa dibatalkan.`)) return;

  const { error } = await adminState.sb.from("menu_items").delete().eq("id", id);
  if (error) {
    showToast("Gagal menghapus menu: " + error.message, "error");
    return;
  }
  showToast("Menu dihapus.");
  await loadAllData();
}

/* ================= SUPABASE STORAGE IMAGE UPLOAD ================= */
async function uploadImageToStorage(fileInputId, targetUrlInputId, folder) {
  const fileInput = document.getElementById(fileInputId);
  const file = fileInput?.files?.[0];
  if (!file) {
    showToast("Pilih file gambar terlebih dahulu.", "error");
    return;
  }

  const bucket = (window.SANNA_SUPABASE_CONFIG && window.SANNA_SUPABASE_CONFIG.storageBucket) || "sanna-media";
  const ext = (file.name.split(".").pop() || "jpg").toLowerCase();
  const path = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;

  try {
    showToast("Mengupload gambar...", "success");
    const { error } = await adminState.sb.storage.from(bucket).upload(path, file, {
      cacheControl: "3600",
      upsert: false,
    });
    if (error) throw error;

    const { data } = adminState.sb.storage.from(bucket).getPublicUrl(path);
    document.getElementById(targetUrlInputId).value = data.publicUrl;
    fileInput.value = "";
    showToast("Foto berhasil diupload!");
  } catch (err) {
    showToast("Upload gagal: " + err.message, "error");
  }
}

/* ================= WEDDING INQUIRIES ================= */
function renderWeddingCards() {
  const wrap = document.getElementById("weddingCardsWrap");
  const filter = adminState.weddingStatusFilter;
  const list =
    filter === "all"
      ? adminState.weddingInquiries
      : adminState.weddingInquiries.filter((w) => w.status === filter);

  if (list.length === 0) {
    wrap.innerHTML = `<div class="empty-state full-span">Belum ada inquiry pada status ini.</div>`;
    return;
  }

  wrap.innerHTML = list
    .map((w) => {
      const drinks = Array.isArray(w.drinks) ? w.drinks.join(", ") : "-";
      const addons = Array.isArray(w.addons) && w.addons.length > 0 ? w.addons.join(", ") : "Tidak ada";
      const waPhone = normalizeWaPhone(w.customer_phone);
      const waReplyMsg = encodeURIComponent(
        `Halo Kak ${w.customer_name || ""}! Terima kasih sudah menghubungi Sanna Wedding Bar untuk rencana acara (${w.cups} Cups, ${w.event_date || "tanggal fleksibel"}). Kami bantu kirimkan pricelist resmi & detailnya ya!`
      );

      return `
        <article class="entity-card">
          <div class="entity-card-head">
            <div>
              <h4>${esc(w.customer_name || "Tamu Website")}</h4>
              <p class="muted-text">${esc(w.customer_phone || "No. WA belum diisi")} • ${formatDateTime(w.created_at)}</p>
            </div>
            <span class="badge badge-${esc(w.status)}">${esc(WEDDING_STATUS_LABELS[w.status] || w.status)}</span>
          </div>

          <div class="entity-meta">
            <div><span>Jumlah Cup</span><strong>${esc(w.cups)} Cups</strong></div>
            <div><span>Estimasi Awal</span><strong>${formatRupiah(w.estimated_total)}</strong></div>
            <div><span>Tanggal Acara</span><strong>${esc(w.event_date || "Belum ditentukan")}</strong></div>
            <div><span>Lokasi / Venue</span><strong>${esc(w.venue || "-")}</strong></div>
          </div>

          <div class="muted-text">
            <div><strong>Menu:</strong> ${esc(drinks)}</div>
            <div><strong>Add-ons:</strong> ${esc(addons)}</div>
          </div>

          <div class="inquiry-controls">
            <div class="inquiry-controls-row">
              <select class="select-input" data-wedding-status="${esc(w.id)}">
                ${Object.entries(WEDDING_STATUS_LABELS)
                  .map(
                    ([val, label]) =>
                      `<option value="${val}" ${w.status === val ? "selected" : ""}>${label}</option>`
                  )
                  .join("")}
              </select>
              <button type="button" class="btn btn-primary btn-sm" data-save-wedding="${esc(w.id)}">
                Simpan
              </button>
              ${
                waPhone
                  ? `<a href="https://wa.me/${waPhone}?text=${waReplyMsg}" target="_blank" rel="noopener" class="btn btn-outline btn-sm">Chat WA ↗</a>`
                  : ""
              }
              <button type="button" class="btn btn-ghost-danger btn-sm" data-delete-wedding="${esc(w.id)}">
                Hapus
              </button>
            </div>
            <input
              type="text"
              class="search-input"
              style="width:100%;min-width:0;"
              data-wedding-notes="${esc(w.id)}"
              value="${esc(w.admin_notes || "")}"
              placeholder="Catatan internal admin (misal: sudah kirim pricelist / DP masuk)..."
            />
          </div>
        </article>
      `;
    })
    .join("");

  wrap.querySelectorAll("[data-save-wedding]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const id = btn.getAttribute("data-save-wedding");
      const statusEl = wrap.querySelector(`[data-wedding-status="${id}"]`);
      const notesEl = wrap.querySelector(`[data-wedding-notes="${id}"]`);
      const { error } = await adminState.sb
        .from("wedding_inquiries")
        .update({
          status: statusEl.value,
          admin_notes: notesEl.value.trim(),
        })
        .eq("id", id);

      if (error) {
        showToast("Gagal memperbarui inquiry: " + error.message, "error");
        return;
      }
      showToast("Status & catatan inquiry diperbarui!");
      await loadAllData();
    });
  });

  wrap.querySelectorAll("[data-delete-wedding]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const id = btn.getAttribute("data-delete-wedding");
      if (!confirm("Hapus data inquiry wedding ini?")) return;
      const { error } = await adminState.sb.from("wedding_inquiries").delete().eq("id", id);
      if (error) {
        showToast("Gagal menghapus: " + error.message, "error");
        return;
      }
      showToast("Inquiry dihapus.");
      await loadAllData();
    });
  });
}

/* ================= COMMUNITY EVENTS ================= */
function renderCommunityList() {
  const wrap = document.getElementById("communityListWrap");
  if (adminState.communityEvents.length === 0) {
    wrap.innerHTML = `<div class="empty-state full-span">Belum ada event komunitas.</div>`;
    return;
  }

  wrap.innerHTML = adminState.communityEvents
    .map(
      (ev) => `
      <article class="entity-card">
        <div class="entity-card-head">
          <div>
            <h4>${esc(ev.title)}</h4>
            <p class="muted-text">${esc(ev.series)} • ${esc(ev.metric)} • ${esc(ev.htm)}</p>
          </div>
          <span class="badge ${ev.is_active !== false ? "badge-available" : "badge-soldout"}">
            ${ev.is_active !== false ? "Aktif" : "Disembunyikan"}
          </span>
        </div>
        <p class="muted-text">${esc(ev.desc_id || "")}</p>
        <div class="row-actions">
          <button type="button" class="btn btn-outline btn-sm" data-edit-comm="${esc(ev.id)}">Edit</button>
          <button type="button" class="btn btn-ghost-danger btn-sm" data-delete-comm="${esc(ev.id)}">Hapus</button>
        </div>
      </article>
    `
    )
    .join("");

  wrap.querySelectorAll("[data-edit-comm]").forEach((btn) => {
    btn.addEventListener("click", () => openCommunityForm(btn.getAttribute("data-edit-comm")));
  });
  wrap.querySelectorAll("[data-delete-comm]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const id = btn.getAttribute("data-delete-comm");
      if (!confirm("Hapus event komunitas ini?")) return;
      const { error } = await adminState.sb.from("community_events").delete().eq("id", id);
      if (error) {
        showToast("Gagal menghapus event: " + error.message, "error");
        return;
      }
      showToast("Event komunitas dihapus.");
      await loadAllData();
    });
  });
}

function openCommunityForm(id = null) {
  const form = document.getElementById("communityForm");
  form.reset();
  document.getElementById("commId").value = "";

  if (id) {
    const ev = adminState.communityEvents.find((c) => c.id === id);
    if (!ev) return;
    document.getElementById("communityModalTitle").textContent = "Edit Event Komunitas";
    document.getElementById("commId").value = ev.id;
    document.getElementById("commTitle").value = ev.title || "";
    document.getElementById("commSeries").value = ev.series || "";
    document.getElementById("commCategoryId").value = ev.category_id || "";
    document.getElementById("commCategoryEn").value = ev.category_en || "";
    document.getElementById("commMetric").value = ev.metric || "";
    document.getElementById("commHtm").value = ev.htm || "";
    document.getElementById("commTheme").value = ev.theme || "run";
    document.getElementById("commSortOrder").value = ev.sort_order ?? 1;
    document.getElementById("commDescId").value = ev.desc_id || "";
    document.getElementById("commDescEn").value = ev.desc_en || "";
    document.getElementById("commHighlightsId").value = Array.isArray(ev.highlights_id)
      ? ev.highlights_id.join("\n")
      : "";
    document.getElementById("commImageUrl").value = ev.image_url || "";
    document.getElementById("commActive").checked = ev.is_active !== false;
  } else {
    document.getElementById("communityModalTitle").textContent = "Tambah Event Komunitas";
    document.getElementById("commActive").checked = true;
    document.getElementById("commSortOrder").value = adminState.communityEvents.length + 1;
  }

  openModal("communityModal");
}

async function saveCommunityForm(e) {
  e.preventDefault();
  const id = document.getElementById("commId").value.trim();
  const title = document.getElementById("commTitle").value.trim();
  const highlights = document
    .getElementById("commHighlightsId")
    .value.split("\n")
    .map((s) => s.trim())
    .filter(Boolean);

  const payload = {
    title,
    series: document.getElementById("commSeries").value.trim() || "VOL. 01",
    category_id: document.getElementById("commCategoryId").value.trim() || "Komunitas Sanna",
    category_en: document.getElementById("commCategoryEn").value.trim() || "Sanna Community",
    metric: document.getElementById("commMetric").value.trim(),
    htm: document.getElementById("commHtm").value.trim() || "Open Community",
    theme: document.getElementById("commTheme").value,
    sort_order: Number(document.getElementById("commSortOrder").value) || 0,
    desc_id: document.getElementById("commDescId").value.trim(),
    desc_en: document.getElementById("commDescEn").value.trim(),
    highlights_id: highlights,
    highlights_en: highlights,
    image_url: document.getElementById("commImageUrl").value.trim(),
    is_active: document.getElementById("commActive").checked,
  };

  try {
    if (id) {
      const { error } = await adminState.sb.from("community_events").update(payload).eq("id", id);
      if (error) throw error;
      showToast("Event komunitas diperbarui!");
    } else {
      payload.slug = `${slugify(title)}-${Date.now().toString(36).slice(-4)}`;
      const { error } = await adminState.sb.from("community_events").insert([payload]);
      if (error) throw error;
      showToast("Event komunitas ditambahkan!");
    }
    closeModal("communityModal");
    await loadAllData();
  } catch (err) {
    showToast("Gagal menyimpan event: " + err.message, "error");
  }
}

/* ================= SETTINGS & OUTLETS ================= */
function renderSettingsForm() {
  const s = adminState.settings;
  if (!s) return;
  document.getElementById("setBrandName").value = s.brand_name || "";
  document.getElementById("setIgHandle").value = s.instagram_handle || "";
  document.getElementById("setWaNumber").value = s.whatsapp_number || "";
  document.getElementById("setWeddingWaNumber").value = s.wedding_whatsapp_number || "";
  document.getElementById("setOpenHour").value = s.open_hour_wib ?? 8;
  document.getElementById("setCloseHour").value = s.close_hour_wib ?? 24;
  document.getElementById("setIgUrl").value = s.instagram_url || "";
  document.getElementById("setThreadsUrl").value = s.threads_url || "";
}

async function saveSettingsForm(e) {
  e.preventDefault();
  const payload = {
    id: 1,
    brand_name: document.getElementById("setBrandName").value.trim(),
    instagram_handle: document.getElementById("setIgHandle").value.trim(),
    whatsapp_number: document.getElementById("setWaNumber").value.trim().replace(/\D/g, ""),
    wedding_whatsapp_number: document.getElementById("setWeddingWaNumber").value.trim().replace(/\D/g, ""),
    open_hour_wib: Number(document.getElementById("setOpenHour").value),
    close_hour_wib: Number(document.getElementById("setCloseHour").value),
    instagram_url: document.getElementById("setIgUrl").value.trim(),
    threads_url: document.getElementById("setThreadsUrl").value.trim(),
  };

  const { error } = await adminState.sb.from("site_settings").upsert(payload);
  if (error) {
    showToast("Gagal menyimpan pengaturan: " + error.message, "error");
    return;
  }
  showToast("Pengaturan situs berhasil disimpan!");
  await loadAllData();
}

function renderOutletsList() {
  const wrap = document.getElementById("outletsListWrap");
  if (adminState.outlets.length === 0) {
    wrap.innerHTML = `<div class="empty-state full-span">Belum ada data outlet.</div>`;
    return;
  }

  wrap.innerHTML = adminState.outlets
    .map(
      (o) => `
      <article class="entity-card">
        <div class="entity-card-head">
          <div>
            <h4>${esc(o.name_id)}</h4>
            <p class="muted-text">${esc(o.code)} • ${esc(o.hours)}</p>
          </div>
          <button type="button" class="btn btn-outline btn-sm" data-edit-outlet="${esc(o.id)}">Edit</button>
        </div>
        <p class="muted-text">${esc(o.address)}</p>
      </article>
    `
    )
    .join("");

  wrap.querySelectorAll("[data-edit-outlet]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-edit-outlet");
      const o = adminState.outlets.find((item) => item.id === id);
      if (!o) return;
      document.getElementById("outletModalTitle").textContent = `Edit ${o.name_id}`;
      document.getElementById("outletId").value = o.id;
      document.getElementById("outletNameId").value = o.name_id || "";
      document.getElementById("outletHours").value = o.hours || "";
      document.getElementById("outletAddress").value = o.address || "";
      document.getElementById("outletLandmarkId").value = o.landmark_id || "";
      document.getElementById("outletMapsUrl").value = o.maps_url || "";
      openModal("outletModal");
    });
  });
}

async function saveOutletForm(e) {
  e.preventDefault();
  const id = document.getElementById("outletId").value.trim();
  const payload = {
    name_id: document.getElementById("outletNameId").value.trim(),
    hours: document.getElementById("outletHours").value.trim(),
    address: document.getElementById("outletAddress").value.trim(),
    landmark_id: document.getElementById("outletLandmarkId").value.trim(),
    maps_url: document.getElementById("outletMapsUrl").value.trim(),
  };

  const { error } = await adminState.sb.from("outlets").update(payload).eq("id", id);
  if (error) {
    showToast("Gagal memperbarui outlet: " + error.message, "error");
    return;
  }
  closeModal("outletModal");
  showToast("Info outlet berhasil diperbarui!");
  await loadAllData();
}

/* ================= EVENT BINDINGS & INIT ================= */
function bindUIEvents() {
  // Navigation
  document.querySelectorAll(".nav-item[data-section]").forEach((btn) => {
    btn.addEventListener("click", () => switchSection(btn.getAttribute("data-section")));
  });
  document.querySelectorAll("[data-goto-section]").forEach((btn) => {
    btn.addEventListener("click", () => switchSection(btn.getAttribute("data-goto-section")));
  });

  // Sidebar toggle (desktop collapse & mobile drawer) + Theme toggle
  document.getElementById("sidebarToggleBtn")?.addEventListener("click", toggleSidebar);
  document.getElementById("sidebarBackdrop")?.addEventListener("click", closeMobileSidebar);
  document.getElementById("themeToggleBtn")?.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    applyAdminTheme(current === "dark" ? "light" : "dark");
  });

  // Close modals
  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", () => closeModal(btn.getAttribute("data-close-modal")));
  });

  // Refresh & Logout
  document.getElementById("refreshAllBtn")?.addEventListener("click", async () => {
    await loadAllData();
    showToast("Data terbaru dimuat!");
  });

  document.getElementById("logoutBtn")?.addEventListener("click", async () => {
    if (adminState.sb) await adminState.sb.auth.signOut();
    showLoginScreen();
  });

  // Menu filters & form
  document.getElementById("menuSearchInput")?.addEventListener("input", (e) => {
    adminState.menuSearch = e.target.value;
    renderMenuTable();
  });
  document.getElementById("menuCategoryFilter")?.addEventListener("change", (e) => {
    adminState.menuCategory = e.target.value;
    renderMenuTable();
  });
  document.getElementById("addMenuBtn")?.addEventListener("click", () => openMenuForm(null));
  document.getElementById("menuForm")?.addEventListener("submit", saveMenuForm);
  document.getElementById("uploadMenuImageBtn")?.addEventListener("click", () => {
    uploadImageToStorage("menuImageFile", "menuImageUrl", "menu");
  });

  // Wedding filters
  document.querySelectorAll("#weddingStatusFilters [data-status]").forEach((btn) => {
    btn.addEventListener("click", () => {
      adminState.weddingStatusFilter = btn.getAttribute("data-status");
      document.querySelectorAll("#weddingStatusFilters [data-status]").forEach((b) => {
        b.classList.toggle("is-active", b === btn);
      });
      renderWeddingCards();
    });
  });

  // Community form
  document.getElementById("addCommunityBtn")?.addEventListener("click", () => openCommunityForm(null));
  document.getElementById("communityForm")?.addEventListener("submit", saveCommunityForm);
  document.getElementById("uploadCommImageBtn")?.addEventListener("click", () => {
    uploadImageToStorage("commImageFile", "commImageUrl", "community");
  });

  // Settings & Outlet forms
  document.getElementById("settingsForm")?.addEventListener("submit", saveSettingsForm);
  document.getElementById("outletForm")?.addEventListener("submit", saveOutletForm);

  // Login form
  document.getElementById("loginForm")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const errEl = document.getElementById("loginError");
    errEl.hidden = true;

    if (!adminState.sb) {
      errEl.textContent = "Isi dulu URL & Anon Key Supabase di file supabase-config.js.";
      errEl.hidden = false;
      return;
    }

    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value;
    const submitBtn = document.getElementById("loginSubmitBtn");
    submitBtn.disabled = true;
    submitBtn.textContent = "Memeriksa...";

    try {
      const { data, error } = await adminState.sb.auth.signInWithPassword({ email, password });
      if (error) throw error;
      showDashboard(data.user);
      await loadAllData();
    } catch (err) {
      errEl.textContent = err.message || "Email atau password salah.";
      errEl.hidden = false;
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = "Masuk ke Dasbor";
    }
  });
}

document.addEventListener("DOMContentLoaded", async () => {
  initAdminPreferences();
  bindUIEvents();

  if (!window.isSannaSupabaseConfigured || !window.isSannaSupabaseConfigured()) {
    document.getElementById("setupNotice").hidden = false;
    showLoginScreen();
    return;
  }

  adminState.sb = window.getSannaSupabase();
  if (!adminState.sb) {
    document.getElementById("setupNotice").hidden = false;
    showLoginScreen();
    return;
  }

  const { data } = await adminState.sb.auth.getSession();
  if (data?.session?.user) {
    showDashboard(data.session.user);
    await loadAllData();
  } else {
    showLoginScreen();
  }
});
