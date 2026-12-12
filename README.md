<div align="center" markdown="1">

# App Quality Standard Skill

🇮🇩 **Bahasa Indonesia** · [🇬🇧 **English Version**](./README.en.md)

**Biar aplikasi hasil AI Coding nggak cuma jalan di `localhost`, tapi benar-benar siap produksi.**

[![MIT License](https://img.shields.io/badge/License-MIT-22c55e.svg?style=flat-square)](./LICENSE)
[![Agent Skills](https://img.shields.io/badge/Skills-Web%20%26%20Game-0ea5e9.svg?style=flat-square)](#2-skill-tersedia-di-repositori-ini)
[![GitHub Stars](https://img.shields.io/github/stars/hudagraph/app-quality?style=flat-square&color=eab308)](https://github.com/hudagraph/app-quality/stargazers)
[![Compatible](https://img.shields.io/badge/Works%20With-Antigravity%20%7C%20Claude%20Code%20%7C%20Gemini%20%7C%20ChatGPT%20%7C%20Claude%20Web-6366f1.svg?style=flat-square)](./docs/INSTALL.md)

Kumpulan standar & SOP pengembangan aplikasi dan game dalam format **Agent Skill (`SKILL.md`)** untuk **vibe coders**, **indie hackers**, dan **developer Indonesia** — mencakup **Web/App** (`app-quality-standard`) & **Game Mobile/Desktop** (`game-quality-standard`).

[**▶ Live Demo Web/App**](https://hudagraph.github.io/app-quality/demo/) · [**🎮 Live Demo Game**](https://hudagraph.github.io/app-quality/demo/game.html) · [Panduan Install (5 AI)](./docs/INSTALL.md) · [Coba dalam 30 Detik](#coba-dalam-30-detik)

</div>

---

## Kenapa Skill Ini Dibuat?

Masalah paling sering saat *vibe coding* dengan AI: fitur memang cepat jadi, tapi pas mau deploy ke user nyata ternyata masih banyak bolongnya — tombol tanpa loading state, query database N+1 tanpa index, `console.log` bertebaran, input nggak divalidasi di backend, sampai API key lupa dipindah ke `.env`.

Dengan **`app-quality-standard`** dan **`game-quality-standard`**, kamu nggak perlu nulis ulang aturan panjang di setiap prompt. Cukup pasang sekali, AI Agent otomatis menerapkan guardrail standar industri dan memberi peringatan proaktif kalau ada pola kode yang berisiko.

---

## 2 Skill Tersedia di Repositori Ini

| Skill | Fokus Utama | Live Demo | Checklist & Contoh |
|---|---|---|---|
| **`app-quality-standard`** | **Web & Mobile App** (UI/UX, 4 Feedback States, Arsitektur 3NF, Performa, Keamanan & QA) | [**▶ Demo Web/App**](https://hudagraph.github.io/app-quality/demo/) | [`SKILL.md`](./skills/app-quality-standard/SKILL.md) · [Checklist](./skills/app-quality-standard/references/go-live-checklist.md) · [Prompt](./skills/app-quality-standard/examples/prompt-examples.md) |
| **`game-quality-standard`** | **Game Mobile & Desktop** (`deltaTime` 60–144Hz, Touch 48px + WASD, Object Pooling, Auto-Pause, Save Aman & Anti-Cheat) | [**🎮 Demo Game**](https://hudagraph.github.io/app-quality/demo/game.html) | [`SKILL.md`](./skills/game-quality-standard/SKILL.md) · [Checklist](./skills/game-quality-standard/references/game-go-live-checklist.md) · [Prompt](./skills/game-quality-standard/examples/prompt-examples.md) |

---

## Coba dalam 30 Detik

### 1A. Pakai Browser / HP (Tanpa Terminal — Gemini Web, ChatGPT, Claude Web)

Nggak perlu laptop atau terminal. Bisa dipakai gratis di **Gemini Web**, **ChatGPT**, atau **Claude Web**:

1. Buka Raw [`app-quality-standard/SKILL.md`](https://raw.githubusercontent.com/hudagraph/app-quality/main/skills/app-quality-standard/SKILL.md) (atau [`game-quality-standard/SKILL.md`](https://raw.githubusercontent.com/hudagraph/app-quality/main/skills/game-quality-standard/SKILL.md) untuk game) → **Select All & Copy** *(atau klik tombol 1-klik salin di [Live Demo](https://hudagraph.github.io/app-quality/demo/#cta-title))*.
2. Paste ke **Gemini Gems**, **ChatGPT Projects**, **Claude Projects**, atau langsung di pesan pertama chat baru dengan pembuka:
   > *"Sebelum kita mulai ngoding, baca dan jadikan aturan berikut sebagai standar wajib untuk seluruh chat ini. Konfirmasi 'Siap' kalau sudah paham, lalu tunggu instruksi saya:"*
3. Mulai minta AI bikin atau audit aplikasimu — beres, langsung dari HP atau browser!

### 1B. Pakai AI IDE / Terminal (Antigravity, Claude Code, Cursor)

- **Tanpa Ketik Perintah:** Buka **Antigravity** / **Claude Code** di folder project, lalu kirim pesan:
  > *"Tolong pasangkan skill dari `https://github.com/hudagraph/app-quality` ke project ini."*
- **Atau via Terminal (1 Perintah):**
  ```bash
  npx skills add hudagraph/app-quality
  ```

### 2. Langsung Uji di Project Kamu Sekarang

Buka AI coding assistant kamu (Antigravity, Claude Code, Cursor, dll.) lalu jalankan prompt ini di project yang sedang kamu kerjakan:

> *"Gunakan skill `app-quality-standard` untuk mengaudit project ini. Cek apakah ada komponen UI yang belum punya 4 feedback states (loading/success/error/empty), potensi celah keamanan atau hardcoded secret, N+1 query / missing index, dan berikan ringkasan perbaikannya."*

Lihat berapa banyak potensi bug produksi yang langsung tertangkap sebelum user kamu menemukannya.

---

## Before vs After

> **Ingin lihat bedanya langsung tanpa install?**
> - **Untuk Web & App:** Buka [**Interactive Demo Web/App (Kiri vs Kanan)**](https://hudagraph.github.io/app-quality/demo/) — coba 5 simulasi 1-klik: **Double Order**, **4 Feedback States**, **Tampilan Pecah di HP**, **Internet Putus**, dan **Input Harga Minus & Script Jahat**!
> - **Untuk Game Mobile & Desktop:** Buka [**Interactive Demo Game (Live Canvas)**](https://hudagraph.github.io/app-quality/demo/game.html) — uji langsung bug **60Hz vs 144Hz**, **Kontrol Touch 48px + WASD**, **Lag / Memory Leak vs Object Pooling**, dan **Auto-Pause + Save Data Rusak**!

| Aspek | Tanpa Skill (Default AI Output) | Pakai `app-quality-standard` |
|---|---|---|
| **UI & UX** | Hanya tampilan *happy path*; saat loading diam saja, saat data kosong layar blank. | Wajib 4 Feedback States (**Loading, Success, Error, Empty**), spasi 4/8px, responsif, & kontras **WCAG 2.1 AA**. |
| **Arsitektur & DB** | Query database dicampur di komponen UI/route, tanpa index pada Foreign Key. | Pemisahan tegas (**UI → Service → Repository**), normalisasi **3NF**, penamaan `snake_case`, & index wajib. |
| **Performa** | Return semua data sekaligus tanpa limit, rawan N+1 query, gambar berat. | Paginasi wajib untuk list `> 20` item, cegah N+1 query, WebP/AVIF + lazy loading, target **Core Web Vitals**. |
| **Keamanan** | Validasi hanya di frontend, rawan XSS/SQLi, kadang saran simpan token di `localStorage`. | Validasi berlapis client + server, RBAC/RLS, cookie `HttpOnly`/`Secure`/`SameSite`, & **peringatan proaktif** saat ada pola tidak aman. |
| **Kesiapan Rilis** | Langsung deploy tanpa audit sistematis. | Dilengkapi **15-poin [Go-Live Readiness Checklist](./skills/app-quality-standard/references/go-live-checklist.md)** sebelum rilis. |

---

## 5 Pilar Kualitas Utama

1. **UI/UX & Aksesibilitas:** Navigasi ≤ 3 langkah, 4 Feedback States, skala spasi 4/8px, responsivitas Mobile/Tablet/Desktop, & WCAG 2.1 AA.
2. **Arsitektur & Kebersihan Kode:** Separation of Concerns, database 3NF + indexing, penamaan deskriptif, bebas *dead code*, `console.log`, & wajib `.env.example`.
3. **Performa Sistem:** Optimasi WebP/AVIF & lazy loading, paginasi API `> 20` item, anti N+1 Query, caching, serta target Google Web Vitals (`LCP < 2.5s`, `CLS < 0.1`, `INP < 200ms`).
4. **Keamanan & Ketahanan Sistem:** Validasi/sanitasi berlapis (anti XSS/SQLi), RBAC/RLS, manajemen sesi aman, bebas hardcoded secrets, plus penanganan offline, timeout, retry, & fallback UI.
5. **Pengujian & Operasional (QA & Ops):** Pengujian *Happy Path* & *Negative Testing*, uji lintas browser/layar, backup database, & error monitoring di produksi.

---

## Panduan Instalasi (5 Platform AI Utama)

Pilih platform AI yang kamu pakai. Untuk panduan lengkap step-by-step (**Tanpa Terminal via HP/Browser**, **Windows PowerShell**, **macOS/Linux**, **Download ZIP**, dan **Tes Verifikasi 10 Detik**), buka **[docs/INSTALL.md](./docs/INSTALL.md)**.

| Platform | Cara Tercepat Pasang | Panduan Lengkap |
|---|---|---|
| **1. Gemini Web** (`gemini.google.com`) | Tanpa terminal: buat **Gem** baru → copy-paste [Raw `SKILL.md`](https://raw.githubusercontent.com/hudagraph/app-quality/main/skills/app-quality-standard/SKILL.md) | [Panduan Gemini Web](./docs/INSTALL.md#1-gemini-web-geminigooglecom) |
| **2. ChatGPT** (`chatgpt.com`) | Tanpa terminal: pakai **Projects** / **Custom GPT** atau paste [Raw `SKILL.md`](https://raw.githubusercontent.com/hudagraph/app-quality/main/skills/app-quality-standard/SKILL.md) di awal chat | [Panduan ChatGPT](./docs/INSTALL.md#2-chatgpt-chatgptcom) |
| **3. Claude Web** (`claude.ai`) | Tanpa terminal: pakai **Claude Projects** atau paste [Raw `SKILL.md`](https://raw.githubusercontent.com/hudagraph/app-quality/main/skills/app-quality-standard/SKILL.md) di awal chat | [Panduan Claude Web](./docs/INSTALL.md#3-claude-web-claudeai) |
| **4. Antigravity** | Jalankan `npx skills add hudagraph/app-quality` atau copy ke `.agents/skills/app-quality-standard/` | [Panduan Antigravity](./docs/INSTALL.md#4-antigravity) |
| **5. Claude Code** | Jalankan `npx skills add hudagraph/app-quality` atau copy ke `~/.claude/skills/app-quality-standard/` | [Panduan Claude Code](./docs/INSTALL.md#5-claude-code) |

### FAQ Cepat

- **Aman nggak?** **100% aman.** Isinya cuma file teks aturan Markdown (`SKILL.md`) buat dibaca AI, bukan aplikasi/virus, dan open-source (lisensi MIT) sehingga bisa dicek langsung di GitHub.
- **Harus akun Pro atau Gratis juga bisa?** **Bisa di akun GRATIS** (Gemini Free, ChatGPT Free, Claude Free, maupun Antigravity).
- **Ramah pemula / pengguna HP?** Ya, tersedia [panduan step-by-step tanpa terminal](./docs/INSTALL.md) dan [Live Demo interaktif](https://hudagraph.github.io/app-quality/demo/).

<details>
<summary><strong>Platform IDE Lainnya (Cursor, Windsurf, GitHub Copilot)</strong></summary>

Setelah `git clone https://github.com/hudagraph/app-quality.git`:

- **Cursor IDE:**
  ```bash
  mkdir -p .cursor/rules
  cp app-quality/skills/app-quality-standard/SKILL.md .cursor/rules/app-quality-standard.mdc
  ```
- **Windsurf IDE:**
  ```bash
  cp app-quality/skills/app-quality-standard/SKILL.md .windsurfrules
  ```
- **GitHub Copilot:**
  ```bash
  mkdir -p .github
  cp app-quality/skills/app-quality-standard/SKILL.md .github/copilot-instructions.md
  ```

</details>

---

## Struktur Repositori

```text
app-quality/
├── README.md                                          # Dokumentasi utama & ringkasan 2 skill
├── docs/
│   └── INSTALL.md                                     # Panduan install detail: Gemini Web, ChatGPT, Claude Web, Antigravity, Claude Code
├── demo/                                              # Prototype interaktif Before vs After (GitHub Pages ready)
│   ├── index.html                                     # Live Demo Web & App (5 simulasi 1-klik)
│   ├── game.html                                      # Live Demo Game Mobile & Desktop (4 simulasi Canvas)
│   ├── styles.css
│   ├── app.js
│   ├── game.js
│   ├── funnel.js                                      # Live GitHub Star progress & tombol salin Web AI / CLI
│   ├── og-web.png                                     # Thumbnail preview link Demo Web/App
│   └── og-game.png                                    # Thumbnail preview link Demo Game
├── CONTRIBUTING.md                                    # Panduan kontribusi & request standar baru
├── LICENSE                                            # Lisensi open-source MIT
├── .gitignore                                         # Pengecualian file sistem & sementara
└── skills/
    ├── app-quality-standard/                          # Skill #1: Web & Mobile App
    │   ├── SKILL.md                                   # Instruksi inti AI Agent (5 pilar + protokol)
    │   ├── references/
    │   │   └── go-live-checklist.md                   # Daftar periksa 15 poin sebelum deploy Web/App
    │   └── examples/
    │       └── prompt-examples.md                     # 4 skenario prompt siap pakai
    └── game-quality-standard/                         # Skill #2: Game Mobile & Desktop
        ├── SKILL.md                                   # Instruksi inti Game Dev (5 pilar + protokol)
        ├── references/
        │   └── game-go-live-checklist.md              # Daftar periksa 15 poin sebelum rilis Game
        └── examples/
            └── prompt-examples.md                     # 4 skenario prompt siap pakai untuk Game
```

---

## Roadmap

Repositori ini dirancang modular supaya bisa terus berkembang mengikuti kebutuhan builder Indonesia:

- [x] **v1.0** — `app-quality-standard`: Standar inti web/app siap produksi + 15-poin Go-Live Checklist.
- [x] **v1.1** — Prototype interaktif *Before vs After* (`demo/`) & panduan instalasi 4 platform AI (`docs/INSTALL.md`).
- [x] **v1.2** — `game-quality-standard`: Standar kualitas Game Mobile & Desktop + Live Canvas Demo (`demo/game.html`).
- [ ] **v1.3** — Skill tambahan khusus **Security Deep Audit** (OWASP & RLS checklist untuk Supabase/Firebase) → [**Lihat Roadmap & Vote di Issue #1**](https://github.com/hudagraph/app-quality/issues/1).

Punya ide skill atau standar tambahan? Buka [Issue](https://github.com/hudagraph/app-quality/issues) atau baca [CONTRIBUTING.md](./CONTRIBUTING.md).

---

## Referensi & Kredit Standar Industri

Aturan teknis di dalam skill ini disusun dengan mengacu pada standar global teruji berikut:

* **W3C Web Content Accessibility Guidelines (WCAG) 2.1:** Rasio kontras warna Level AA (`4.5:1`) dan ukuran target sentuh antarmuka.
* **Nielsen Norman Group — 10 Usability Heuristics:** Prinsip *Visibility of System Status* (Loading, Success, Error, Empty States).
* **OWASP Top 10 & ASVS:** Validasi input berlapis, pencegahan XSS/SQL Injection, RBAC, dan keamanan sesi.
* **The Twelve-Factor App:** Pemisahan konfigurasi dan kredensial dari kode sumber via *environment variables*.
* **Google Web Vitals:** Metrik performa `LCP < 2.5s`, `CLS < 0.1`, dan `INP < 200ms`.
* **ISO/IEC 25010 Software Quality Model:** Reliabilitas, keamanan, maintainability, dan efisiensi performa.
* **ISTQB Foundation Level Syllabus:** Metodologi *Happy Path* dan *Negative Testing*.
* **Agent Skills Open Format:** Spesifikasi terbuka untuk instruksi modular AI Agent.

---

## Dukung Proyek Ini

Kalau skill ini membantu project kamu jadi lebih rapi, aman, dan siap rilis:

1. **Kasih ⭐ Star** di repositori ini supaya gampang kamu cari lagi saat mau deploy — sekaligus bantu tembus target **100 Star** untuk rilis [**v1.3 Security Deep Audit (Supabase & Firebase)**](https://github.com/hudagraph/app-quality/issues/1).
2. **Bagikan** ke teman tim atau komunitas *vibe coding* kamu.
3. **Kontribusi** ide standar baru lewat [Issues](https://github.com/hudagraph/app-quality/issues) atau Pull Request.

Dirilis di bawah lisensi [MIT](./LICENSE) oleh [hudagraph](https://github.com/hudagraph).
