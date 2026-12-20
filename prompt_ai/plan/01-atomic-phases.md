# Atomic Phase Plan — Jurnal Nusantara (Blog / Portal Media & Berita)

Rencana eksekusi atomik untuk membangun **Jurnal Nusantara**, portal media dan berita digital berbasis Next.js 16 (App Router), React 19, TypeScript strict, Tailwind CSS v4, dan Serwist PWA dengan arsitektur SEO-first.

## Fase 1 — Persiapan Arsitektur & Pembersihan Template
- Hapus rute demo `src/app/demo-encryption/`.
- Perbarui `.env` untuk identitas brand **Jurnal Nusantara** (tanpa membuat file `.env` lain).
- Konfigurasi penanganan SVG aman pada `next.config.ts` (`dangerouslyAllowSVG`, `contentDispositionType`, `contentSecurityPolicy`).
- Siapkan aset visual SVG editorial orisinal di `public/images/articles/` (12 ilustrasi sampul 16:9), `public/images/authors/` (3 avatar redaksi), dan `public/images/og-jurnal-nusantara.svg`.

## Fase 2 — Design System & Tipografi Editorial
- Setup palet *Editorial Newsroom Crimson & Ink* (`--primary: #991b1b` light / `#f87171` dark, `--background: #fcfcfa` / `#0b0c0e`, kontras teks tinggi).
- Integrasikan `Newsreader` (serif editorial untuk masthead dan judul) melalui `next/font/google`, berdampingan dengan `Geist` dan `Geist_Mono`.
- Definisikan aturan tipografi artikel (`max-w-prose`, line-height lega, drop/spacing paragraf, styling H2/H3, blockquote, list) serta scroll-driven reading progress CSS di `src/app/globals.css`.
- Lengkapi kamus i18n `src/dictionaries/id.json` dan `src/dictionaries/en.json` dengan struktur kunci identik (mempertahankan seluruh kunci eksisting).

## Fase 3 — Data Layer, Helper & Unit Test
- Buat skema tipe TypeScript strict di `src/data/types.ts`.
- Buat dataset lengkap di `src/data/`:
  - `categories.ts` (4 kategori utama dengan deskripsi SEO)
  - `authors.ts` (3 penulis/redaksi E-E-A-T dengan bio, kredensial, tautan sosial)
  - `ads.ts` (konfigurasi slot iklan/sponsor non-intrusif dengan ukuran tetap anti-CLS)
  - `articles.ts` (12 artikel mendalam Bahasa Indonesia lintas kategori dengan section terstruktur untuk ToC otomatis)
- Buat utility server-safe di `src/lib/articles.ts` (pencarian, filter kategori, sort terbaru/populer, estimasi waktu baca, slugify, paginasi, artikel terkait).
- Buat unit test di `src/lib/__tests__/articles.test.ts`.

## Fase 4 — SEO Teknis & Metadata
- Perbarui `src/lib/seo.ts`: tambah generator JSON-LD `Article`, `BreadcrumbList`, `ProfilePage`, serta `SearchAction` mengarah ke `/cari?q=`.
- Perbarui `src/app/manifest.ts`, `src/app/robots.ts`, dan `src/app/sitemap.ts` (otomatis mencakup halaman statis, semua kategori, artikel, dan penulis).

## Fase 5 — Shared Components
- `icons.tsx` (ikon SVG inline tanpa dependency tambahan)
- `site-header.tsx` (masthead broadsheet, dateline, navigasi kategori, akses cepat pencarian & tersimpan; tanpa menampilkan `ThemeSwitcher` / `LanguageSwitcher`)
- `site-footer.tsx` (footer editorial, indeks kategori, info redaksi & etika iklan)
- `breadcrumb.tsx` (navigasi breadcrumb aksesibel + JSON-LD `BreadcrumbList` opsional)
- `article-card.tsx` (varian featured, compact, horizontal, standard menggunakan `next/image`)
- `ad-slot.tsx` (slot banner/native "Sponsored / Iklan" dengan tinggi tetap / zero CLS)
- `newsletter-box.tsx` (langganan newsletter dengan validasi email & feedback status)
- `reading-progress.tsx` (indikator progres baca `animation-timeline: scroll()` + fallback JS)
- `table-of-contents.tsx` (daftar isi otomatis tersinkronisasi heading via `IntersectionObserver`)
- `article-actions.tsx` (tombol bookmark `localStorage`, bagikan WA/X/LinkedIn/Web Share, salin tautan)
- `bookmark-nav-badge.tsx` (penghitung artikel tersimpan di header dari `localStorage`)

## Fase 6 — Implementasi Halaman
- `/` — Homepage editorial (featured headline, secondary headlines, latest grid, pengelompokan per kategori, sidebar trending, newsletter, slot sponsor).
- `/kategori/[slug]` — Arsip kategori dengan deskripsi SEO, breadcrumb, pill filter, grid artikel, paginasi via `searchParams`.
- `/artikel/[slug]` — Detail artikel SEO-first (`generateMetadata`, JSON-LD `Article` & `BreadcrumbList`, `<article>`/`<time>`, reading progress, ToC, bookmark, share, slot sponsor, kartu penulis E-E-A-T, artikel terkait).
- `/cari` — Pencarian artikel real-time dengan filter kategori dan sort (`terbaru`/`terpopuler`) tersinkronisasi ke URL `searchParams`.
- `/penulis/[slug]` — Profil penulis E-E-A-T lengkap dengan arsip tulisan.
- `/tersimpan` — Daftar artikel tersimpan dari `localStorage`.

## Fase 7 — Verifikasi, Pembaruan Test & Rilis
- Perbarui `e2e/app.test.ts` (hapus impor `demo-encryption/actions` dan 2 blok describe demo; perbarui assertion `manifestData.name` menjadi `"Jurnal Nusantara"`).
- Perbarui `playwright/app.browser.ts` agar menguji rute Jurnal Nusantara.
- Jalankan `bun run format`, `bun run typecheck`, `bun run lint`, `bun test`, `bun run build`.
- Commit & push ke `origin master`.
