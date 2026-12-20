import type { AdSlotConfig } from "./types";

export const AD_SLOTS: Record<string, AdSlotConfig> = {
  homeLeaderboard: {
    id: "slot-home-leaderboard",
    label: "Sponsored / Iklan",
    sponsorName: "Katalog Nusa",
    headline: "Kelola Pembukuan & Arus Kas UMKM Daerah Tanpa Ribet",
    description:
      "Laporan laba rugi harian, rekap stok otomatis, dan faktur pajak siap kirim untuk toko ritel maupun kafe lokal.",
    ctaLabel: "Pelajari Solusi",
    ctaUrl: "/cari?kategori=bisnis-lokal",
    variant: "leaderboard",
  },
  sidebarBox: {
    id: "slot-sidebar-box",
    label: "Sponsored / Iklan",
    sponsorName: "AwanLokal Cloud",
    headline: "Infrastruktur Server Jakarta dengan Latensi Rendah",
    description:
      "Dirancang untuk portal berita dan toko daring yang mengejar skor Core Web Vitals hijau serta uptime 99,9%.",
    ctaLabel: "Lihat Paket",
    ctaUrl: "/cari?kategori=teknologi-terapan",
    variant: "sidebar",
  },
  inArticle: {
    id: "slot-in-article",
    label: "Sponsored / Iklan",
    sponsorName: "Kelas Redaksi Pro",
    headline: "Workshop Intensif SEO Editorial & Penulisan Riset Data",
    description:
      "Empat sesi praktik langsung menyusun klaster topik organik, audit E-E-A-T, dan strategi monetisasi pembaca setia.",
    ctaLabel: "Lihat Silabus",
    ctaUrl: "/cari?kategori=karier-panduan",
    variant: "in-article",
  },
};
