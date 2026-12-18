import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site-config";
import { SITE_ROUTES } from "@/lib/site-routes";

export default function sitemap(): MetadataRoute.Sitemap {
  return SITE_ROUTES.map((route) => ({
    url: route.path === "/" ? `${SITE_URL}/` : `${SITE_URL}${route.path}`,
    lastModified: route.lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
