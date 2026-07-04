import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(price: number, currency: "ARS" | "USD") {
  const symbol = currency === "USD" ? "US$" : "$";
  return `${symbol} ${new Intl.NumberFormat("es-AR").format(price)}`;
}

export function formatArea(value: number | null | undefined) {
  if (value === null || value === undefined) return null;
  return `${new Intl.NumberFormat("es-AR").format(value)} m²`;
}

export function formatDate(date: Date | string) {
  return new Intl.DateTimeFormat("es-AR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(new Date(date));
}

export function slugify(text: string) {
  return text
    .toString()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export const PROPERTY_TYPE_LABELS: Record<string, string> = {
  CASA: "Casa",
  DEPARTAMENTO: "Departamento",
  PH: "PH",
  LOCAL: "Local comercial",
  TERRENO: "Terreno",
  OFICINA: "Oficina",
};

export const OPERATION_LABELS: Record<string, string> = {
  VENTA: "Venta",
  ALQUILER: "Alquiler",
};

export const PROPERTY_STATUS_LABELS: Record<string, string> = {
  DISPONIBLE: "Disponible",
  RESERVADO: "Reservado",
  VENDIDO: "Vendido",
};

export const PROPERTY_STATUS_STYLES: Record<string, string> = {
  DISPONIBLE: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
  RESERVADO: "bg-amber-50 text-amber-700 ring-amber-600/20",
  VENDIDO: "bg-gray-100 text-gray-600 ring-gray-500/20",
};

export const LEAD_STATUS_LABELS: Record<string, string> = {
  NUEVO: "Nuevo",
  CONTACTADO: "Contactado",
  CERRADO: "Cerrado",
};

export const LEAD_STATUS_STYLES: Record<string, string> = {
  NUEVO: "bg-blue-50 text-blue-700 ring-blue-600/20",
  CONTACTADO: "bg-amber-50 text-amber-700 ring-amber-600/20",
  CERRADO: "bg-gray-100 text-gray-600 ring-gray-500/20",
};

export function whatsappHref(number: string, message: string) {
  const clean = number.replace(/[^0-9]/g, "");
  return `https://wa.me/${clean}?text=${encodeURIComponent(message)}`;
}
