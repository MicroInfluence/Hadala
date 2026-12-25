import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/config/site";
import { SERVICES } from "@/data/services";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();
  const staticRoutes = [
    "",
    "/about",
    "/leadership",
    "/services",
    "/projects",
    "/standards",
    "/contact",
    "/privacy-policy",
    "/terms-of-use",
    "/legal-notice",
  ];

  const entries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${siteUrl}${route}`,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : route === "/services" || route === "/projects" ? 0.9 : 0.7,
  }));

  for (const service of SERVICES) {
    entries.push({
      url: `${siteUrl}/services/${service.slug}`,
      changeFrequency: "monthly",
      priority: 0.85,
    });
  }

  return entries;
}
