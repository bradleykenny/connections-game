import type { MetadataRoute } from "next";

// Used when the game is added to a phone's home screen.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Kennections",
    short_name: "Kennections",
    description: "A daily word puzzle: find four groups of four.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#ffffff",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
