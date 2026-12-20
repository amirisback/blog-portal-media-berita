## 🧠 Context

- **Nama Website:** Diserahkan ke AI (sesuai contoh media lokal / portal komunitas / blog edukasi & content marketing bisnis)
- **Jenis Website:** Blog / Portal Media & Berita
- **Bentuk:** Kumpulan artikel terstruktur berdasarkan kategori, fitur cari, dan optimasi SEO.
- **Alasan:** Mendatangkan trafik gratis jangka panjang dari pencarian Google atau monetisasi iklan/sponsor.
- **Cocok Untuk:** Media lokal, komunitas, dan bisnis yang mengandalkan edukasi/content marketing.
- **Objective:** Membangun website Blog / Portal Media & Berita yang cepat, terstruktur berdasarkan kategori, memiliki fitur pencarian akurat, dan dioptimalkan penuh untuk SEO Google serta kesiapan monetisasi iklan/sponsor.
- **Project Base:** Repository ini (`Init-nextjs-app`) — sudah ter-setup dengan Next.js 16, Tailwind CSS v4, TypeScript strict, Serwist PWA
- **Target Audience:** Pembaca organik dari pencarian Google, pembaca berita/edukasi harian, serta pengiklan/sponsor yang melihat kualitas portal.
- **Tujuan Bisnis:** Mendatangkan trafik organik jangka panjang dari Google Search, membangun otoritas topik, dan membuka peluang monetisasi melalui iklan, artikel sponsor, atau newsletter.

## 📋 Requirements

### Halaman yang dibutuhkan

1. **Homepage** (`/`) — Headline berita/artikel utama (featured), daftar artikel terbaru, pengelompokan per kategori, sidebar artikel terpopuler/trending, dan kotak langganan newsletter.
2. **Halaman Kategori & Tag** (`/kategori/[slug]`) — Daftar artikel berdasarkan kategori dengan deskripsi SEO kategori dan paginasi.
3. **Halaman Detail Artikel** (`/artikel/[slug]`) — Breadcrumb, judul H1, info penulis, tanggal publikasi, estimasi waktu baca, reading progress bar, Table of Contents, isi artikel nyaman dibaca, tombol share, slot iklan/sponsor non-intrusif, dan rekomendasi artikel terkait.
4. **Halaman Pencarian** (`/cari`) — Pencarian artikel berdasarkan kata kunci, filter kategori, dan pengurutan (terbaru/populer).
5. **Profil Penulis / Redaksi** (`/penulis/[slug]`) — Bio singkat penulis dan arsip tulisan (mendukung sinyal E-E-A-T SEO).

### Fitur Utama
- [ ] Navigasi kategori terstruktur & breadcrumb di setiap halaman
- [ ] Fitur pencarian artikel instan dengan filter kategori
- [ ] Optimasi SEO teknis lengkap (`generateMetadata`, Open Graph, JSON-LD `Article`, `sitemap.ts`, `robots.ts`)
- [ ] Estimasi waktu baca, reading progress bar, dan Table of Contents interaktif
- [ ] Fitur simpan/bookmark artikel baca nanti (`localStorage`) dan tombol bagikan artikel
- [ ] Slot penempatan banner iklan / konten sponsor dengan ukuran tetap (mencegah CLS)

### Desain & UI

- **Style:** Editorial Newsroom / Clean Publication — Serahkan ke AI sesuaikan dengan Thema Website
- **Color Palette:** Kontras teks tinggi untuk kenyamanan membaca jangka panjang — Serahkan ke AI sesuaikan dengan Thema Website
- **Typography:** Gunakan Geist (sudah setup) atau paduan font editorial yang sangat legible dari Google Fonts
- **Layout:** Mobile-first, responsive
- **Dark Mode:** Wajib support

### Referensi Web
- Portal media dan blog content-marketing modern yang ringan, cepat di-crawl Google, dan nyaman dibaca di layar HP maupun desktop.
