import { PrismaClient, Prisma } from "@prisma/client";
import { DEFAULT_SITE_CONFIG } from "../src/lib/site-config";
import { slugify } from "../src/lib/utils";

const prisma = new PrismaClient();

// Curated, verified Unsplash real estate / interior photo IDs (exteriors,
// living rooms, kitchens, bedrooms, bathrooms) so the demo catalogue looks
// like an actual real estate site instead of random stock photography.
const UNSPLASH_IDS = [
  "1568605114967-8130f3a36994",
  "1600585154340-be6161a56a0c",
  "1600596542815-ffad4c1539a9",
  "1600607687939-ce8a6c25118c",
  "1600585154526-990dced4db0d",
  "1600566753086-00f18fb6b3ea",
  "1600047509807-ba8f99d2cdde",
  "1512917774080-9991f1c4c750",
  "1580587771525-78b9dba3b914",
  "1570129477492-45c003edd2be",
  "1560184897-ae75f418493e",
  "1502672260266-1c1ef2d93688",
  "1449844908441-8829872d2607",
  "1484154218962-a197022b5858",
  "1493809842364-78817add7ffb",
  "1519710164239-da123dc03ef4",
  "1522708323590-d24dbb6b0267",
  "1522771739844-6a9f6d5f14af",
  "1571939228382-b2f2b585ce15",
  "1583608205776-bfd35f0d9f83",
  "1584622650111-993a426fbf0a",
  "1556911220-e15b29be8c8f",
  "1556909212-d5b604d0c90d",
  "1556912167-f556f1f39fdf",
  "1598928506311-c55ded91a20c",
  "1600566752355-35792bedcfea",
  "1600585152220-90363fe7e115",
];

