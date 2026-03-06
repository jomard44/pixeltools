import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "PixelTools — Free Online Image Editing Tools",
    short_name: "PixelTools",
    description:
      "40+ free online image tools — compress, resize, convert, edit, and more. 100% private, browser-based processing.",
    start_url: "/",
    display: "standalone",
    background_color: "#f7fafc",
    theme_color: "#4F46E5",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
