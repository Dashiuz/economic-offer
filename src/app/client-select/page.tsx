import type { Metadata } from "next";
import AdminLoginGate from "@/components/client-select/AdminLoginGate";
import ClientSelectorGrid from "@/components/client-select/ClientSelectorGrid";
import { CLIENT_CATALOG } from "@/data/clients/catalog";
import { isAdminAuthenticated } from "@/lib/auth";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Selector de Clientes · MEGASEGURIDAD",
  description:
    "Portal privado de selección y presentación de propuestas económicas de MEGASEGURIDAD.",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function ClientSelectPage() {
  const authenticated = await isAdminAuthenticated();

  if (!authenticated) {
    return <AdminLoginGate />;
  }

  return <ClientSelectorGrid clients={CLIENT_CATALOG} />;
}
