import { createProviderInfo } from "@/data/shared/provider";
import type { DraftProposalData } from "@/types/proposal";

export const cedroProposal: DraftProposalData = {
  slug: "cedro",
  template: "draft",
  name: "Conjunto Residencial Cedro",
  subtitle: "Propuesta de Seguridad Electrónica y Control de Acceso",
  description:
    "Esta propuesta técnica y económica se encuentra actualmente en estructuración por el equipo de ingeniería de MEGASEGURIDAD.",
  provider: createProviderInfo(
    "En preparación",
    "el Conjunto Residencial Cedro"
  ),
};
