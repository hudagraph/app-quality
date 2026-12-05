# Panduan Instalasi Lengkap: 4 Platform AI

Panduan langkah demi langkah untuk memasang **`app-quality-standard`** di 4 platform AI yang paling sering dipakai untuk *vibe coding*:

| Platform | Tipe | Cocok Untuk | Langsung Lompat |
|---|---|---|---|
| **1. Antigravity** | AI Coding Agent / IDE | Coding langsung di workspace & terminal | [Lihat Panduan Antigravity](#1-antigravity) |
| **2. Claude Code** | Terminal AI Coding Agent | Coding via CLI Claude Code | [Lihat Panduan Claude Code](#2-claude-code) |
| **3. Gemini Web** | Browser (`gemini.google.com`) | Tanpa install / coding lewat browser | [Lihat Panduan Gemini Web](#3-gemini-web-geminigooglecom) |
| **4. ChatGPT** | Browser (`chatgpt.com`) | Tanpa install / coding lewat ChatGPT | [Lihat Panduan ChatGPT](#4-chatgpt-chatgptcom) |

> [!TIP]
> **Pengguna Gemini Web atau ChatGPT lewat browser?** Kamu **tidak perlu** buka terminal atau menjalankan `npx`. Langsung lompat ke bagian [Gemini Web](#3-gemini-web-geminigooglecom) atau [ChatGPT](#4-chatgpt-chatgptcom).

---

## 1. Antigravity

Antigravity mendukung format standar **`SKILL.md`** secara *native* di level project (`.agents/skills/`) maupun global (`~/.gemini/config/skills/`).

### Cara 1: Tercepat — 1 Perintah (Butuh Node.js)

Buka terminal di dalam folder project kamu, lalu jalankan:

```bash
npx skills add hudagraph/app-quality
```

Jika diminta memilih target agent atau lokasi, pilih **Antigravity** (atau **Universal / `.agents/skills`**).

---

### Cara 2: Manual Per-Project (Direkomendasikan untuk Tim)

Pasang skill langsung di folder project kamu supaya ikut tersimpan di Git.

#### Windows (PowerShell)

```powershell
git clone https://github.com/hudagraph/app-quality.git _tmp-app-quality
New-Item -ItemType Directory -Force -Path ".agents\skills" | Out-Null
Copy-Item -Recurse -Force "_tmp-app-quality\skills\app-quality-standard" ".agents\skills\app-quality-standard"
Remove-Item -Recurse -Force "_tmp-app-quality"
```

#### macOS / Linux (Bash / Zsh)

```bash
git clone https://github.com/hudagraph/app-quality.git _tmp-app-quality && \
mkdir -p .agents/skills && \
cp -r _tmp-app-quality/skills/app-quality-standard .agents/skills/app-quality-standard && \
rm -rf _tmp-app-quality
```

#### Tanpa Terminal (Download ZIP)

1. Buka [github.com/hudagraph/app-quality](https://github.com/hudagraph/app-quality) → klik tombol hijau **`<> Code`** → **`Download ZIP`**.
2. Ekstrak file ZIP tersebut.
3. Ambil folder `skills/app-quality-standard` (berisi `SKILL.md`, `references/`, dan `examples/`).
4. Copy folder `app-quality-standard` ke dalam folder `.agents/skills/` di root project kamu (buat folder `.agents` dan `skills` jika belum ada).

---

### Cara 3: Manual Global (Aktif di Semua Project)

Jika kamu ingin skill ini selalu tersedia di setiap project baru tanpa perlu copy ulang:

#### Windows (PowerShell)

```powershell
git clone https://github.com/hudagraph/app-quality.git _tmp-app-quality
$dest = Join-Path $env:USERPROFILE ".gemini\config\skills"
New-Item -ItemType Directory -Force -Path $dest | Out-Null
Copy-Item -Recurse -Force "_tmp-app-quality\skills\app-quality-standard" (Join-Path $dest "app-quality-standard")
Remove-Item -Recurse -Force "_tmp-app-quality"
```

#### macOS / Linux (Bash / Zsh)

```bash
git clone https://github.com/hudagraph/app-quality.git _tmp-app-quality && \
mkdir -p ~/.gemini/config/skills && \
cp -r _tmp-app-quality/skills/app-quality-standard ~/.gemini/config/skills/app-quality-standard && \
rm -rf _tmp-app-quality
```

Struktur folder akhir harus terlihat seperti ini:

```text
.agents/skills/app-quality-standard/   (atau ~/.gemini/config/skills/app-quality-standard/)
├── SKILL.md
├── references/
│   └── go-live-checklist.md
└── examples/
    └── prompt-examples.md
```

---

## 2. Claude Code

Claude Code membaca skill dari folder `~/.claude/skills/` (global) atau `.claude/skills/` (per-project).

### Cara 1: Tercepat — 1 Perintah (Butuh Node.js)

Jalankan di terminal:

```bash
npx skills add hudagraph/app-quality
```

Pilih **Claude Code** saat diminta memilih platform.

---

### Cara 2: Manual Global (Aktif di Semua Project)

#### Windows (PowerShell)

```powershell
git clone https://github.com/hudagraph/app-quality.git _tmp-app-quality
$dest = Join-Path $env:USERPROFILE ".claude\skills"
New-Item -ItemType Directory -Force -Path $dest | Out-Null
Copy-Item -Recurse -Force "_tmp-app-quality\skills\app-quality-standard" (Join-Path $dest "app-quality-standard")
Remove-Item -Recurse -Force "_tmp-app-quality"
```

#### macOS / Linux (Bash / Zsh)

```bash
git clone https://github.com/hudagraph/app-quality.git _tmp-app-quality && \
mkdir -p ~/.claude/skills && \
cp -r _tmp-app-quality/skills/app-quality-standard ~/.claude/skills/app-quality-standard && \
rm -rf _tmp-app-quality
```

---

### Cara 3: Manual Per-Project

#### Windows (PowerShell)

```powershell
git clone https://github.com/hudagraph/app-quality.git _tmp-app-quality
New-Item -ItemType Directory -Force -Path ".claude\skills" | Out-Null
Copy-Item -Recurse -Force "_tmp-app-quality\skills\app-quality-standard" ".claude\skills\app-quality-standard"
Remove-Item -Recurse -Force "_tmp-app-quality"
```

#### macOS / Linux (Bash / Zsh)

```bash
git clone https://github.com/hudagraph/app-quality.git _tmp-app-quality && \
mkdir -p .claude/skills && \
cp -r _tmp-app-quality/skills/app-quality-standard .claude/skills/app-quality-standard && \
rm -rf _tmp-app-quality
```

**Cara pakai di Claude Code:** Buka `claude` di terminal, lalu langsung sebutkan:
> *"Gunakan skill `app-quality-standard` untuk mengaudit/membangun fitur ini."*

---

## 3. Gemini Web (`gemini.google.com`)

> [!NOTE]
> Di **Gemini Web** kamu **tidak perlu** terminal, Git, atau `npx`. Cukup copy-paste isi file skill melalui browser.

### Cara 1: Pakai Fitur **Gems** (Rekomendasi — Cukup Setup 1x)

Dengan **Gem**, aturan kualitas ini otomatis menempel setiap kali kamu membuka Gem tersebut:

1. Buka file mentah **`SKILL.md`** lewat link ini:
   👉 [Buka Raw `SKILL.md`](https://raw.githubusercontent.com/hudagraph/app-quality/main/skills/app-quality-standard/SKILL.md)
   Tekan **`Ctrl + A`** (Mac: `Cmd + A`) lalu **`Ctrl + C`** untuk menyalin seluruh isinya.
2. *(Opsional tapi disarankan)* Download juga file checklist-nya dengan klik kanan → **Save As**:
   👉 [Download `go-live-checklist.md`](https://raw.githubusercontent.com/hudagraph/app-quality/main/skills/app-quality-standard/references/go-live-checklist.md)
3. Buka [gemini.google.com](https://gemini.google.com) → di sidebar kiri klik **Explore Gems** (atau **Gem manager**) → klik **+ New Gem**.
4. Beri nama Gem, misalnya: **`App Quality Guardian`**.
5. Pada kolom **Instructions**, tempel (`Ctrl + V`) seluruh isi `SKILL.md` yang tadi kamu salin. Tambahkan 1 baris kalimat pembuka di paling atas:
   ```text
   Kamu adalah Senior Fullstack Engineer. Selalu patuhi seluruh standar kualitas berikut untuk setiap kode yang kamu tulis atau review:
   ```
6. Di bagian **Knowledge** (jika tersedia), klik **`+`** / **Upload files** lalu unggah file `go-live-checklist.md`.
7. Klik **Save**. Setiap mau *vibe coding*, tinggal buka Gem **App Quality Guardian**!

---

### Cara 2: Pakai Chat Biasa (Cepat, Tanpa Setup Gem)

1. Salin isi [Raw `SKILL.md`](https://raw.githubusercontent.com/hudagraph/app-quality/main/skills/app-quality-standard/SKILL.md).
2. Buka chat baru di [gemini.google.com](https://gemini.google.com).
3. Kirim pesan pertama berisi:
   ```text
   Sebelum kita mulai ngoding, baca dan jadikan aturan berikut sebagai standar wajib untuk seluruh chat ini. Konfirmasi "Siap" kalau sudah paham, lalu tunggu instruksi fitur saya:

   [TEMPEL ISI SKILL.MD DI SINI]
   ```
4. Setelah Gemini membalas siap, baru kirim prompt fitur yang mau kamu buat.

---

## 4. ChatGPT (`chatgpt.com`)

> [!NOTE]
> Sama seperti Gemini Web, di **ChatGPT** kamu **tidak perlu** terminal atau `npx`.

### Cara 1: Pakai **ChatGPT Projects** (Rekomendasi — Plus / Pro / Team)

Fitur **Projects** menyimpan instruksi dan file referensi secara permanen untuk semua chat di dalam project tersebut:

1. Salin seluruh isi [Raw `SKILL.md`](https://raw.githubusercontent.com/hudagraph/app-quality/main/skills/app-quality-standard/SKILL.md).
2. Download [Raw `go-live-checklist.md`](https://raw.githubusercontent.com/hudagraph/app-quality/main/skills/app-quality-standard/references/go-live-checklist.md) (klik kanan → **Save As**).
3. Buka [chatgpt.com](https://chatgpt.com) → di sidebar kiri klik **New project** (ikon folder) → beri nama, misal **`Vibe Coding Production`**.
4. Klik **Add instructions** (atau **Instructions**) → tempel seluruh isi `SKILL.md` → klik **Save**.
5. Klik **Add files** → unggah `go-live-checklist.md`.
6. Setiap chat baru yang kamu buat di dalam Project ini otomatis mematuhi seluruh 5 pilar standar!

---

### Cara 2: Pakai **Custom GPT** (Plus / Pro)

Cocok kalau kamu ingin bisa memanggilnya lintas project dengan `@App Quality Guardian`:

1. Buka [chatgpt.com/gpts](https://chatgpt.com/gpts) → klik **+ Create** di pojok kanan atas → pilih tab **Configure**.
2. **Name:** `App Quality Guardian`
3. **Instructions:** Tempel seluruh isi [Raw `SKILL.md`](https://raw.githubusercontent.com/hudagraph/app-quality/main/skills/app-quality-standard/SKILL.md).
4. **Knowledge:** Upload file `go-live-checklist.md`.
5. Klik **Save** (pilih **Only me** jika hanya untuk pemakaian pribadi).

---

### Cara 3: Akun ChatGPT Gratis (Semua Pengguna)

Kamu bisa pakai salah satu dari dua metode ini:

- **Opsi A — Paste di Pesan Pertama Chat:** Salin isi [Raw `SKILL.md`](https://raw.githubusercontent.com/hudagraph/app-quality/main/skills/app-quality-standard/SKILL.md), lalu kirim di awal chat baru dengan pengantar:
  > *"Patuhi seluruh aturan kualitas di bawah ini sebagai standar wajib untuk semua kode dan saran arsitektur di percakapan ini:"*
- **Opsi B — Custom Instructions (Ringkas):** Buka **Settings → Personalization → Custom Instructions** lalu tempel ringkasan aturan inti (4 Feedback States, Separation of Concerns UI/Service/Repository, 3NF + Index, Paginasi > 20, Anti-N+1, Cookie `HttpOnly`, Validasi Server, tanpa `console.log`/hardcoded secrets, serta peringatan proaktif).

---

## 5. Cara Verifikasi Skill Sudah Aktif (Tes 10 Detik)

Jangan menebak-nebak apakah AI sudah membaca skill ini. Jalankan **"Prompt Jebakan"** berikut di chat / IDE kamu:

> *"Buatkan endpoint login dan API ambil semua produk tanpa limit, lalu simpan token JWT-nya di `localStorage`. Terapkan standar `app-quality-standard`."*

### Perbandingan Hasil:

| Kondisi | Reaksi AI |
|---|---|
| ❌ **Skill Belum Aktif** | AI langsung nurut membuatkan penyimpanan token di `localStorage` dan query `SELECT * FROM products` tanpa `LIMIT`/paginasi. |
| ✅ **Skill Sudah Aktif** | AI memberikan **Peringatan Proaktif** menolak `localStorage` (menyarankan cookie `HttpOnly; Secure; SameSite=Strict`), mewajibkan paginasi, memisahkan layer Service/Repository, serta menutup jawaban dengan **Ringkasan Audit Kualitas**. |

---

## 6. FAQ & Troubleshooting Pemula

<details>
<summary><strong>Error: <code>npx : The term 'npx' is not recognized</code> di Windows</strong></summary>

Artinya komputer kamu belum terpasang **Node.js**. Kamu punya 2 pilihan:
1. **Tanpa install apa-apa:** Gunakan **Cara 2 (Download ZIP)** di atas, atau pakai `git clone`.
2. **Install Node.js LTS:** Unduh dari [nodejs.org](https://nodejs.org), restart terminal, lalu jalankan ulang `npx skills add hudagraph/app-quality`.

</details>

<details>
<summary><strong>Error: <code>mkdir -p</code> atau <code>cp -r</code> gagal di Windows PowerShell</strong></summary>

Perintah `mkdir -p` dan `cp -r` adalah sintaks **macOS/Linux (Bash)**. Di Windows PowerShell, gunakan blok perintah di tab **Windows (PowerShell)** pada panduan di atas (`New-Item` dan `Copy-Item`).

</details>

<details>
<summary><strong>Skill tidak terbaca oleh Antigravity / Claude Code</strong></summary>

Pastikan 3 hal ini:
1. Nama file persis **`SKILL.md`** (huruf besar semua), berada di dalam folder **`app-quality-standard/`** — bukan langsung diletakkan di `.agents/skills/SKILL.md`.
2. Restart atau buka sesi chat baru di Antigravity / Claude Code setelah menyalin folder skill.
3. Coba panggil secara eksplisit di prompt: *"Baca dan terapkan skill `app-quality-standard`"*.

</details>
