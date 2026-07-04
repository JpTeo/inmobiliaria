import { cache } from "react";
import { prisma } from "@/lib/prisma";

export const DEFAULT_SITE_CONFIG = {
  siteName: "Horizonte Propiedades",
  logoUrl: null as string | null,
  tagline: "Encontrá el lugar donde empieza tu próxima etapa",
  phone: "+54 11 2233-4455",
  whatsapp: "5491122334455",
  email: "contacto@horizontepropiedades.com",
  address: "Av. Libertador 4500",
  city: "Buenos Aires",
  officeLat: -34.5631,
  officeLng: -58.4544,
  facebookUrl: "https://facebook.com",
  instagramUrl: "https://instagram.com",
  linkedinUrl: null as string | null,
  heroTitle: "Encontrá el hogar que estás buscando",
  heroSubtitle:
    "Compra, venta y alquiler de propiedades con el acompañamiento de un equipo especializado.",
  aboutTitle: "Quiénes somos",
  aboutText:
    "Somos una inmobiliaria con más de 15 años de trayectoria acompañando a familias e inversores a encontrar la propiedad ideal. Combinamos experiencia local con un servicio cercano y transparente en cada etapa del proceso.",
  accentColor: "#0f4c4c",
};

export type SiteConfigData = Awaited<ReturnType<typeof getSiteConfig>>;

/**
 * Reads the (singleton) site configuration row. This is a pure read: it
 * never writes, so it's safe to call from concurrent requests/renders
 * without risking duplicate rows. The row itself is created by the seed
 * script or the first save from the admin settings page (see
 * `upsertSiteConfig` in the admin actions).
 */
export const getSiteConfig = cache(async () => {
  const existing = await prisma.siteConfig.findFirst();
  if (existing) return existing;
  return { id: null as string | null, updatedAt: new Date(), ...DEFAULT_SITE_CONFIG };
});
