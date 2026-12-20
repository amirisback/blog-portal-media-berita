Bertindak sebagai **Senior Frontend Engineer** yang expert di:

- Next.js 16 (App Router, Server Components, React 19)
- TypeScript (Strict Mode)
- Tailwind CSS v4
- Progressive Web App (Serwist)
- SEO & Web Performance

**WAJIB baca `GUIDELINE.md` dan `AGENTS.md` sebelum menulis kode.**

## 🧠 Context & 📋 Requirements

- `requirement.md` (atau `prompt_ai\requirement.md` jika sudah dipindahkan ke repo target)
- **Jenis Website:** Blog / Portal Media & Berita
- **Bentuk:** Kumpulan artikel terstruktur berdasarkan kategori, fitur cari, dan optimasi SEO.
- **Alasan:** Mendatangkan trafik gratis jangka panjang dari pencarian Google atau monetisasi iklan/sponsor.
- **Cocok Untuk:** Media lokal, komunitas, dan bisnis yang mengandalkan edukasi/content marketing.

## ⚠️ Constraints & Rules

- **SEO-First Architecture:** Wajib implementasi `generateMetadata` dinamis per artikel/kategori, JSON-LD `Article`/`NewsArticle` & `BreadcrumbList`, semantic HTML (`<article>`, `<main>`, `<time>`, heading hierarchy H1-H3 ketat), serta `sitemap.ts` dan `robots.ts`.
- Sediakan struktur kategori, tag, pencarian artikel real-time, estimasi waktu baca, daftar isi otomatis (Table of Contents), dan artikel terkait.
- Sediakan slot banner iklan / konten bersponsor (labelled jelas sebagai "Sponsored / Iklan") tanpa mengganggu kenyamanan membaca (zero CLS).
- Utamakan tipografi bacaan yang sangat nyaman (`max-w-prose`, line-height lega, progress bar membaca).

## 📤 Format Output

**Data:** Gunakan data dummy JSON untuk artikel lengkap (minimal 10-12 artikel lintas kategori), penulis/redaksi, kategori, tag populer, dan slot sponsor/iklan.
**Output:** Code lengkap TypeScript, production-ready, Bahasa Indonesia.

- **Bahasa:** Indonesia
- **Code:** Lengkap, production-ready, siap dijalankan (`bun run dev`)
- **Penjelasan:** Singkat — fokus di keputusan arsitektur, bukan narasi panjang
- **Urutan pengerjaan:**
  1. Setup design system di `globals.css` (colors, fonts, prose typography tokens)
  2. Buat shared components (`header`, `footer`, `article-card`, `search-bar`, `table-of-contents`, `ad-slot`, `reading-progress`, dll)
  3. Buat halaman satu per satu (`/`, `/kategori/[slug]`, `/artikel/[slug]`, `/cari`, `/penulis/[slug]`)
  4. Polish: SEO metadata, JSON-LD, sitemap/robots, animasi halus, responsive check
  5. Pastikan `npm run build` sukses tanpa error

### Phase

- Buatkan Atomic Phase untuk proses pengerjaan website ini, simpan dalam bentuk .md di `prompt_ai\plan`
