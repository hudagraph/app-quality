(function () {
  "use strict";

  const INITIAL_PRODUCTS = [
    { id: 1, name: "Kopi Arabika Gayo 250g", price: 85000, category: "Minuman" },
    { id: 2, name: "Template Notion Finance", price: 49000, category: "Digital" },
    { id: 3, name: "Stand Laptop Aluminium", price: 145000, category: "Aksesoris" }
  ];

  const SCALE_PRODUCTS = Array.from({ length: 45 }, function (_, index) {
    const categories = ["Minuman", "Digital", "Aksesoris"];
    return {
      id: index + 1,
      name: "Produk Katalog #" + String(index + 1).padStart(2, "0"),
      price: 35000 + (index % 8) * 15000,
      category: categories[index % categories.length]
    };
  });

  const CODE_DIFFS = {
    arch: {
      badSubtitle: "Query DB dicampur di komponen UI, tanpa index, ada console.log",
      badCode: [
        "// src/pages/ProductsPage.tsx",
        "export default async function ProductsPage() {",
        "  // ❌ Query SQL langsung di komponen UI",
        "  const res = await db.query('SELECT * FROM tblProd');",
        "  console.log('DEBUG DATA:', res); // ❌ Lupa dihapus",
        "",
        "  return <ProductList items={res.rows} />;",
        "}",
        "",
        "-- ❌ Tidak 3NF, camelCase campur, tanpa INDEX FK",
        "CREATE TABLE tblProd (",
        "  id SERIAL PRIMARY KEY,",
        "  prodNm TEXT,",
        "  catName TEXT,",
        "  userId INT",
        ");"
      ].join("\n"),
      badNotes: [
        "UI, logika bisnis, dan akses DB tercampur dalam 1 file.",
        "Penamaan tidak konsisten (tblProd, prodNm), kategori tidak dinormalisasi (bukan 3NF).",
        "Tidak ada INDEX pada userId dan tidak ada file .env.example."
      ],
      goodSubtitle: "UI → Service → Repository, DB 3NF snake_case + Index wajib",
      goodCode: [
        "// UI -> Service -> Repository (Separation of Concerns)",
        "// src/repositories/product_repository.js",
        "export async function findPaginatedProducts({ limit, offset }) {",
        "  return db.query(",
        "    `SELECT p.id, p.name, p.price_idr, c.name AS category",
        "     FROM products p",
        "     JOIN categories c ON c.id = p.category_id",
        "     ORDER BY p.created_at DESC LIMIT $1 OFFSET $2`,",
        "    [limit, offset]",
        "  );",
        "}",
        "",
        "-- ✅ 3NF, snake_case, Foreign Key + INDEX wajib",
        "CREATE TABLE products (",
        "  id BIGSERIAL PRIMARY KEY,",
        "  category_id BIGINT NOT NULL REFERENCES categories(id),",
        "  user_id BIGINT NOT NULL REFERENCES users(id),",
        "  name VARCHAR(120) NOT NULL,",
        "  price_idr INTEGER NOT NULL CHECK (price_idr > 0),",
        "  created_at TIMESTAMPTZ DEFAULT NOW()",
        ");",
        "CREATE INDEX idx_products_category_id ON products(category_id);",
        "CREATE INDEX idx_products_user_id ON products(user_id);"
      ].join("\n"),
      goodNotes: [
        "Lapisan UI, Service, dan Repository terpisah tegas sehingga mudah dites.",
        "Skema database 3NF dengan penamaan snake_case & INDEX pada seluruh Foreign Key.",
        "Zero console.log / dead code, plus wajib menyertakan .env.example."
      ]
    },
    perf: {
      badSubtitle: "Muat semua baris sekaligus, N+1 query, gambar PNG tanpa lazy load",
      badCode: [
        "// GET /api/products",
        "app.get('/api/products', async (req, res) => {",
        "  // ❌ Return ribuan data sekaligus tanpa LIMIT",
        "  const products = await db.query('SELECT * FROM products');",
        "",
        "  // ❌ N+1 Query: query kategori berulang di dalam loop!",
        "  for (const item of products.rows) {",
        "    item.category = await db.query(",
        "      'SELECT name FROM categories WHERE id = ' + item.category_id",
        "    );",
        "  }",
        "  res.json(products.rows);",
        "});",
        "",
        "<!-- ❌ Gambar mentah 2.4MB tanpa lazy loading -->",
        "<img src=\"/uploads/kopi-raw.png\" />"
      ].join("\n"),
      badNotes: [
        "Mengambil 45+ baris sekaligus tanpa paginasi bikin payload bengkak.",
        "N+1 Query: 1 query produk + 45 query kategori = 46 round-trip DB.",
        "Web Vitals jeblok: LCP 4.8s, CLS 0.28, INP 420ms."
      ],
      goodSubtitle: "Paginasi > 20 item, 1 JOIN Query, WebP + lazy loading & Caching",
      goodCode: [
        "// GET /api/products?page=1&limit=10",
        "app.get('/api/products', async (req, res) => {",
        "  const limit = Math.min(Number(req.query.limit) || 10, 20);",
        "  const page = Math.max(Number(req.query.page) || 1, 1);",
        "  const offset = (page - 1) * limit;",
        "",
        "  // ✅ 1 JOIN query (Anti N+1) + Paginasi wajib",
        "  const items = await productService.list({ limit, offset });",
        "  res.set('Cache-Control', 'public, max-age=60');",
        "  res.json({ data: items, page, limit });",
        "});",
        "",
        "<!-- ✅ Format WebP, dimensi eksplisit (anti CLS), lazy load -->",
        "<img src=\"/assets/kopi.webp\" width=\"48\" height=\"48\" loading=\"lazy\" alt=\"Kopi Arabika\" />"
      ].join("\n"),
      goodNotes: [
        "Paginasi membatasi response maksimal 10-20 item per halaman.",
        "Anti N+1 Query via JOIN + HTTP Cache-Control untuk data semi-statis.",
        "Core Web Vitals hijau: LCP 1.2s (< 2.5s), CLS 0.02 (< 0.1), INP 65ms (< 200ms)."
      ]
    },
    sec: {
      badSubtitle: "Hardcoded API key, JWT di localStorage, rawan SQL Injection & XSS",
      badCode: [
        "// ❌ Hardcoded secret di repositori",
        "const PAYMENT_SECRET = 'sk_live_9988776655rahasia';",
        "",
        "// ❌ Token auth di localStorage (rawan dicuri XSS!)",
        "localStorage.setItem('auth_token', data.jwt);",
        "",
        "// ❌ Tidak ada validasi backend & rawan SQL Injection",
        "app.post('/api/products', async (req, res) => {",
        "  const { name, price } = req.body;",
        "  await db.query(",
        "    `INSERT INTO products (name, price) VALUES ('${name}', ${price})`",
        "  );",
        "  res.send('ok');",
        "});"
      ].join("\n"),
      badNotes: [
        "Secret key langsung bocor jika repo dipush ke GitHub.",
        "Token di localStorage dapat dibaca oleh JavaScript berbahaya (XSS).",
        "Input user langsung ditempel ke string SQL (celah SQL Injection)."
      ],
      goodSubtitle: "Env var, Cookie HttpOnly/Secure, Parameterized Query, RBAC & Retry",
      goodCode: [
        "// ✅ Kredensial via environment variable + .env.example",
        "const paymentSecret = process.env.PAYMENT_SECRET_KEY;",
        "",
        "// ✅ Session cookie aman (tidak bisa diakses JS / XSS)",
        "res.cookie('session_id', token, {",
        "  httpOnly: true, secure: true, sameSite: 'strict'",
        "});",
        "",
        "// ✅ Validasi berlapis + RBAC + Parameterized Query + Timeout",
        "app.post('/api/products', requireRole('admin'), async (req, res) => {",
        "  const parsed = productSchema.safeParse(req.body);",
        "  if (!parsed.success) return res.status(400).json({ error: 'Input tidak valid' });",
        "  const created = await productService.create(parsed.data, { timeoutMs: 5000 });",
        "  res.status(201).json({ data: created });",
        "});"
      ].join("\n"),
      goodNotes: [
        "AI memberi peringatan proaktif saat user meminta token disimpan di localStorage.",
        "Validasi input berjalan di client (UX) dan server (keamanan), bebas XSS/SQLi.",
        "Dilengkapi RBAC, timeout 5 detik, retry, serta fallback UI saat offline."
      ]
    }
  };

  const QA_TEST_CASES = [
    {
      name: "Happy Path: Tambah produk valid & tampilkan toast konfirmasi",
      beforePass: true,
      afterPass: true
    },
    {
      name: "Negative Test: Cegah double-submit saat loading lambat (> 300ms)",
      beforePass: false,
      afterPass: true
    },
    {
      name: "Negative Test: Blokir payload XSS (<img onerror=...>) & harga negatif",
      beforePass: false,
      afterPass: true
    },
    {
      name: "Negative Test: Fallback UI ramah + tombol Coba Lagi saat offline/error",
      beforePass: false,
      afterPass: true
    },
    {
      name: "Performa & DB: Paginasi list > 20 item tanpa N+1 query",
      beforePass: false,
      afterPass: true
    },
    {
      name: "Aksesibilitas & Mobile: Kontras >= 4.5:1 & bebas overflow di 375px",
      beforePass: false,
      afterPass: true
    }
  ];

  const GO_LIVE_CHECKLIST = [
    { no: 1, cat: "UI/UX", text: "Seluruh aksi utama memiliki 4 Feedback States (Loading, Success, Error, Empty).", before: false, beforeNote: "Hanya happy path; tanpa spinner, error mentah, empty blank.", afterNote: "Skeleton/spinner, toast sukses, error retry, empty CTA." },
    { no: 2, cat: "UI/UX", text: "Kontras warna teks memenuhi standar minimal WCAG 2.1 AA (4.5:1).", before: false, beforeNote: "Label & tombol pakai warna pucat (#94a3b8 / #93c5fd).", afterNote: "Seluruh teks & tombol >= 4.5:1." },
    { no: 3, cat: "UI/UX", text: "Layout responsif dan dapat diakses baik di mobile (< 768px) & desktop.", before: false, beforeNote: "Tabel melebar (overflow) di layar 375px.", afterNote: "Card 1 kolom adaptif & touch target >= 44x44px." },
    { no: 4, cat: "Arsitektur", text: "Kode telah dipisah sesuai fungsi (UI, Business Logic, Data Access).", before: false, beforeNote: "Query SQL ditulis langsung di file komponen UI.", afterNote: "Terpisah: UI -> Service -> Repository." },
    { no: 5, cat: "Database", text: "Kolom Foreign Key dan kolom pencarian utama telah diberi Index.", before: false, beforeNote: "Tanpa INDEX dan belum dinormalisasi 3NF.", afterNote: "Skema 3NF snake_case + INDEX pada seluruh FK." },
    { no: 6, cat: "Kebersihan", text: "Seluruh debug statement (console.log) dan kode usang dibersihkan.", before: false, beforeNote: "Masih ada console.log debug di production path.", afterNote: "0 console.log & 0 dead code." },
    { no: 7, cat: "Keamanan", text: "Tidak ada API Key, secret, atau token hardcoded (menggunakan .env).", before: false, beforeNote: "PAYMENT_SECRET hardcoded + tanpa .env.example.", afterNote: "Pakai process.env + .env.example tersedia." },
    { no: 8, cat: "Keamanan", text: "Input pengguna divalidasi & disanitasi di sisi backend (anti XSS/SQLi).", before: false, beforeNote: "String SQL ditempel langsung, input negatif lolos.", afterNote: "Validasi client+server & parameterized query." },
    { no: 9, cat: "Keamanan", text: "Kontrol akses berbasis peran (RBAC/RLS) berfungsi sesuai kewenangan.", before: false, beforeNote: "Endpoint POST terbuka tanpa pengecekan role.", afterNote: "Middleware requireRole('admin') & cookie HttpOnly." },
    { no: 10, cat: "Performa", text: "Gambar dikompresi ke format WebP/AVIF dan media di-lazy load.", before: false, beforeNote: "Gambar mentah .png 2.4MB tanpa lazy loading.", afterNote: "Format .webp ringan + loading=\"lazy\"." },
    { no: 11, cat: "Performa", text: "API dengan data > 20 baris telah menggunakan sistem paginasi.", before: false, beforeNote: "Render 45 baris sekaligus dalam 1 payload.", afterNote: "Paginasi 10 item/halaman + 1 JOIN query." },
    { no: 12, cat: "Performa", text: "Metrik Google Web Vitals memenuhi standar (LCP < 2.5s, CLS < 0.1).", before: false, beforeNote: "LCP 4.8s & CLS 0.28 saat data > 20 item.", afterNote: "LCP 1.2s, CLS 0.02, INP 65ms." },
    { no: 13, cat: "QA", text: "Pengujian skenario utama (Happy Path) berhasil tanpa kendala.", before: true, beforeNote: "Alur tambah data normal bisa berjalan.", afterNote: "Alur normal + feedback state terverifikasi." },
    { no: 14, cat: "QA", text: "Pengujian skenario negatif (Negative Testing) ditangani dengan baik.", before: false, beforeNote: "Double-submit, offline, & XSS gagal ditangani.", afterNote: "Seluruh skenario negatif aman & informatif." },
    { no: 15, cat: "Operasional", text: "Logging & monitoring kesalahan (mis. Sentry) terhubung di produksi.", before: false, beforeNote: "Tanpa backup terjadwal & error tracking.", afterNote: "Auto-backup DB harian + Sentry aktif." }
  ];

  // Application State
  const state = {
    mode: "before", // "before" | "after"
    scenario: "normal", // "normal" | "loading" | "error" | "empty" | "scale" | "xss"
    mobileFrame: false,
    activeDiffTab: "arch",
    qaRan: false,
    isSubmitting: false,
    loadingTimer: null,
    currentPage: 1,
    pageSize: 10,
    products: INITIAL_PRODUCTS.slice(),
    toastMessage: "",
    xssBreachSimulated: false
  };

  // DOM References
  const el = {
    btnBefore: document.getElementById("btn-mode-before"),
    btnAfter: document.getElementById("btn-mode-after"),
    liveScoreValue: document.getElementById("live-score-value"),
    scenarioBtns: Array.from(document.querySelectorAll(".scenario-btn[data-scenario]")),
    btnToggleMobile: document.getElementById("btn-toggle-mobile"),
    simApp: document.getElementById("sim-app"),
    simAuthBadge: document.getElementById("sim-auth-badge"),
    vitalLcp: document.getElementById("vital-lcp"),
    vitalCls: document.getElementById("vital-cls"),
    vitalInp: document.getElementById("vital-inp"),
    vitalQueries: document.getElementById("vital-queries"),
    simBannerArea: document.getElementById("sim-banner-area"),
    simToastArea: document.getElementById("sim-toast-area"),
    form: document.getElementById("sim-product-form"),
    inputName: document.getElementById("input-product-name"),
    inputPrice: document.getElementById("input-product-price"),
    inputCategory: document.getElementById("input-product-category"),
    errName: document.getElementById("error-product-name"),
    errPrice: document.getElementById("error-product-price"),
    btnSubmit: document.getElementById("btn-sim-submit"),
    submitHint: document.getElementById("sim-submit-hint"),
    totalCount: document.getElementById("sim-total-count"),
    assetBadge: document.getElementById("sim-asset-badge"),
    listContainer: document.getElementById("sim-list-container"),
    pagination: document.getElementById("sim-pagination"),
    btnPrev: document.getElementById("btn-page-prev"),
    btnNext: document.getElementById("btn-page-next"),
    pageInfo: document.getElementById("sim-page-info"),
    diagnosticBox: document.getElementById("diagnostic-box"),
    diagnosticTitle: document.getElementById("diagnostic-title"),
    diagnosticList: document.getElementById("diagnostic-list"),
    tabBtns: Array.from(document.querySelectorAll(".tab-btn")),
    diffBadSubtitle: document.getElementById("diff-bad-subtitle"),
    diffBadCode: document.getElementById("diff-bad-code"),
    diffBadNotes: document.getElementById("diff-bad-notes"),
    diffGoodSubtitle: document.getElementById("diff-good-subtitle"),
    diffGoodCode: document.getElementById("diff-good-code"),
    diffGoodNotes: document.getElementById("diff-good-notes"),
    btnRunQa: document.getElementById("btn-run-qa"),
    qaSummaryBadge: document.getElementById("qa-summary-badge"),
    qaTestList: document.getElementById("qa-test-list"),
    opsCards: document.getElementById("ops-cards"),
    checklistSummary: document.getElementById("checklist-status-summary"),
    checklistTbody: document.getElementById("checklist-tbody"),
    btnCopyCmd: document.getElementById("btn-copy-cmd"),
    installCmd: document.getElementById("install-cmd")
  };

  function formatRupiah(num) {
    return "Rp " + Number(num).toLocaleString("id-ID");
  }

  function clearChildren(node) {
    while (node.firstChild) {
      node.removeChild(node.firstChild);
    }
  }

  function createEl(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (typeof text === "string") node.textContent = text;
    return node;
  }

  function clearFieldErrors() {
    el.errName.hidden = true;
    el.errName.textContent = "";
    el.errPrice.hidden = true;
    el.errPrice.textContent = "";
  }

  function setMode(mode) {
    state.mode = mode;
    if (state.loadingTimer) {
      clearTimeout(state.loadingTimer);
      state.loadingTimer = null;
    }
    state.isSubmitting = false;
    state.toastMessage = "";
    clearFieldErrors();

    const isBefore = mode === "before";
    el.btnBefore.classList.toggle("is-before-active", isBefore);
    el.btnBefore.setAttribute("aria-pressed", String(isBefore));
    el.btnAfter.classList.toggle("is-after-active", !isBefore);
    el.btnAfter.setAttribute("aria-pressed", String(!isBefore));

    el.liveScoreValue.textContent = isBefore ? "1 / 15 Lolos" : "15 / 15 Siap Produksi";
    el.liveScoreValue.className = "score-value " + (isBefore ? "is-bad" : "is-good");

    el.simApp.classList.toggle("is-before", isBefore);
    el.simApp.classList.toggle("is-after", !isBefore);

    if (state.scenario === "xss") {
      runXssScenario();
    } else {
      renderAll();
    }
  }

  function setScenario(scenario) {
    state.scenario = scenario;
    if (state.loadingTimer) {
      clearTimeout(state.loadingTimer);
      state.loadingTimer = null;
    }
    state.isSubmitting = false;
    state.toastMessage = "";
    state.xssBreachSimulated = false;
    clearFieldErrors();

    el.scenarioBtns.forEach(function (btn) {
      btn.classList.toggle("is-active", btn.dataset.scenario === scenario);
    });

    if (scenario === "normal") {
      state.products = INITIAL_PRODUCTS.slice();
      state.currentPage = 1;
      el.inputName.value = "";
      el.inputPrice.value = "";
    } else if (scenario === "empty") {
      state.products = [];
      state.currentPage = 1;
    } else if (scenario === "scale") {
      state.products = SCALE_PRODUCTS.slice();
      state.currentPage = 1;
    } else if (scenario === "loading") {
      state.products = INITIAL_PRODUCTS.slice();
      el.inputName.value = "Matcha Ceremonial 100g";
      el.inputPrice.value = "120000";
    } else if (scenario === "xss") {
      state.products = INITIAL_PRODUCTS.slice();
      runXssScenario();
      return;
    }

    renderAll();
  }

  function runXssScenario() {
    el.inputName.value = "<img src=x onerror=alert('XSS')>";
    el.inputPrice.value = "-50000";
    clearFieldErrors();

    if (state.mode === "before") {
      state.xssBreachSimulated = true;
      state.products = INITIAL_PRODUCTS.concat([
        {
          id: Date.now(),
          name: "<img src=x onerror=alert('XSS')>",
          price: -50000,
          category: "Minuman"
        }
      ]);
    } else {
      state.xssBreachSimulated = false;
      state.products = INITIAL_PRODUCTS.slice();
      el.errName.textContent = "Diblokir: Karakter HTML/script (<, >) tidak diizinkan (Proteksi XSS Client + Server).";
      el.errName.hidden = false;
      el.errPrice.textContent = "Diblokir: Harga wajib lebih besar dari Rp 0.";
      el.errPrice.hidden = false;
    }

    renderAll();
  }

  function renderSimulatorTopbar() {
    const isBefore = state.mode === "before";
    const isScale = state.scenario === "scale";

    el.simAuthBadge.textContent = isBefore
      ? "Auth: localStorage (Rawan XSS)"
      : "Auth: Cookie HttpOnly + Secure + SameSite";

    if (isBefore) {
      el.vitalLcp.textContent = isScale ? "LCP: 4.8s" : "LCP: 3.1s";
      el.vitalCls.textContent = isScale ? "CLS: 0.28" : "CLS: 0.21";
      el.vitalInp.textContent = isScale ? "INP: 420ms" : "INP: 280ms";
      el.vitalQueries.textContent = isScale ? "DB: 46 Queries (N+1)" : "DB: 4 Queries (N+1)";
      [el.vitalLcp, el.vitalCls, el.vitalInp, el.vitalQueries].forEach(function (chip) {
        chip.className = "vital-chip is-bad";
      });
      el.assetBadge.textContent = "Gambar: raw .png (2.4MB)";
    } else {
      el.vitalLcp.textContent = "LCP: 1.2s";
      el.vitalCls.textContent = "CLS: 0.02";
      el.vitalInp.textContent = "INP: 65ms";
      el.vitalQueries.textContent = "DB: 1 JOIN Query";
      [el.vitalLcp, el.vitalCls, el.vitalInp, el.vitalQueries].forEach(function (chip) {
        chip.className = "vital-chip is-good";
      });
      el.assetBadge.textContent = "Gambar: .webp + loading=\"lazy\"";
    }
  }

  function renderBannersAndToasts() {
    const isBefore = state.mode === "before";
    clearChildren(el.simBannerArea);
    clearChildren(el.simToastArea);

    let hasBanner = false;

    if (!isBefore && state.scenario === "error") {
      hasBanner = true;
      const banner = createEl("div", "sim-banner is-warning");
      const text = createEl(
        "span",
        "",
        "Koneksi Offline / Server Sibuk: Perubahan Anda belum tersimpan. Periksa internet lalu coba lagi."
      );
      banner.appendChild(text);
      el.simBannerArea.appendChild(banner);
    }

    if (isBefore && state.xssBreachSimulated) {
      hasBanner = true;
      const breach = createEl("div", "sim-banner is-danger");
      const msg = createEl(
        "span",
        "",
        "[SIMULASI CELAH XSS & VALIDASI] Payload <img onerror=...> lolos masuk database & token di localStorage terekspos! Harga negatif (-50.000) juga ikut tersimpan."
      );
      breach.appendChild(msg);
      el.simBannerArea.appendChild(breach);
    }

    if (!isBefore && state.scenario === "xss") {
      hasBanner = true;
      const aiWarn = createEl("div", "sim-banner is-warning");
      const msg = createEl(
        "span",
        "",
        "Peringatan Proaktif AI: Input mengandung tag HTML berbahaya & nilai negatif. Ditolak oleh validasi berlapis (Client + Server) & sanitasi parameter."
      );
      aiWarn.appendChild(msg);
      el.simBannerArea.appendChild(aiWarn);
    }

    el.simBannerArea.hidden = !hasBanner;

    if (!isBefore && state.toastMessage) {
      const toast = createEl("div", "sim-toast", state.toastMessage);
      el.simToastArea.appendChild(toast);
    }
  }

  function renderFormState() {
    const isBefore = state.mode === "before";
    if (isBefore) {
      el.btnSubmit.disabled = false;
      el.btnSubmit.textContent = "Simpan Produk";
      el.submitHint.textContent = state.scenario === "loading"
        ? "Coba klik tombol Simpan berkali-kali — tombol tidak terkunci dan bikin data duplikat!"
        : "";
    } else {
      el.btnSubmit.disabled = state.isSubmitting;
      el.btnSubmit.textContent = state.isSubmitting ? "Menyimpan..." : "Simpan Produk";
      el.submitHint.textContent = state.scenario === "loading"
        ? "Klik Simpan: tombol otomatis terkunci (anti double-submit) & skeleton/toast aktif."
        : "Validasi aktif: nama aman dari HTML & harga harus > Rp 0.";
    }
  }

  function renderProductList() {
    const isBefore = state.mode === "before";
    clearChildren(el.listContainer);
    el.pagination.hidden = true;
    el.totalCount.textContent = String(state.products.length);

    // Loading state during submit (After shows skeleton)
    if (!isBefore && state.isSubmitting) {
      const skelWrap = createEl("div", "sim-skeleton-list");
      for (let i = 0; i < 3; i += 1) {
        skelWrap.appendChild(createEl("div", "sim-skeleton-item"));
      }
      el.listContainer.appendChild(skelWrap);
      return;
    }

    // Error / Offline scenario
    if (state.scenario === "error") {
      if (isBefore) {
        const raw = createEl(
          "pre",
          "sim-raw-error",
          "Uncaught TypeError: Cannot read properties of undefined (reading 'map')\n    at ProductTable (ProductsPage.tsx:42:18)\n    at fetchProducts (api.ts:19:9) -> ERR_CONNECTION_TIMED_OUT"
        );
        el.listContainer.appendChild(raw);
      } else {
        const errBox = createEl("div", "sim-state-box");
        errBox.appendChild(createEl("h4", "", "Gagal Memuat Daftar Produk"));
        errBox.appendChild(
          createEl("p", "", "Server tidak merespons dalam batas waktu 5 detik (timeout). Data Anda aman.")
        );
        const retryBtn = createEl("button", "btn btn-primary", "Coba Lagi");
        retryBtn.type = "button";
        retryBtn.addEventListener("click", function () {
          setScenario("normal");
          state.toastMessage = "Koneksi pulih! Daftar produk berhasil dimuat ulang.";
          renderBannersAndToasts();
        });
        errBox.appendChild(retryBtn);
        el.listContainer.appendChild(errBox);
      }
      return;
    }

    // Empty State
    if (state.products.length === 0) {
      if (isBefore) {
        const blank = createEl("div", "sim-blank-void");
        blank.setAttribute("aria-label", "Area kosong tanpa pesan");
        el.listContainer.appendChild(blank);
      } else {
        const emptyBox = createEl("div", "sim-state-box");
        emptyBox.appendChild(createEl("h4", "", "Belum Ada Produk di Katalog"));
        emptyBox.appendChild(
          createEl("p", "", "Mulai tambahkan produk pertamamu supaya muncul di toko dan bisa dicek stoknya.")
        );
        const ctaBtn = createEl("button", "btn btn-primary", "Tambah Produk Pertama");
        ctaBtn.type = "button";
        ctaBtn.addEventListener("click", function () {
          el.inputName.focus();
        });
        emptyBox.appendChild(ctaBtn);
        el.listContainer.appendChild(emptyBox);
      }
      return;
    }

    // Render Products: Before = legacy table without pagination; After = responsive cards + pagination (> 20 items)
    if (isBefore) {
      const table = createEl("table", "sim-legacy-table");
      const thead = createEl("thead");
      const headRow = createEl("tr");
      ["Foto", "Nama Produk", "Kategori", "Harga", "Aksi"].forEach(function (h) {
        headRow.appendChild(createEl("th", "", h));
      });
      thead.appendChild(headRow);
      table.appendChild(thead);

      const tbody = createEl("tbody");
      state.products.forEach(function (item) {
        const tr = createEl("tr");

        const tdImg = createEl("td");
        tdImg.appendChild(createEl("div", "sim-thumb sim-thumb-png", "PNG"));
        tr.appendChild(tdImg);

        // Safe textContent rendering (never execute actual XSS script in host browser)
        tr.appendChild(createEl("td", "", item.name));
        tr.appendChild(createEl("td", "", item.category));
        tr.appendChild(createEl("td", "", formatRupiah(item.price)));

        const tdAct = createEl("td");
        const delBtn = createEl("button", "sim-delete-btn", "Hapus");
        delBtn.type = "button";
        delBtn.addEventListener("click", function () {
          state.products = state.products.filter(function (p) { return p.id !== item.id; });
          renderProductList();
        });
        tdAct.appendChild(delBtn);
        tr.appendChild(tdAct);

        tbody.appendChild(tr);
      });
      table.appendChild(tbody);
      el.listContainer.appendChild(table);
      return;
    }

    // AFTER MODE: Pagination when > 20 items
    let displayItems = state.products;
    if (state.products.length > 20) {
      const totalPages = Math.ceil(state.products.length / state.pageSize);
      if (state.currentPage > totalPages) state.currentPage = totalPages;
      const start = (state.currentPage - 1) * state.pageSize;
      displayItems = state.products.slice(start, start + state.pageSize);

      el.pagination.hidden = false;
      el.pageInfo.textContent = "Halaman " + state.currentPage + " dari " + totalPages + " (" + state.pageSize + " item/hal)";
      el.btnPrev.disabled = state.currentPage <= 1;
      el.btnNext.disabled = state.currentPage >= totalPages;
    }

    const listWrap = createEl("div", "sim-clean-list");
    displayItems.forEach(function (item) {
      const card = createEl("div", "sim-product-item");
      const meta = createEl("div", "sim-product-meta");

      const thumb = createEl("div", "sim-thumb sim-thumb-webp", "WebP");
      thumb.setAttribute("title", "Compressed WebP + loading=\"lazy\"");
      meta.appendChild(thumb);

      const info = createEl("div");
      info.appendChild(createEl("p", "sim-product-name", item.name));
      info.appendChild(createEl("p", "sim-product-sub", item.category + " · " + formatRupiah(item.price)));
      meta.appendChild(info);

      card.appendChild(meta);

      const delBtn = createEl("button", "sim-action-btn-safe", "Hapus");
      delBtn.type = "button";
      delBtn.setAttribute("aria-label", "Hapus produk " + item.name);
      delBtn.addEventListener("click", function () {
        state.products = state.products.filter(function (p) { return p.id !== item.id; });
        state.toastMessage = "Produk \"" + item.name + "\" berhasil dihapus.";
        renderBannersAndToasts();
        renderProductList();
      });
      card.appendChild(delBtn);

      listWrap.appendChild(card);
    });
    el.listContainer.appendChild(listWrap);
  }

  function renderDiagnostic() {
    const isBefore = state.mode === "before";
    el.diagnosticBox.className = "diagnostic-box " + (isBefore ? "is-before" : "is-after");
    clearChildren(el.diagnosticList);

    const diagnostics = {
      normal: {
        beforeTitle: "Mode Before: Terlihat jalan, tapi melanggar UI, Aksesibilitas & Keamanan dasar",
        beforeItems: [
          "Label & tombol memakai warna pucat (kontras < 4.5:1, gagal WCAG 2.1 AA).",
          "Tombol mobile terlalu kecil (< 44x44px) & focus ring keyboard dimatikan.",
          "Auth token disimpan di localStorage dan gambar belum dikompresi ke WebP."
        ],
        afterTitle: "Mode After: Happy path rapi, aksesibel, aman, & siap skala produksi",
        afterItems: [
          "Kontras warna >= 4.5:1, spasi kelipatan 4/8px, dan seluruh tombol >= 44x44px.",
          "Sesi dikelola via cookie HttpOnly + Secure + SameSite=Strict.",
          "Aset gambar memakai WebP + lazy loading sehingga Web Vitals tetap hijau."
        ]
      },
      loading: {
        beforeTitle: "Mode Before: Tanpa Loading State & Rawan Double-Submit!",
        beforeItems: [
          "Tidak ada spinner atau skeleton saat proses async > 300ms.",
          "User yang tidak sabar bisa klik tombol Simpan 3x dan membuat 3 data duplikat di database."
        ],
        afterTitle: "Mode After: Loading State + Anti Double-Submit + Toast Konfirmasi",
        afterItems: [
          "Tombol langsung berubah ke state \"Menyimpan...\" dan terkunci (disabled).",
          "Skeleton screen muncul saat memuat dan diakhiri Success Toast yang jelas."
        ]
      },
      error: {
        beforeTitle: "Mode Before: Error Teknis Mentah Tanpa Jalan Keluar",
        beforeItems: [
          "Menampilkan stack trace TypeError mentah yang bikin user awam panik.",
          "Tidak ada deteksi offline, timeout, atau tombol retry."
        ],
        afterTitle: "Mode After: Ketahanan Offline, Timeout & Fallback UI Ramah User",
        afterItems: [
          "Banner offline memberi tahu status koneksi secara jelas.",
          "Pesan error ramah user dilengkapi tombol \"Coba Lagi\" untuk pemulihan instan."
        ]
      },
      empty: {
        beforeTitle: "Mode Before: Layar Kosong Melompong (Dead End)",
        beforeItems: [
          "User baru tidak tahu apakah aplikasi sedang rusak atau memang belum ada data."
        ],
        afterTitle: "Mode After: Empty State Informatif + Call To Action",
        afterItems: [
          "Menjelaskan kondisi kosong dan menyediakan tombol \"Tambah Produk Pertama\" yang langsung memfokuskan form."
        ]
      },
      scale: {
        beforeTitle: "Mode Before: 45 Baris Dirender Sekaligus + N+1 Query (LCP 4.8s)",
        beforeItems: [
          "API tidak memakai paginasi untuk list > 20 item dan melakukan 46 query DB (N+1).",
          "Payload gambar PNG mentah membuat LCP melonjak ke 4.8 detik."
        ],
        afterTitle: "Mode After: Paginasi Wajib (> 20 item) + 1 JOIN Query (LCP 1.2s)",
        afterItems: [
          "Otomatis membagi 45 produk menjadi 10 item/halaman dengan kontrol halaman yang aksesibel.",
          "Backend cukup menjalankan 1 JOIN query berindeks + WebP lazy loading."
        ]
      },
      xss: {
        beforeTitle: "Mode Before: Celah XSS & Validasi Input Jebol!",
        beforeItems: [
          "Tag HTML/script dan harga negatif (-50.000) lolos masuk tanpa validasi backend.",
          "Karena token disimpan di localStorage, serangan XSS dapat mencuri sesi user."
        ],
        afterTitle: "Mode After: Validasi Berlapis + Sanitasi + Peringatan Proaktif AI",
        afterItems: [
          "Input berbahaya dan angka negatif langsung ditolak di client & server.",
          "Cookie HttpOnly memastikan JavaScript tidak dapat membaca token sesi."
        ]
      }
    };

    const current = diagnostics[state.scenario];
    el.diagnosticTitle.textContent = isBefore ? current.beforeTitle : current.afterTitle;
    const list = isBefore ? current.beforeItems : current.afterItems;
    list.forEach(function (item) {
      el.diagnosticList.appendChild(createEl("li", "", item));
    });
  }

  function renderCodeDiff() {
    const diff = CODE_DIFFS[state.activeDiffTab];
    el.diffBadSubtitle.textContent = diff.badSubtitle;
    el.diffBadCode.textContent = diff.badCode;
    clearChildren(el.diffBadNotes);
    diff.badNotes.forEach(function (note) {
      el.diffBadNotes.appendChild(createEl("li", "", note));
    });

    el.diffGoodSubtitle.textContent = diff.goodSubtitle;
    el.diffGoodCode.textContent = diff.goodCode;
    clearChildren(el.diffGoodNotes);
    diff.goodNotes.forEach(function (note) {
      el.diffGoodNotes.appendChild(createEl("li", "", note));
    });
  }

  function renderQaAndOps() {
    const isBefore = state.mode === "before";
    clearChildren(el.qaTestList);

    let passCount = 0;
    QA_TEST_CASES.forEach(function (tc) {
      const passed = isBefore ? tc.beforePass : tc.afterPass;
      if (passed) passCount += 1;

      const li = createEl("li", "qa-test-item");
      li.appendChild(createEl("span", "", tc.name));

      const badge = createEl(
        "span",
        "qa-badge " + (state.qaRan ? (passed ? "is-pass" : "is-fail") : "is-fail"),
        state.qaRan ? (passed ? "LOLOS" : "GAGAL") : "MENUNGGU"
      );
      if (!state.qaRan) {
        badge.style.background = "#e2e8f0";
        badge.style.color = "#334155";
        badge.style.borderColor = "#cbd5e1";
      }
      li.appendChild(badge);
      el.qaTestList.appendChild(li);
    });

    if (!state.qaRan) {
      el.qaSummaryBadge.textContent = "Klik \"Jalankan Audit QA\"";
      el.qaSummaryBadge.className = "score-value";
    } else {
      el.qaSummaryBadge.textContent = passCount + " / " + QA_TEST_CASES.length + (isBefore ? " Lolos (Gagal Rilis)" : " Lolos (Siap Rilis)");
      el.qaSummaryBadge.className = "score-value " + (isBefore ? "is-bad" : "is-good");
    }

    clearChildren(el.opsCards);
    const opsItems = isBefore
      ? [
          { title: "Backup Database: Tidak Ada", desc: "Migrasi skema langsung ke produksi tanpa snapshot backup." },
          { title: "Error Monitoring: Tidak Terpasang", desc: "Bug di produksi baru ketahuan setelah user komplain di media sosial." }
        ]
      : [
          { title: "Backup Database: Aktif Otomatis", desc: "Snapshot skema & data harian wajib sebelum rilis skala besar." },
          { title: "Error Monitoring: Sentry Terhubung", desc: "Setiap error produksi tercatat otomatis lengkap dengan stack trace & alert." }
        ];

    opsItems.forEach(function (op) {
      const card = createEl("div", "ops-card");
      card.appendChild(createEl("strong", "", op.title));
      card.appendChild(createEl("p", "", op.desc));
      el.opsCards.appendChild(card);
    });
  }

  function renderChecklist() {
    const isBefore = state.mode === "before";
    clearChildren(el.checklistTbody);

    let passTotal = 0;
    GO_LIVE_CHECKLIST.forEach(function (row) {
      const pass = isBefore ? row.before : true;
      if (pass) passTotal += 1;

      const tr = createEl("tr");
      tr.appendChild(createEl("td", "", String(row.no)));
      tr.appendChild(createEl("td", "", row.cat));
      tr.appendChild(createEl("td", "", row.text));

      const tdStatus = createEl("td");
      tdStatus.appendChild(
        createEl("span", "status-pill " + (pass ? "is-pass" : "is-fail"), pass ? "Lolos" : "Gagal")
      );
      tr.appendChild(tdStatus);

      tr.appendChild(createEl("td", "", isBefore ? row.beforeNote : row.afterNote));
      el.checklistTbody.appendChild(tr);
    });

    el.checklistSummary.textContent = passTotal + " / 15 Kriteria Terpenuhi";
    el.checklistSummary.className = "checklist-summary " + (isBefore ? "is-bad" : "is-good");
  }

  function renderAll() {
    renderSimulatorTopbar();
    renderBannersAndToasts();
    renderFormState();
    renderProductList();
    renderDiagnostic();
    renderCodeDiff();
    renderQaAndOps();
    renderChecklist();
  }

  // Event Listeners
  el.btnBefore.addEventListener("click", function () { setMode("before"); });
  el.btnAfter.addEventListener("click", function () { setMode("after"); });

  el.scenarioBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      setScenario(btn.dataset.scenario);
    });
  });

  el.btnToggleMobile.addEventListener("click", function () {
    state.mobileFrame = !state.mobileFrame;
    el.btnToggleMobile.setAttribute("aria-pressed", String(state.mobileFrame));
    el.simApp.classList.toggle("is-mobile-frame", state.mobileFrame);
  });

  el.form.addEventListener("submit", function (event) {
    event.preventDefault();
    clearFieldErrors();
    state.toastMessage = "";

    const rawName = el.inputName.value.trim();
    const rawPrice = Number(el.inputPrice.value);
    const category = el.inputCategory.value;
    const isBefore = state.mode === "before";

    if (!isBefore) {
      let hasError = false;
      if (!rawName || /[<>]/.test(rawName)) {
        el.errName.textContent = !rawName
          ? "Nama produk wajib diisi."
          : "Diblokir: Karakter HTML/script (<, >) tidak diizinkan (Proteksi XSS).";
        el.errName.hidden = false;
        hasError = true;
      }
      if (!Number.isFinite(rawPrice) || rawPrice <= 0) {
        el.errPrice.textContent = "Harga wajib berupa angka lebih dari Rp 0.";
        el.errPrice.hidden = false;
        hasError = true;
      }
      if (hasError) return;
    }

    const newItem = {
      id: Date.now() + Math.floor(Math.random() * 1000),
      name: rawName || "Produk Tanpa Nama",
      price: Number.isFinite(rawPrice) ? rawPrice : 0,
      category: category
    };

    if (state.scenario === "loading") {
      if (isBefore) {
        // Before mode allows rapid duplicate submissions with no spinner
        setTimeout(function () {
          state.products.unshift(Object.assign({}, newItem, { id: Date.now() + Math.random() }));
          renderProductList();
        }, 1200);
        return;
      }

      if (state.isSubmitting) return;
      state.isSubmitting = true;
      renderFormState();
      renderProductList();

      state.loadingTimer = setTimeout(function () {
        state.isSubmitting = false;
        state.products.unshift(newItem);
        state.toastMessage = "Sukses! Produk \"" + newItem.name + "\" tersimpan aman.";
        el.inputName.value = "";
        el.inputPrice.value = "";
        renderAll();
      }, 1400);
      return;
    }

    state.products.unshift(newItem);
    if (isBefore && /[<>]/.test(newItem.name)) {
      state.xssBreachSimulated = true;
    } else if (!isBefore) {
      state.toastMessage = "Sukses! Produk \"" + newItem.name + "\" tersimpan aman.";
    }

    el.inputName.value = "";
    el.inputPrice.value = "";
    renderAll();
  });

  el.btnPrev.addEventListener("click", function () {
    if (state.currentPage > 1) {
      state.currentPage -= 1;
      renderProductList();
    }
  });

  el.btnNext.addEventListener("click", function () {
    const totalPages = Math.ceil(state.products.length / state.pageSize);
    if (state.currentPage < totalPages) {
      state.currentPage += 1;
      renderProductList();
    }
  });

  el.tabBtns.forEach(function (tab) {
    tab.addEventListener("click", function () {
      state.activeDiffTab = tab.dataset.tab;
      el.tabBtns.forEach(function (btn) {
        const active = btn === tab;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-selected", String(active));
      });
      renderCodeDiff();
    });
  });

  el.btnRunQa.addEventListener("click", function () {
    state.qaRan = true;
    renderQaAndOps();
  });

  el.btnCopyCmd.addEventListener("click", function () {
    const cmd = el.installCmd.textContent;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(cmd).then(function () {
        el.btnCopyCmd.textContent = "Tersalin!";
        setTimeout(function () {
          el.btnCopyCmd.textContent = "Salin Perintah";
        }, 2000);
      });
    }
  });

  // Initial Render
  renderAll();
})();
