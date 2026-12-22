import type { MetadataRoute } from "next";
import { site } from "@/config/site";

/** Web app manifest: home-screen icons. Follows showLogo like the favicon in layout.tsx. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name,
    short_name: site.name,
    start_url: "/",
    display: "browser",
    background_color: "#080808",
    theme_color: "#080808",
    icons: site.showLogo
      ? [
          { src: "/icons/icon-192.v2.png", sizes: "192x192", type: "image/png" },
          { src: "/icons/icon-512.v2.png", sizes: "512x512", type: "image/png" },
        ]
      : [{ src: "/icon-text.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
