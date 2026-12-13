import type { MetadataRoute } from "next";
import { content } from "@/lib/data";

// `next build` sırasında statik /manifest.webmanifest üretir (PWA meta).
export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: content.site.name,
    short_name: content.profile.name,
    description: content.site.description.tr,
    start_url: "/",
    display: "standalone",
    background_color: "#ECE0C2",
    theme_color: "#7A3E1D",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
    ],
  };
}
