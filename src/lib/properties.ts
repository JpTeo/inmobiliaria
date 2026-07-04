import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";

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

function buildWhere(filters: PropertyFilters): Prisma.PropertyWhereInput {
  const where: Prisma.PropertyWhereInput = { published: true };

  if (filters.operation) where.operation = filters.operation as never;
  if (filters.type) where.type = filters.type as never;
  if (filters.city) where.city = { equals: filters.city };
  if (filters.rooms) {
    const rooms = Number(filters.rooms);
    if (!Number.isNaN(rooms)) {
      where.rooms = rooms >= 5 ? { gte: 5 } : rooms;
    }
  }
  if (filters.minPrice || filters.maxPrice) {
    where.price = {
      ...(filters.minPrice ? { gte: Number(filters.minPrice) } : {}),
      ...(filters.maxPrice ? { lte: Number(filters.maxPrice) } : {}),
    };
  }
  if (filters.q) {
    where.OR = [
      { title: { contains: filters.q } },
      { neighborhood: { contains: filters.q } },
      { city: { contains: filters.q } },
      { address: { contains: filters.q } },
    ];
  }

  return where;
}

function buildOrderBy(sort?: PropertySort): Prisma.PropertyOrderByWithRelationInput {
  switch (sort) {
    case "price_asc":
      return { price: "asc" };
    case "price_desc":
      return { price: "desc" };
    default:
      return { createdAt: "desc" };
  }
}

export async function listProperties(
  filters: PropertyFilters,
  options: { sort?: PropertySort; page?: number } = {},
) {
  const page = Math.max(1, options.page ?? 1);
  const where = buildWhere(filters);

  const [items, total] = await Promise.all([
    prisma.property.findMany({
      where,
      orderBy: buildOrderBy(options.sort),
      include: { images: { orderBy: { order: "asc" }, take: 1 } },
      skip: (page - 1) * PAGE_SIZE,
      take: PAGE_SIZE,
    }),
    prisma.property.count({ where }),
  ]);

  return {
    items,
    total,
    page,
    pageSize: PAGE_SIZE,
    totalPages: Math.max(1, Math.ceil(total / PAGE_SIZE)),
  };
}

export async function getHeroImage() {
  const property = await prisma.property.findFirst({
    where: { published: true, images: { some: {} } },
    orderBy: [{ featured: "desc" }, { createdAt: "desc" }],
    include: { images: { orderBy: { order: "asc" }, take: 1 } },
  });
  return property?.images[0]?.url ?? null;
}

export function getFeaturedProperties(take = 6) {
  return prisma.property.findMany({
    where: { published: true, featured: true },
    orderBy: { createdAt: "desc" },
    include: { images: { orderBy: { order: "asc" }, take: 1 } },
    take,
  });
}

export function getPropertyBySlug(slug: string) {
  return prisma.property.findFirst({
    where: { slug, published: true },
    include: { images: { orderBy: { order: "asc" } } },
  });
}

export async function getRelatedProperties(propertyId: string, city: string, take = 3) {
  return prisma.property.findMany({
    where: {
      published: true,
      city,
      id: { not: propertyId },
    },
    orderBy: { createdAt: "desc" },
    include: { images: { orderBy: { order: "asc" }, take: 1 } },
    take,
  });
}

export async function getDistinctCities() {
  const rows = await prisma.property.findMany({
    where: { published: true },
    distinct: ["city"],
    select: { city: true },
    orderBy: { city: "asc" },
  });
  return rows.map((r) => r.city);
}
