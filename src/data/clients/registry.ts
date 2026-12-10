import { cedroProposal } from "@/data/clients/cedro";
import { domusProposal } from "@/data/clients/domus";
import type { ClientProposal } from "@/types/proposal";

const CLIENT_PROPOSALS: Record<string, ClientProposal> = {
  domus: domusProposal,
  cedro: cedroProposal,
};

export function getClientProposal(slug: string): ClientProposal | undefined {
  return CLIENT_PROPOSALS[slug.toLowerCase()];
}

export function getAllClientSlugs(): string[] {
  return Object.keys(CLIENT_PROPOSALS);
}
