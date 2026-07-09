export type PropertyType =
  | "CASA"
  | "DEPARTAMENTO"
  | "PH"
  | "LOCAL"
  | "TERRENO"
  | "OFICINA";

export type OperationType = "VENTA" | "ALQUILER";

export type Currency = "ARS" | "USD";

export type PropertyStatus = "DISPONIBLE" | "RESERVADO" | "VENDIDO";

export type PropertyImage = {
  id: string;
  url: string;
  order: number;
};

export type Property = {
  id: string;
  slug: string;
  title: string;
  description: string;

  type: PropertyType;
  operation: OperationType;
  price: number;
  currency: Currency;

  address: string;
  neighborhood: string;
  city: string;
  lat: number | null;
  lng: number | null;

  coveredArea: number | null;
  totalArea: number | null;
  rooms: number | null;
  bedrooms: number | null;
  bathrooms: number | null;
  parking: boolean;
  age: number | null;

  status: PropertyStatus;
  featured: boolean;
  published: boolean;

  images: PropertyImage[];

  createdAt: string;
  updatedAt: string;
};

export type Testimonial = {
  id: string;
  name: string;
  role: string | null;
  content: string;
  avatarUrl: string | null;
  order: number;
};

export type SiteConfig = {
  siteName: string;
  logoUrl: string | null;
  tagline: string | null;

  phone: string | null;
  whatsapp: string | null;
  email: string | null;
  address: string | null;
  city: string | null;
  officeLat: number | null;
  officeLng: number | null;

  facebookUrl: string | null;
  instagramUrl: string | null;
  linkedinUrl: string | null;

  heroTitle: string | null;
  heroSubtitle: string | null;

  aboutTitle: string | null;
  aboutText: string | null;

  accentColor: string;
};
