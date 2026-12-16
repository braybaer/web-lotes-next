export type ListingCategory = "vehiculo" | "lote";

export type IllustrationVariant =
  | "suv"
  | "pickup"
  | "sedan"
  | "lote-campestre"
  | "lote-urbano"
  | "lote-comercial";

export interface Listing {
  id: string;
  title: string;
  category: ListingCategory;
  variant: IllustrationVariant;
  price: number;
  location: string;
  badge?: string;
  description: string;
  highlights: string[];
  specs: {
    label: string;
    value: string;
  }[];
}

export const WHATSAPP_NUMBER = "573001234567";

export function buildWhatsAppUrl(itemTitle?: string): string {
  const text = itemTitle
    ? `Hola, estoy interesado en: ${itemTitle}. ¿Podrían brindarme más información?`
    : "Hola, quisiera recibir información sobre los vehículos y lotes disponibles.";
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

export const LISTINGS: Listing[] = [
  {
    id: "veh-1",
    title: "Toyota Fortuner SW4 4x4",
    category: "vehiculo",
    variant: "suv",
    price: 42500,
    location: "Medellín, El Poblado",
    badge: "Destacado",
    description:
      "Único dueño, mantenimientos al día en concesionario autorizado. Excelente estado mecánico y estético, lista para traspaso inmediato.",
    highlights: [
      "Revisión técnico-mecánica y SOAT vigentes",
      "7 puestos en cuero, cámara 360°",
      "Historial verificado sin siniestros",
    ],
    specs: [
      { label: "Año", value: "2022" },
      { label: "Kilometraje", value: "38,400 km" },
      { label: "Transmisión", value: "Automática 4x4" },
    ],
  },
  {
    id: "lote-1",
    title: "Lote Campestre Vista Verde",
    category: "lote",
    variant: "lote-campestre",
    price: 58000,
    location: "Rionegro, Llanogrande",
    badge: "Oportunidad",
    description:
      "Terreno plano con vista panorámica, rodeado de naturaleza y fácil acceso por vía pavimentada. Ideal para casa de descanso o inversión.",
    highlights: [
      "Escritura pública al día (100% desenglobado)",
      "Acometida de agua y energía en el lindero",
      "Portería y vía de acceso asfaltada",
    ],
    specs: [
      { label: "Área", value: "2,400 m²" },
      { label: "Servicios", value: "Agua y Luz" },
      { label: "Uso", value: "Residencial" },
    ],
  },
  {
    id: "veh-2",
    title: "Ford Ranger XLT 3.2 Diésel",
    category: "vehiculo",
    variant: "pickup",
    price: 31900,
    location: "Bogotá, Usaquén",
    badge: "Disponible",
    description:
      "Pickup robusta ideal para trabajo y ciudad. Llantas nuevas, carpa marítima instalada y peritaje aprobado.",
    highlights: [
      "Peritaje reciente disponible",
      "Control de tracción y asistencia en pendiente",
      "Impuestos al día, lista para entrega",
    ],
    specs: [
      { label: "Año", value: "2021" },
      { label: "Kilometraje", value: "54,000 km" },
      { label: "Combustible", value: "Diésel 4x4" },
    ],
  },
  {
    id: "lote-2",
    title: "Lote Urbano Esquinero",
    category: "lote",
    variant: "lote-urbano",
    price: 74000,
    location: "Cali, Pance",
    badge: "Destacado",
    description:
      "Excelente lote esquinero en zona de alta valorización residencial. Topografía totalmente plana y listo para construir.",
    highlights: [
      "Todos los servicios públicos disponibles",
      "Uso mixto residencial de baja densidad",
      "Cerca de colegios y centros comerciales",
    ],
    specs: [
      { label: "Área", value: "650 m²" },
      { label: "Frente", value: "22 metros" },
      { label: "Topografía", value: "100% Plana" },
    ],
  },
  {
    id: "veh-3",
    title: "Mazda 3 Grand Touring",
    category: "vehiculo",
    variant: "sedan",
    price: 21800,
    location: "Medellín, Laureles",
    badge: "Precio Especial",
    description:
      "Sedán elegante, económico y muy confortable. Sonido Bose, techo corredizo y tapicería en cuero impecable.",
    highlights: [
      "Bajo consumo de combustible",
      "Apple CarPlay y Android Auto",
      "Duplicado de llaves y manuales",
    ],
    specs: [
      { label: "Año", value: "2020" },
      { label: "Kilometraje", value: "46,200 km" },
      { label: "Transmisión", value: "Automática" },
    ],
  },
  {
    id: "lote-3",
    title: "Lote Comercial Vía Principal",
    category: "lote",
    variant: "lote-comercial",
    price: 115000,
    location: "Pereira, Cerritos",
    badge: "Alta Valorización",
    description:
      "Ubicación estratégica sobre corredor vial principal. Ideal para bodega, local comercial, concesionario o proyecto mixto.",
    highlights: [
      "Frente amplio sobre vía nacional",
      "Certificado de uso de suelo comercial",
      "Documentación lista para firma",
    ],
    specs: [
      { label: "Área", value: "1,850 m²" },
      { label: "Uso", value: "Comercial" },
      { label: "Acceso", value: "Vía Principal" },
    ],
  },
];
