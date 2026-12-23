import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Clock, Mail, MessageCircle, Phone } from "lucide-react";
import IntegralLuxuryProposalPage from "@/components/templates/integral-luxury/IntegralLuxuryProposalPage";
import LuxuryProposalPage from "@/components/templates/luxury/LuxuryProposalPage";
import { getAllClientSlugs, getClientProposal } from "@/data/clients/registry";

interface ClientPageProps {
  params: Promise<{ clientSlug: string }>;
}

export function generateStaticParams() {
  return getAllClientSlugs().map((clientSlug) => ({ clientSlug }));
}

export async function generateMetadata({
  params,
}: ClientPageProps): Promise<Metadata> {
  const { clientSlug } = await params;
  const proposal = getClientProposal(clientSlug);

  if (!proposal) {
    return {
      title: "Propuesta no encontrada · MEGASEGURIDAD",
      robots: { index: false, follow: false },
    };
  }

  if (proposal.template === "draft") {
    return {
      title: `${proposal.name} · Propuesta en Preparación | MEGASEGURIDAD`,
      description: proposal.description,
      robots: { index: false, follow: false },
    };
  }

  if (proposal.template === "integral-luxury") {
    return {
      title: `Propuesta Integral ${proposal.metadata.client.building} · Cotización #${proposal.metadata.quoteNumber}`,
      description: `Propuesta técnica y comercial integral de modernización de CCTV IP y control de acceso biométrico para ${proposal.metadata.client.building} por ${proposal.metadata.provider.brandName}.`,
      robots: { index: false, follow: false },
    };
  }

  return {
    title: `Propuesta Económica ${proposal.metadata.client.building} · Cotización #${proposal.metadata.quoteNumber}`,
    description: `Propuesta técnica y económica de ${proposal.metadata.projectTitle.toLowerCase()} para ${proposal.metadata.client.building} por ${proposal.metadata.provider.brandName}.`,
    robots: { index: false, follow: false },
  };
}

export default async function ClientProposalRoute({ params }: ClientPageProps) {
  const { clientSlug } = await params;
  const proposal = getClientProposal(clientSlug);

  if (!proposal) {
    notFound();
  }

  if (proposal.template === "luxury") {
    return <LuxuryProposalPage proposal={proposal} />;
  }

  if (proposal.template === "integral-luxury") {
    return <IntegralLuxuryProposalPage proposal={proposal} />;
  }

  return (
    <main
      id="main-content"
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-5 py-16"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-[30rem] w-[54rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.12)_0%,rgba(56,189,248,0.06)_45%,transparent_72%)] blur-3xl"
      />

      <article className="luxury-card relative w-full max-w-xl rounded-3xl border-[#D4AF37]/30 p-7 sm:p-10">
        <div className="inline-flex items-center gap-3 rounded-2xl border border-white/10 bg-[#050608] px-3.5 py-2">
          <span className="relative h-9 w-9 shrink-0">
            <Image
              src={proposal.provider.logoPath}
              alt={`Logo ${proposal.provider.brandName}`}
              fill
              sizes="36px"
              className="object-contain"
            />
          </span>
          <span className="text-base font-bold tracking-[0.14em] text-slate-100 uppercase">
            {proposal.provider.brandName}
          </span>
        </div>

        <div className="mt-6">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/35 bg-amber-400/10 px-3.5 py-1 font-mono text-xs font-semibold text-amber-300">
            <Clock className="h-3.5 w-3.5" />
            Propuesta en preparación
          </span>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl">
            {proposal.name}
          </h1>
          <p className="mt-1.5 text-base font-medium text-[#38BDF8]">
            {proposal.subtitle}
          </p>
          <p className="mt-4 text-base leading-relaxed text-slate-300">
            {proposal.description}
          </p>
        </div>

        <div className="mt-7 space-y-3 rounded-2xl border border-white/10 bg-[#090A0F]/70 p-5 text-sm text-slate-300">
          <p className="font-mono text-xs font-semibold tracking-wider text-[#D4AF37] uppercase">
            Contacto Directo · {proposal.provider.representative}
          </p>
          <p className="flex items-center gap-2.5 font-mono">
            <Phone className="h-4 w-4 text-[#D4AF37]" />
            <span>{proposal.provider.phoneFormatted}</span>
          </p>
          <p className="flex items-center gap-2.5">
            <Mail className="h-4 w-4 text-[#D4AF37]" />
            <span>{proposal.provider.email}</span>
          </p>
        </div>

        <div className="mt-6">
          <a
            href={proposal.provider.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#10B981] to-[#059669] px-5 py-3.5 text-sm font-bold text-white shadow-[0_8px_28px_rgba(16,185,129,0.25)] transition hover:brightness-110 sm:text-base"
          >
            <MessageCircle className="h-5 w-5" />
            Consultar con {proposal.provider.brandName} por WhatsApp
          </a>
        </div>
      </article>
    </main>
  );
}
