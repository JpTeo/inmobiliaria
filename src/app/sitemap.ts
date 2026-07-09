import type { MetadataRoute } from "next";
import { properties } from "@/data/properties";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: SITE_URL, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/propiedades`, changeFrequency: "daily", priority: 0.9 },
    { url: `${SITE_URL}/nosotros`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${SITE_URL}/contacto`, changeFrequency: "monthly", priority: 0.5 },
  ];

  const propertyRoutes: MetadataRoute.Sitemap = properties
    .filter((property) => property.published)
    .map((property) => ({
      url: `${SITE_URL}/propiedades/${property.slug}`,
      lastModified: property.updatedAt,
      changeFrequency: "weekly",
      priority: 0.8,
    }));

  return [...staticRoutes, ...propertyRoutes];
}
