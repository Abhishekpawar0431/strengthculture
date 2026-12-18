import localFont from "next/font/local";

/* Self-hosted from @fontsource (OFL licensed) — preloaded, no layout shift, no third-party requests. */
export const display = localFont({
  variable: "--font-display",
  display: "swap",
  src: [
    { path: "../../node_modules/@fontsource/big-shoulders-display/files/big-shoulders-display-latin-700-normal.woff2", weight: "700" },
    { path: "../../node_modules/@fontsource/big-shoulders-display/files/big-shoulders-display-latin-800-normal.woff2", weight: "800" },
    { path: "../../node_modules/@fontsource/big-shoulders-display/files/big-shoulders-display-latin-900-normal.woff2", weight: "900" },
  ],
  fallback: ["Impact", "Arial Narrow", "sans-serif"],
});

export const sans = localFont({
  variable: "--font-sans",
  display: "swap",
  src: [
    { path: "../../node_modules/@fontsource/instrument-sans/files/instrument-sans-latin-400-normal.woff2", weight: "400" },
    { path: "../../node_modules/@fontsource/instrument-sans/files/instrument-sans-latin-500-normal.woff2", weight: "500" },
    { path: "../../node_modules/@fontsource/instrument-sans/files/instrument-sans-latin-600-normal.woff2", weight: "600" },
  ],
  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
});
