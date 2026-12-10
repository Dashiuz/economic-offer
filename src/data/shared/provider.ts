import type { BankAccountInfo, ProviderInfo } from "@/types/proposal";

export const SHARED_PROVIDER_BASE: Omit<ProviderInfo, "whatsappUrl"> = {
  brandName: "MEGASEGURIDAD",
  legalName: "MEGASEGURIDAD LTDA",
  representative: "Rosa Coral",
  role: "Directora Comercial y de Innovación",
  address: "Carrera 9 24 38 Oficina 27-2, Bogotá D.C.",
  phone: "3006879980",
  phoneFormatted: "3006879980",
  email: "innovacion@megaseguridad.co",
  logoPath: "/images/brand/megaseguridad-logo.webp",
};

export const SHARED_BANK_ACCOUNT: BankAccountInfo = {
  bank: "BANCO DE OCCIDENTE",
  accountType: "Cuenta Corriente",
  accountNumber: "8600721157",
  holder: "MEGASEGURIDAD LTDA",
};

export function createProviderInfo(
  quoteNumber: string,
  building: string
): ProviderInfo {
  const message = `Hola, revisamos la propuesta ${quoteNumber} para ${building} y queremos coordinar los siguientes pasos.`;
  return {
    ...SHARED_PROVIDER_BASE,
    whatsappUrl: `https://wa.me/573006879980?text=${encodeURIComponent(
      message
    )}`,
  };
}
