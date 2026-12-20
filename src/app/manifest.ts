import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Jurnal Nusantara",
    short_name: "JurnalNusa",
    description:
      "Portal media dan berita digital: bisnis lokal, teknologi terapan, ekonomi kreatif, dan panduan karier Indonesia.",
    start_url: "/",
    display: "standalone",
    background_color: "#fcfcfa",
    theme_color: "#991b1b",
    icons: [
      {
        src: "/icon-192x192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon-512x512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
      {
        src: "/icon-192x192.svg",
        sizes: "192x192",
        type: "image/svg+xml",
      },
      {
        src: "/icon-512x512.svg",
        sizes: "512x512",
        type: "image/svg+xml",
      },
    ],
  };
}
