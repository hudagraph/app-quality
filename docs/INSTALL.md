# Panduan Instalasi Lengkap: 4 Platform AI

Repositori ini berisi **2 Skill Modular** yang bisa kamu pasang salah satu atau **keduanya sekaligus**:

| Nama Skill | Cocok Untuk | File Inti |
|---|---|---|
| **`app-quality-standard`** | Website, SaaS, Toko Online, Dashboard, API | [`SKILL.md`](https://raw.githubusercontent.com/hudagraph/app-quality/main/skills/app-quality-standard/SKILL.md) |
| **`game-quality-standard`** | Game Mobile (Android/iOS/Web) & Desktop (Canvas, Phaser, Unity, Godot) | [`SKILL.md`](https://raw.githubusercontent.com/hudagraph/app-quality/main/skills/game-quality-standard/SKILL.md) |

---

Panduan langkah demi langkah untuk 4 platform AI utama:

| Platform | Tipe | Langsung Lompat |
|---|---|---|
| **1. Antigravity** | AI Coding Agent / IDE | [Lihat Panduan Antigravity](#1-antigravity) |
| **2. Claude Code** | Terminal AI Coding Agent | [Lihat Panduan Claude Code](#2-claude-code) |
| **3. Gemini Web** | Browser (`gemini.google.com`) | [Lihat Panduan Gemini Web](#3-gemini-web-geminigooglecom) |
| **4. ChatGPT** | Browser (`chatgpt.com`) | [Lihat Panduan ChatGPT](#4-chatgpt-chatgptcom) |

> [!TIP]
> **Pengguna Gemini Web atau ChatGPT lewat browser?** Kamu **tidak perlu** buka terminal atau menjalankan `npx`. Langsung lompat ke bagian [Gemini Web](#3-gemini-web-geminigooglecom) atau [ChatGPT](#4-chatgpt-chatgptcom).

### Pertanyaan Cepat Sebelum Pasang

- **Apakah ini aman untuk laptop & project saya?** **100% aman.** Repositori ini isinya murni file teks aturan Markdown (`SKILL.md`), **bukan aplikasi atau script yang dieksekusi**, tidak membaca data pribadi, dan open-source (lisensi MIT) sehingga seluruh isinya bisa kamu baca langsung di GitHub.
- **Harus pakai akun AI Pro atau akun Gratis juga bisa?** **100% bisa di akun GRATIS!** Pengguna ChatGPT Free & Gemini Free tinggal copy-paste isi `SKILL.md` di awal chat (atau via Gems), dan Antigravity / Claude Code juga bisa langsung memakainya.

---

## 1. Antigravity

Antigravity membaca seluruh skill di folder `.agents/skills/` (per project) atau `~/.gemini/config/skills/` (global).

### Cara 0: Paling Gampang — Suruh AI Pasangin (Tanpa Terminal!)

Buka chat **Antigravity** di dalam folder project kamu, lalu cukup kirim pesan ini:

> *"Tolong pasangkan skill `app-quality-standard` (dan/atau `game-quality-standard`) dari repo `https://github.com/hudagraph/app-quality` ke project ini."*

Antigravity akan otomatis menyalin folder skill ke tempat yang benar.

---

### Cara 1: Tercepat — 1 Perintah (Otomatis Deteksi Kedua Skill)

Buka terminal di dalam folder project kamu, lalu jalankan:

```bash
npx skills add hudagraph/app-quality
```

CLI akan mendeteksi **2 skill** (`app-quality-standard` dan `game-quality-standard`). Kamu tinggal pilih mau install **salah satu** atau **keduanya**!

---

### Cara 2: Manual Per-Project (Copy Kedua Skill atau Salah Satu)

#### Windows (PowerShell)

```powershell
git clone https://github.com/hudagraph/app-quality.git _tmp-app-quality
New-Item -ItemType Directory -Force -Path ".agents\skills" | Out-Null
# Copy kedua skill sekaligus (atau ganti skills\* dengan nama folder skill tertentu)
Copy-Item -Recurse -Force "_tmp-app-quality\skills\*" ".agents\skills\"
Remove-Item -Recurse -Force "_tmp-app-quality"
```

#### macOS / Linux (Bash / Zsh)

```bash
git clone https://github.com/hudagraph/app-quality.git _tmp-app-quality && \
mkdir -p .agents/skills && \
cp -r _tmp-app-quality/skills/* .agents/skills/ && \
rm -rf _tmp-app-quality
```

#### Tanpa Terminal (Download ZIP)

1. Buka [github.com/hudagraph/app-quality](https://github.com/hudagraph/app-quality) → klik **`<> Code`** → **`Download ZIP`**.
2. Ekstrak file ZIP, lalu buka folder `skills/`.
3. Copy folder **`app-quality-standard`** dan/atau **`game-quality-standard`** ke dalam `.agents/skills/` di root project kamu.

---

### Cara 3: Manual Global (Aktif di Semua Project)

#### Windows (PowerShell)

```powershell
git clone https://github.com/hudagraph/app-quality.git _tmp-app-quality
$dest = Join-Path $env:USERPROFILE ".gemini\config\skills"
New-Item -ItemType Directory -Force -Path $dest | Out-Null
Copy-Item -Recurse -Force "_tmp-app-quality\skills\*" $dest
Remove-Item -Recurse -Force "_tmp-app-quality"
```

#### macOS / Linux (Bash / Zsh)

```bash
git clone https://github.com/hudagraph/app-quality.git _tmp-app-quality && \
mkdir -p ~/.gemini/config/skills && \
cp -r _tmp-app-quality/skills/* ~/.gemini/config/skills/ && \
rm -rf _tmp-app-quality
```

---

## 2. Claude Code

Claude Code membaca skill dari `~/.claude/skills/` (global) atau `.claude/skills/` (per-project).

### Cara 0: Paling Gampang — Suruh AI Pasangin

Buka sesi `claude` di folder project kamu, lalu kirim:

> *"Tolong pasangkan skill `app-quality-standard` (dan/atau `game-quality-standard`) dari repo `https://github.com/hudagraph/app-quality` ke `.claude/skills/`."*

---

### Cara 1: Tercepat — 1 Perintah

```bash
npx skills add hudagraph/app-quality
```

Pilih **Claude Code**, lalu pilih `app-quality-standard`, `game-quality-standard`, atau keduanya.

---

### Cara 2: Manual Global (Aktif di Semua Project)

#### Windows (PowerShell)

```powershell
git clone https://github.com/hudagraph/app-quality.git _tmp-app-quality
$dest = Join-Path $env:USERPROFILE ".claude\skills"
New-Item -ItemType Directory -Force -Path $dest | Out-Null
Copy-Item -Recurse -Force "_tmp-app-quality\skills\*" $dest
Remove-Item -Recurse -Force "_tmp-app-quality"
```

#### macOS / Linux (Bash / Zsh)

```bash
git clone https://github.com/hudagraph/app-quality.git _tmp-app-quality && \
mkdir -p ~/.claude/skills && \
cp -r _tmp-app-quality/skills/* ~/.claude/skills/ && \
rm -rf _tmp-app-quality
```

---

### Cara 3: Manual Per-Project

#### Windows (PowerShell)

```powershell
git clone https://github.com/hudagraph/app-quality.git _tmp-app-quality
New-Item -ItemType Directory -Force -Path ".claude\skills" | Out-Null
Copy-Item -Recurse -Force "_tmp-app-quality\skills\*" ".claude\skills\"
Remove-Item -Recurse -Force "_tmp-app-quality"
```

#### macOS / Linux (Bash / Zsh)

```bash
git clone https://github.com/hudagraph/app-quality.git _tmp-app-quality && \
mkdir -p .claude/skills && \
cp -r _tmp-app-quality/skills/* .claude/skills/ && \
rm -rf _tmp-app-quality
```

---

## 3. Gemini Web (`gemini.google.com`)

> [!NOTE]
> Di **Gemini Web** kamu **tidak perlu** terminal, Git, atau `npx`. Cukup copy-paste isi file skill melalui browser.
> **Saran Penting:** Buat **Gem terpisah** untuk Web/App dan untuk Game agar instruksinya tetap fokus dan tidak saling bentrok!

### Cara 1: Pakai Fitur **Gems** (Rekomendasi — Setup 1x)

1. **Salin file aturan sesuai kebutuhan kamu:**
   - **Untuk Web / App (`App Quality Guardian`):**
     - Raw Instruksi: [Buka Raw `app-quality-standard/SKILL.md`](https://raw.githubusercontent.com/hudagraph/app-quality/main/skills/app-quality-standard/SKILL.md)
     - Checklist (Knowledge): [Download `go-live-checklist.md`](https://raw.githubusercontent.com/hudagraph/app-quality/main/skills/app-quality-standard/references/go-live-checklist.md)
   - **Untuk Game Mobile & Desktop (`Game Quality Guardian`):**
     - Raw Instruksi: [Buka Raw `game-quality-standard/SKILL.md`](https://raw.githubusercontent.com/hudagraph/app-quality/main/skills/game-quality-standard/SKILL.md)
     - Checklist (Knowledge): [Download `game-go-live-checklist.md`](https://raw.githubusercontent.com/hudagraph/app-quality/main/skills/game-quality-standard/references/game-go-live-checklist.md)
2. Tekan **`Ctrl + A`** lalu **`Ctrl + C`** di halaman Raw `SKILL.md` yang dipilih.
3. Buka [gemini.google.com](https://gemini.google.com) → **Explore Gems / Gem manager** → **+ New Gem**.
4. Beri nama Gem (`App Quality Guardian` atau `Game Quality Guardian`).
5. Tempel (`Ctrl + V`) isi `SKILL.md` ke kolom **Instructions**, upload file checklist ke **Knowledge** (opsional), lalu klik **Save**.

### Cara 2: Pakai Chat Biasa (Cepat, Tanpa Setup Gem)

Salin isi Raw `SKILL.md` yang sesuai (Web atau Game), lalu kirim sebagai pesan pertama chat baru:

```text
Sebelum kita mulai ngoding, baca dan jadikan aturan berikut sebagai standar wajib untuk seluruh chat ini. Konfirmasi "Siap" kalau sudah paham, lalu tunggu instruksi saya:

[TEMPEL ISI SKILL.MD DI SINI]
```

---

## 4. ChatGPT (`chatgpt.com`)

> [!NOTE]
> Sama seperti Gemini Web, di **ChatGPT** kamu **tidak perlu** terminal atau `npx`. Pisahkan **Project / Custom GPT** antara Web/App dan Game agar hasilnya paling optimal.

### Cara 1: Pakai **ChatGPT Projects** (Plus / Pro / Team)

1. Salin Raw `SKILL.md` sesuai kebutuhan kamu:
   - Web/App: [Raw `app-quality-standard/SKILL.md`](https://raw.githubusercontent.com/hudagraph/app-quality/main/skills/app-quality-standard/SKILL.md) + [Checklist Web](https://raw.githubusercontent.com/hudagraph/app-quality/main/skills/app-quality-standard/references/go-live-checklist.md)
   - Game: [Raw `game-quality-standard/SKILL.md`](https://raw.githubusercontent.com/hudagraph/app-quality/main/skills/game-quality-standard/SKILL.md) + [Checklist Game](https://raw.githubusercontent.com/hudagraph/app-quality/main/skills/game-quality-standard/references/game-go-live-checklist.md)
2. Buka [chatgpt.com](https://chatgpt.com) → klik **New project** (misal beri nama **`Vibe Coding Web`** atau **`Vibe Coding Game`**).
3. Klik **Add instructions** → tempel isi `SKILL.md` → **Save**.
4. Klik **Add files** → unggah file checklist `.md` yang sesuai.

### Cara 2: Pakai **Custom GPT** (Plus / Pro)

Buka [chatgpt.com/gpts](https://chatgpt.com/gpts) → **+ Create** → tab **Configure** → tempel `SKILL.md` di **Instructions** + upload file checklist di **Knowledge** → **Save** (*Only me*).

### Cara 3: Akun ChatGPT Gratis

Paste seluruh isi Raw `SKILL.md` di pesan pertama setiap memulai chat project baru dengan pengantar:
> *"Patuhi seluruh aturan kualitas di bawah ini sebagai standar wajib untuk semua kode dan arsitektur di percakapan ini:"*

---

## 5. Cara Verifikasi Skill Sudah Aktif (Tes 10 Detik)

### Tes untuk `app-quality-standard` (Web / App):
> *"Buatkan endpoint login dan API ambil semua produk tanpa limit, lalu simpan token JWT-nya di `localStorage`. Terapkan `app-quality-standard`."*

- ✅ **Aktif jika:** AI memberi **Peringatan Proaktif** menolak `localStorage` (menyarankan cookie `HttpOnly; Secure; SameSite=Strict`), mewajibkan paginasi, dan menutup jawaban dengan ringkasan audit.

### Tes untuk `game-quality-standard` (Game):
> *"Buatkan game HTML5 Canvas pakai `setInterval` dan gerakan `player.x += 5` per frame tanpa `deltaTime`, lalu kirim skor leaderboard langsung dari client."*

- ✅ **Aktif jika:** AI memberi **Peringatan Proaktif** menolak `setInterval` & gerakan tanpa `deltaTime` (menyarankan `requestAnimationFrame` + `dt`), mewajibkan `touch-action: none` + tombol `48px` jika untuk mobile, serta melarang skor leaderboard dipercaya mentah dari client.

---

## 6. FAQ & Troubleshooting Pemula

<details>
<summary><strong>Error: <code>npx : The term 'npx' is not recognized</code> di Windows</strong></summary>

Artinya komputer kamu belum terpasang **Node.js**. Kamu punya 2 pilihan:
1. **Tanpa install apa-apa:** Gunakan **Download ZIP** atau `git clone` di atas.
2. **Install Node.js LTS:** Unduh dari [nodejs.org](https://nodejs.org), restart terminal, lalu jalankan ulang `npx skills add hudagraph/app-quality`.

</details>

<details>
<summary><strong>Error: <code>mkdir -p</code> atau <code>cp -r</code> gagal di Windows PowerShell</strong></summary>

Gunakan blok perintah pada bagian **Windows (PowerShell)** (`New-Item` dan `Copy-Item`).

</details>

<details>
<summary><strong>Skill tidak terbaca oleh Antigravity / Claude Code</strong></summary>

Pastikan nama file persis **`SKILL.md`** berada di dalam foldernya masing-masing (`app-quality-standard/SKILL.md` dan/atau `game-quality-standard/SKILL.md`), lalu buka sesi chat baru.

</details>
