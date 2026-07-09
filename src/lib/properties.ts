import { properties as allProperties } from "@/data/properties";
import type { Property } from "@/types/property";

export type PropertyFilters = {
  operation?: string;
  type?: string;
  city?: string;
  rooms?: string;
  minPrice?: string;
  maxPrice?: string;
  q?: string;
};

export type PropertySort = "recent" | "price_asc" | "price_desc";

const PAGE_SIZE = 9;

function matchesFilters(property: Property, filters: PropertyFilters) {
  if (filters.operation && property.operation !== filters.operation) return false;
  if (filters.type && property.type !== filters.type) return false;
  if (filters.city && property.city !== filters.city) return false;

  if (filters.rooms) {
    const rooms = Number(filters.rooms);
    if (!Number.isNaN(rooms)) {
      if (property.rooms === null) return false;
      if (rooms >= 5 ? property.rooms < 5 : property.rooms !== rooms) return false;
    }
  }

  if (filters.minPrice && property.price < Number(filters.minPrice)) return false;
  if (filters.maxPrice && property.price > Number(filters.maxPrice)) return false;

  if (filters.q) {
    const q = filters.q.toLowerCase();
    const haystack = [
      property.title,
      property.neighborhood,
      property.city,
      property.address,
    ]
      .join(" ")
      .toLowerCase();
    if (!haystack.includes(q)) return false;
  }

  return true;
}

function sortProperties(items: Property[], sort?: PropertySort) {
  const sorted = [...items];
  switch (sort) {
    case "price_asc":
      return sorted.sort((a, b) => a.price - b.price);
    case "price_desc":
      return sorted.sort((a, b) => b.price - a.price);
    default:
      return sorted.sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      );
  }
}

export async function listProperties(
  filters: PropertyFilters,
  options: { sort?: PropertySort; page?: number } = {},
) {
  const page = Math.max(1, options.page ?? 1);

  const filtered = sortProperties(
    allProperties.filter((p) => p.published && matchesFilters(p, filters)),
    options.sort,
  );

  const total = filtered.length;
  const start = (page - 1) * PAGE_SIZE;
  const items = filtered.slice(start, start + PAGE_SIZE);

  return {
    items,
    total,
    page,
    pageSize: PAGE_SIZE,
    totalPages: Math.max(1, Math.ceil(total / PAGE_SIZE)),
  };
}

export async function getFeaturedProperties(take = 6) {
  return sortProperties(
    allProperties.filter((p) => p.published && p.featured),
  ).slice(0, take);
}

export async function getPropertyBySlug(slug: string) {
  return allProperties.find((p) => p.slug === slug && p.published) ?? null;
}

export async function getRelatedProperties(
  propertyId: string,
  city: string,
  take = 3,
) {
  return sortProperties(
    allProperties.filter(
      (p) => p.published && p.city === city && p.id !== propertyId,
    ),
  ).slice(0, take);
}

export async function getDistinctCities() {
  const cities = new Set(
    allProperties.filter((p) => p.published).map((p) => p.city),
  );
  return Array.from(cities).sort((a, b) => a.localeCompare(b));
}

export async function getHeroImage() {
  const published = allProperties.filter((p) => p.published && p.images.length > 0);
  const featured = sortProperties(published.filter((p) => p.featured));
  const property = featured[0] ?? sortProperties(published)[0];
  return property?.images[0]?.url ?? null;
}
