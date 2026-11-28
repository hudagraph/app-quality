# Kontribusi ke `hudagraph/app-quality`

Terima kasih sudah tertarik ikut membangun standar kualitas aplikasi untuk komunitas developer & vibe coder Indonesia!

## Cara Berkontribusi

1. **Usulkan Aturan atau Skill Baru (Issue):**
   Buka [GitHub Issue](https://github.com/hudagraph/app-quality/issues) jika kamu menemukan celah kualitas yang sering terjadi saat *vibe coding* (mis. aturan khusus Next.js, Supabase RLS, Flutter, atau Mobile App Store checklist).
2. **Perbaiki atau Tambah Contoh Prompt (Pull Request):**
   - Fork repositori ini.
   - Buat branch baru: `git checkout -b feat/nama-perubahan`.
   - Pastikan struktur skill tetap mengikuti format `skills/<nama-skill>/SKILL.md` dengan YAML frontmatter (`name` lowercase-hyphenated dan `description` yang jelas).
   - Buka Pull Request dengan penjelasan singkat perubahan yang dilakukan.

## Prinsip Penulisan Skill

- **Konkret & Bisa Diverifikasi:** Hindari aturan normatif yang kabur; tuliskan kriteria terukur (mis. `LCP < 2.5s`, kontras `4.5:1`, paginasi `> 20` item).
- **Ringkas & Hemat Token:** Taruh aturan inti di `SKILL.md`, dan simpan tabel/dokumen panjang di folder `references/`.
- **Bahasa Indonesia yang Jelas:** Gunakan Bahasa Indonesia yang natural untuk developer sambil mempertahankan istilah teknis standar industri (mis. *lazy loading*, *N+1 query*, *RBAC*).
