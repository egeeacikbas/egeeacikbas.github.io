import type { MetadataRoute } from "next";
import { content } from "@/lib/data";

// `next build` sırasında statik /sitemap.xml üretir.
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: content.site.url,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
