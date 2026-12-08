import type { MetadataRoute } from "next";
import { content } from "@/lib/data";

// `next build` sırasında statik /robots.txt üretir.
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${content.site.url}/sitemap.xml`,
  };
}