function unsplashUrl(id: string) {
  return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1200&h=800&q=80`;
}

function propertyImages(propertyIndex: number, count: number) {
  return Array.from({ length: count }, (_, i) => {
    const id =
      UNSPLASH_IDS[(propertyIndex * 3 + i) % UNSPLASH_IDS.length];
    return { url: unsplashUrl(id), order: i };
  });
}

type PropertySeed = Omit<
  Prisma.PropertyCreateInput,
  "slug" | "images" | "leads"
> & { imageCount?: number };

const properties: PropertySeed[] = [
  {
    title: "Casa de diseño en Nordelta",
    description:
      "Amplia casa a estrenar en barrio cerrado, con living comedor integrado a cocina, quincho con parrilla y pileta. Terminaciones de primera calidad y gran luminosidad natural en todos los ambientes.",
    type: "CASA",
    operation: "VENTA",
    price: 380000,
    currency: "USD",
    address: "Av. de los Lagos 1450",
    neighborhood: "Nordelta",
    city: "Tigre",
    lat: -34.4064,
    lng: -58.6647,
    coveredArea: 280,
    totalArea: 600,
    rooms: 6,
    bedrooms: 4,
    bathrooms: 3,
    parking: true,
    age: 3,
    status: "DISPONIBLE",
    featured: true,
    published: true,
    imageCount: 6,
  },
  {
    title: "Departamento luminoso con balcón en Palermo",
    description:
      "Monoambiente dividido a nuevo, piso alto con vista abierta. Excelente ubicación a metros de Plaza Serrano, ideal para inversión o vivienda.",
    type: "DEPARTAMENTO",
    operation: "ALQUILER",
    price: 450000,
    currency: "ARS",
    address: "Honduras 4820",
    neighborhood: "Palermo Soho",
    city: "Buenos Aires",
    lat: -34.5877,
    lng: -58.4325,
    coveredArea: 42,
    totalArea: 45,
    rooms: 2,
    bedrooms: 1,
    bathrooms: 1,
    parking: false,
    age: 15,
    status: "DISPONIBLE",
    featured: true,
    published: true,
    imageCount: 5,
  },
  {
    title: "PH a estrenar con terraza propia",
    description:
      "PH de dos plantas totalmente renovado, con terraza propia y parrilla. Sin expensas. A 5 cuadras de la estación Villa Crespo.",
    type: "PH",
    operation: "VENTA",
    price: 165000,
    currency: "USD",
    address: "Camargo 850",
    neighborhood: "Villa Crespo",
    city: "Buenos Aires",
    lat: -34.5989,
    lng: -58.4396,
    coveredArea: 78,
    totalArea: 90,
    rooms: 3,
    bedrooms: 2,
    bathrooms: 2,
    parking: false,
    age: 40,
    status: "DISPONIBLE",
    featured: false,
    published: true,
    imageCount: 5,
  },
  {
    title: "Departamento con vista al parque en Belgrano",
    description:
      "Unidad de 3 ambientes con dependencia de servicio, cocina separada y amplio balcón terraza. Edificio con amenities: SUM, laundry y seguridad 24hs.",
    type: "DEPARTAMENTO",
    operation: "VENTA",
    price: 210000,
    currency: "USD",
    address: "Av. Cabildo 2340",
    neighborhood: "Belgrano",
    city: "Buenos Aires",
    lat: -34.5627,
    lng: -58.4562,
    coveredArea: 95,
    totalArea: 100,
    rooms: 3,
    bedrooms: 2,
    bathrooms: 2,
    parking: true,
    age: 20,
    status: "RESERVADO",
    featured: false,
    published: true,
    imageCount: 5,
  },
  {
    title: "Casa con jardín en barrio Martínez",
    description:
      "Casa en alquiler de un solo nivel, jardín al frente y fondo, quincho independiente. Zona residencial muy tranquila, cerca de colegios y accesos.",
    type: "CASA",
    operation: "ALQUILER",
    price: 2200,
    currency: "USD",
    address: "Av. del Libertador 15200",
    neighborhood: "Martínez",
    city: "San Isidro",
    lat: -34.4977,
    lng: -58.5116,
    coveredArea: 180,
    totalArea: 400,
    rooms: 5,
    bedrooms: 3,
    bathrooms: 2,
    parking: true,
    age: 25,
    status: "DISPONIBLE",
    featured: false,
    published: true,
    imageCount: 5,
  },
  {
    title: "Local comercial a la calle en Microcentro",
    description:
      "Local a la calle con vidriera amplia, entrepiso y baño. Excelente esquina con muchísimo tránsito peatonal. Apto cualquier rubro.",
    type: "LOCAL",
    operation: "VENTA",
    price: 140000,
    currency: "USD",
    address: "Av. Corrientes 850",
    neighborhood: "Microcentro",
    city: "Buenos Aires",
    lat: -34.6045,
    lng: -58.3799,
    coveredArea: 60,
    totalArea: 75,
    rooms: 1,
    bedrooms: 0,
    bathrooms: 1,
    parking: false,
    age: 50,
    status: "DISPONIBLE",
    featured: false,
    published: true,
    imageCount: 4,
  },
  {
    title: "Terreno en zona de countries, Pilar",
    description:
      "Lote en esquina dentro de barrio privado con doble frente, listo para construir. Reglamento de edificación flexible y club house con pileta.",
    type: "TERRENO",
    operation: "VENTA",
    price: 95000,
    currency: "USD",
    address: "Lote 234, Barrio Privado Estancias",
    neighborhood: "Villa Rosa",
    city: "Pilar",
    lat: -34.3897,
    lng: -58.8925,
    coveredArea: null,
    totalArea: 900,
    rooms: null,
    bedrooms: null,
    bathrooms: null,
    parking: false,
    age: null,
    status: "DISPONIBLE",
    featured: false,
    published: true,
    imageCount: 4,
  },
  {
    title: "Oficina premium en Puerto Madero",
    description:
      "Piso completo con vista al río, terminaciones corporativas, pisos técnicos y aire acondicionado central. Cochera incluida.",
    type: "OFICINA",
    operation: "ALQUILER",
    price: 1800,
    currency: "USD",
    address: "Juana Manso 500",
    neighborhood: "Puerto Madero",
    city: "Buenos Aires",
    lat: -34.6112,
    lng: -58.3628,
    coveredArea: 140,
    totalArea: 140,
    rooms: 4,
    bedrooms: 0,
    bathrooms: 2,
    parking: true,
    age: 8,
    status: "DISPONIBLE",
    featured: true,
    published: true,
    imageCount: 5,
  },
  {
    title: "Departamento de categoría en Recoleta",
    description:
      "Piso alto con vista despejada, 4 ambientes con dependencia, calidad edilicia excepcional. Edificio con pileta, gimnasio y solarium.",
    type: "DEPARTAMENTO",
    operation: "VENTA",
    price: 320000,
    currency: "USD",
    address: "Av. Alvear 1720",
    neighborhood: "Recoleta",
    city: "Buenos Aires",
    lat: -34.5885,
    lng: -58.3925,
    coveredArea: 130,
    totalArea: 138,
    rooms: 4,
    bedrooms: 3,
    bathrooms: 2,
    parking: true,
    age: 10,
    status: "DISPONIBLE",
    featured: true,
    published: true,
    imageCount: 6,
  },
  {
    title: "Casa de dos plantas en Adrogué",
    description:
      "Casa familiar en zona arbolada, living con hogar a leña, cochera para dos autos y amplio parque con árboles frutales.",
    type: "CASA",
    operation: "VENTA",
    price: 275000,
    currency: "USD",
    address: "Calle Alsina 320",
    neighborhood: "Adrogué",
    city: "Almirante Brown",
    lat: -34.7997,
    lng: -58.3897,
    coveredArea: 210,
    totalArea: 500,
    rooms: 6,
    bedrooms: 4,
    bathrooms: 3,
    parking: true,
    age: 30,
    status: "DISPONIBLE",
    featured: false,
    published: true,
    imageCount: 5,
  },
  {
    title: "PH interno reciclado en Caballito",
    description:
      "PH al fondo, totalmente reciclado, muy silencioso. Living comedor con salida a patio, cocina integrada. Ideal para pareja o inversor.",
    type: "PH",
    operation: "ALQUILER",
    price: 380000,
    currency: "ARS",
    address: "Rojas 550",
    neighborhood: "Caballito",
    city: "Buenos Aires",
    lat: -34.6178,
    lng: -58.4386,
    coveredArea: 55,
    totalArea: 60,
    rooms: 2,
    bedrooms: 1,
    bathrooms: 1,
    parking: false,
    age: 45,
    status: "DISPONIBLE",
    featured: false,
    published: true,
    imageCount: 4,
  },
  {
    title: "Monoambiente ideal inversión en Almagro",
    description:
      "Monoambiente funcional a estrenar, con balcón y placard empotrado. A pasos de subte y avenida principal, excelente renta.",
    type: "DEPARTAMENTO",
    operation: "VENTA",
    price: 78000,
    currency: "USD",
    address: "Av. Rivadavia 4100",
    neighborhood: "Almagro",
    city: "Buenos Aires",
    lat: -34.6118,
    lng: -58.4234,
    coveredArea: 28,
    totalArea: 30,
    rooms: 1,
    bedrooms: 0,
    bathrooms: 1,
    parking: false,
    age: 2,
    status: "DISPONIBLE",
    featured: false,
    published: true,
    imageCount: 4,
  },
  {
    title: "Casa quinta con pileta en Escobar",
    description:
      "Casa quinta sobre lote de 1200 m², pileta con deck, quincho cerrado con parrilla y cancha de fútbol tenis. Ideal para descanso de fin de semana.",
    type: "CASA",
    operation: "VENTA",
    price: 310000,
    currency: "USD",
    address: "Ruta 25, km 4.5",
    neighborhood: "Maschwitz",
    city: "Escobar",
    lat: -34.3728,
    lng: -58.7508,
    coveredArea: 220,
    totalArea: 1200,
    rooms: 7,
    bedrooms: 4,
    bathrooms: 3,
    parking: true,
    age: 12,
    status: "VENDIDO",
    featured: false,
    published: true,
    imageCount: 5,
  },
  {
    title: "Oficina en edificio corporativo en Belgrano",
    description:
      "Oficina de dos ambientes en piso alto, totalmente equipada, con recepción y sala de reuniones. Excelente conectividad de transporte.",
    type: "OFICINA",
    operation: "VENTA",
    price: 195000,
    currency: "USD",
    address: "Av. Cabildo 1890",
    neighborhood: "Belgrano",
    city: "Buenos Aires",
    lat: -34.5641,
    lng: -58.4531,
    coveredArea: 85,
    totalArea: 90,
    rooms: 3,
    bedrooms: 0,
    bathrooms: 1,
    parking: true,
    age: 15,
    status: "DISPONIBLE",
    featured: false,
    published: true,
    imageCount: 4,
  },
  {
    title: "Departamento con amenities en Núñez",
    description:
      "3 ambientes en torre con vista abierta, amenities completos: pileta, gimnasio, SUM y laundry. A metros de la Costanera y accesos a autopistas.",
    type: "DEPARTAMENTO",
    operation: "ALQUILER",
    price: 520000,
    currency: "ARS",
    address: "Av. Libertador 6400",
    neighborhood: "Núñez",
    city: "Buenos Aires",
    lat: -34.5453,
    lng: -58.4622,
    coveredArea: 88,
    totalArea: 95,
    rooms: 3,
    bedrooms: 2,
    bathrooms: 2,
    parking: true,
    age: 5,
    status: "DISPONIBLE",
    featured: true,
    published: true,
    imageCount: 5,
  },
];

const testimonials = [
  {
    name: "Marina Gómez",
    role: "Compró en Belgrano",
    content:
      "El equipo nos acompañó en todo el proceso, desde la búsqueda hasta la escrituración. Muy profesionales y siempre disponibles para responder dudas.",
    order: 0,
  },
  {
    name: "Diego Fernández",
    role: "Alquiló en Palermo",
    content:
      "Encontré el departamento ideal en menos de dos semanas. La atención fue excelente y el proceso de firma súper simple.",
    order: 1,
  },
  {
    name: "Lucía Álvarez",
    role: "Vendió su casa en San Isidro",
    content:
      "Vendimos nuestra casa familiar a un precio justo y en tiempo récord. Nos sentimos acompañados en cada paso.",
    order: 2,
  },
  {
    name: "Roberto Pérez",
    role: "Invirtió en Puerto Madero",
    content:
      "Como inversor busco confianza y transparencia. Esta inmobiliaria cumplió con todo lo prometido y más.",
    order: 3,
  },
];

async function main() {
  console.log("Seeding database...");

  await prisma.lead.deleteMany();
  await prisma.propertyImage.deleteMany();
  await prisma.property.deleteMany();
  await prisma.testimonial.deleteMany();
  await prisma.siteConfig.deleteMany();

  await prisma.siteConfig.create({ data: DEFAULT_SITE_CONFIG });

  for (const t of testimonials) {
    await prisma.testimonial.create({ data: t });
  }

  for (const [index, { imageCount, ...property }] of properties.entries()) {
    const baseSlug = slugify(
      `${property.title}-${property.neighborhood}`,
    );

    await prisma.property.create({
      data: {
        ...property,
        slug: baseSlug,
        images: {
          create: propertyImages(index, imageCount ?? 4),
        },
      },
    });
  }

  console.log(`Seeded ${properties.length} properties, ${testimonials.length} testimonials and site config.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
