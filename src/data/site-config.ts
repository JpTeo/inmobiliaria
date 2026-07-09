import type { SiteConfig } from "@/types/property";

// Front-end-only mode: this is the single place to re-brand the template
// for a new client (name, colors, contact info, hero/about copy) without
// touching any component code. When a backend/admin panel is reintroduced,
// this file can be replaced by a database-backed config with the same shape.
export const siteConfig: SiteConfig = {
  siteName: "Horizonte Propiedades",
  logoUrl: null,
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
  linkedinUrl: null,

  heroTitle: "Encontrá el hogar que estás buscando",
  heroSubtitle:
    "Compra, venta y alquiler de propiedades con el acompañamiento de un equipo especializado.",

  aboutTitle: "Quiénes somos",
  aboutText:
    "Somos una inmobiliaria con más de 15 años de trayectoria acompañando a familias e inversores a encontrar la propiedad ideal. Combinamos experiencia local con un servicio cercano y transparente en cada etapa del proceso.",

  accentColor: "#0f4c4c",
};
