import type { ClientCatalogEntry } from "@/types/proposal";

export const CLIENT_CATALOG: ClientCatalogEntry[] = [
  {
    slug: "domus",
    name: "Edificio Domus",
    subtitle: "Actualización de CCTV y Control de Ingresos",
    quoteNumber: "MEGA-20261978",
    date: "22 de noviembre de 2026",
    status: "active",
    template: "luxury",
    totalAmount: 63566366,
    paymentSchemeLabel: "50% / 50% · Dto. 9%",
    thumbnail: "/images/clients/domus/hero-facade.webp",
    address: "Calle 19a #104a-53, Bogotá D.C.",
  },
  {
    slug: "cedro",
    name: "Conjunto Residencial Cedro Verde",
    subtitle:
      "Modernización Integral de CCTV IP y Control de Acceso Biométrico",
    quoteNumber: "MEGA-202602-RCC",
    date: "21 de diciembre de 2026",
    status: "active",
    template: "integral-luxury",
    totalAmount: 202473795,
    paymentSchemeLabel: "50% / 50% · Precio Fijo",
    thumbnail: "/images/clients/cedro/anexos/af-vehicular.webp",
  },
];
