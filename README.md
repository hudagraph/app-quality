# App Quality Standard Skill

> Kumpulan aturan & SOP pengembangan aplikasi berkualitas (UI/UX, Arsitektur, Performa, Keamanan & QA) dalam format Agent Skill (`SKILL.md`) untuk memastikan AI Coding Assistant (Antigravity, Claude Code, Cursor, Windsurf, Codex, Cline, GitHub Copilot) menghasilkan kode siap produksi.

Repositori ini dirancang untuk **vibe coders**, **indie hackers**, dan **tim software engineering** agar kode yang dihasilkan AI tidak sekadar jalan di localhost (*prototype-only*), melainkan memenuhi standar industri dari sisi UI/UX, arsitektur, efisiensi performa, keamanan, dan keandalan sistem.

---

## Keunggulan Utama

* **Standar Siap Pakai:** Mengintegrasikan praktik terbaik software engineering tanpa konfigurasi rumit.
* **Multi-Platform Compatible:** Mengikuti standar terbuka Agent Skills (`skills/<name>/SKILL.md`), sehingga mudah dipasang di berbagai IDE dan AI Agent modern.
* **Fokus Production-Ready:** Menghindari pola *quick-and-dirty code* yang menyulitkan saat aplikasi sudah punya pengguna nyata.
* **Self-Contained:** Instruksi inti, checklist Go-Live, dan contoh prompt tersimpan rapi dalam satu paket skill.

---

## Instalasi Cepat (1 Perintah — Direkomendasikan)

Jika Anda menggunakan CLI Agent Skills (`skills.sh`), cukup jalankan perintah berikut di terminal:

```bash
npx skills add hudagraph/app-quality
```

Perintah di atas otomatis memasang skill `app-quality-standard` lengkap beserta `references/go-live-checklist.md` dan `examples/prompt-examples.md` ke AI coding assistant yang Anda gunakan.

---

## Panduan Integrasi Manual

Jika ingin memasang secara manual, clone repositori ini terlebih dahulu:

```bash
git clone https://github.com/hudagraph/app-quality.git
```

### 1. Antigravity & Agent Skills Open Standard (Project-Level)

Salin seluruh folder skill ke direktori `.agents/skills/` di proyek Anda:

```bash
mkdir -p .agents/skills
cp -r app-quality/skills/app-quality-standard .agents/skills/
```

Atau pasang secara global di Antigravity:

```bash
mkdir -p ~/.gemini/config/skills
cp -r app-quality/skills/app-quality-standard ~/.gemini/config/skills/
```

### 2. Claude Code

Pasang secara global untuk semua proyek di Claude Code:

```bash
mkdir -p ~/.claude/skills
cp -r app-quality/skills/app-quality-standard ~/.claude/skills/
```

### 3. Cursor IDE

Salin `SKILL.md` ke format aturan Cursor terbaru (`.cursor/rules/`):

```bash
mkdir -p .cursor/rules
cp app-quality/skills/app-quality-standard/SKILL.md .cursor/rules/app-quality-standard.mdc
```

*(Opsional untuk versi Cursor lama)*:

```bash
cp app-quality/skills/app-quality-standard/SKILL.md .cursorrules
```

### 4. Windsurf IDE

Salin isi `SKILL.md` ke berkas aturan Windsurf di akar proyek:

```bash
cp app-quality/skills/app-quality-standard/SKILL.md .windsurfrules
```

### 5. GitHub Copilot

Salin `SKILL.md` ke direktori petunjuk GitHub Copilot:

```bash
mkdir -p .github
cp app-quality/skills/app-quality-standard/SKILL.md .github/copilot-instructions.md
```

---

## Struktur Repositori

```text
app-quality/
├── README.md                                          # Dokumentasi utama & panduan instalasi multi-platform
├── LICENSE                                            # Lisensi open-source MIT
├── .gitignore                                         # Pengecualian file sistem & sementara
└── skills/
    └── app-quality-standard/
        ├── SKILL.md                                   # Instruksi inti AI Agent (6 pilar standar + protokol)
        ├── references/
        │   └── go-live-checklist.md                   # Daftar periksa 15 poin sebelum deploy ke produksi
        └── examples/
            └── prompt-examples.md                     # Contoh skenario & prompt siap pakai untuk uji skill
```

---

## Pilar Kualitas Utama

1. **UI/UX & Aksesibilitas:** Kelengkapan 4 Feedback States (Loading, Success, Error, Empty), skala spasi kelipatan 4/8px, responsivitas multi-perangkat, dan WCAG 2.1 AA.
2. **Arsitektur & Kebersihan Kode:** Separation of Concerns (UI / Service / Repository), normalisasi 3NF, indexing database, bebas *dead code* & `console.log`.
3. **Performa Sistem:** Optimasi aset WebP/AVIF & lazy loading, paginasi API `> 20` item, pencegahan N+1 Query, serta target Google Web Vitals (`LCP < 2.5s`, `CLS < 0.1`, `INP < 200ms`).
4. **Keamanan Data & Ketahanan:** Validasi & sanitasi input berlapis, RBAC/RLS, cookie sesi aman, bebas hardcoded secrets (`.env`), serta penanganan offline/timeout/retry/fallback.
5. **Pengujian & Operasional (QA & Ops):** Pengujian Happy Path & Negative Testing, uji lintas browser/layar, backup database, dan error monitoring di produksi.

Lihat contoh penggunaan di [prompt-examples.md](./skills/app-quality-standard/examples/prompt-examples.md) dan daftar audit rilis di [go-live-checklist.md](./skills/app-quality-standard/references/go-live-checklist.md).

---

## Referensi & Kredit Standar Industri

Aturan teknis di dalam skill ini disusun dengan mengacu pada standar global teruji berikut:

* **W3C Web Content Accessibility Guidelines (WCAG) 2.1:** Acuan standar rasio kontras warna Level AA (`4.5:1`) dan ukuran target sentuh antarmuka.
* **Nielsen Norman Group — 10 Usability Heuristics:** Acuan prinsip *Visibility of System Status* pada penyediaan Loading, Success, Error, dan Empty States.
* **OWASP Top 10 & Application Security Verification Standard (ASVS):** Acuan validasi input berlapis, pencegahan XSS/SQL Injection, kontrol akses (RBAC), dan keamanan sesi.
* **The Twelve-Factor App:** Acuan pemisahan konfigurasi serta kredensial dari kode sumber menggunakan *environment variables*.
* **Google Web Vitals:** Acuan metrik performa pemuatan dan stabilitas visual halaman (`LCP < 2.5s`, `CLS < 0.1`, `INP < 200ms`).
* **ISO/IEC 25010 Software Quality Model:** Kerangka acuan karakteristik kualitas perangkat lunak (reliabilitas, keamanan, maintainability, dan efisiensi performa).
* **ISTQB Foundation Level Syllabus:** Acuan metodologi pengujian fungsional (*happy path*) dan pengujian negatif (*negative testing*).
* **Agent Skills Open Format:** Format standar spesifikasi terbuka untuk pembuatan instruksi modular pada AI Agent.

---

## Lisensi

Dirilis di bawah lisensi [MIT](./LICENSE) — bebas digunakan, dimodifikasi, dan dibagikan untuk proyek personal maupun komersial.
