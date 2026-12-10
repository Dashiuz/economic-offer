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
    name: "Conjunto Residencial Cedro",
    subtitle: "Propuesta de Seguridad Electrónica y Control de Acceso",
    quoteNumber: "Pendiente",
    date: "Próximamente",
    status: "draft",
    template: "draft",
  },
];
