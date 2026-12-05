import type { MetadataRoute } from "next";
import { sitioEnPrelanzamiento, urlSitioPublico } from "@/lib/config";

export default function robots(): MetadataRoute.Robots {
  const base = urlSitioPublico();
  if (sitioEnPrelanzamiento()) {
    return {
      rules: { userAgent: "*", disallow: "/" },
    };
  }
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${base}/sitemap.xml`,
  };
}