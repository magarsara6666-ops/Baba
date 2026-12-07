import type { MetadataRoute } from "next";
import { clinic } from "@/lib/clinic";
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      ...(clinic.websiteUrl
        ? {
            allow: "/",
            // Keep APIs and any future private/admin namespaces out of search
            // while leaving public pages, images, CSS and JS crawlable.
            disallow: ["/api/", "/admin/", "/internal/", "/private/"],
          }
        : { disallow: "/" }),
    },
    ...(clinic.websiteUrl
      ? { sitemap: `${clinic.websiteUrl}/sitemap.xml` }
      : {}),
  };
}
