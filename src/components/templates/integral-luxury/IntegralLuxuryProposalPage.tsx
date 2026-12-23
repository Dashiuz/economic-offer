import Image from "next/image";
import BlueprintsGallerySection from "@/components/templates/integral-luxury/BlueprintsGallerySection";
import CctvDiagnosticSection from "@/components/templates/integral-luxury/CctvDiagnosticSection";
import GuaranteeAndTermsSection from "@/components/templates/integral-luxury/GuaranteeAndTermsSection";
import IntegralHeroSection from "@/components/templates/integral-luxury/IntegralHeroSection";
import IntegralScheduleSection from "@/components/templates/integral-luxury/IntegralScheduleSection";
import InvestmentBreakdownSection from "@/components/templates/integral-luxury/InvestmentBreakdownSection";
import VehicularAccessSection from "@/components/templates/integral-luxury/VehicularAccessSection";
import { formatCOP } from "@/lib/format";
import type { IntegralLuxuryProposalData } from "@/types/proposal";

const NAV_LINKS = [
  { href: "#resumen", label: "Resumen" },
  { href: "#diagnostico", label: "Diagnóstico" },
  { href: "#vehicular", label: "Acceso Vehicular" },
  { href: "#planos", label: "Planos y Anexos" },
  { href: "#inversion", label: "Inversión" },
  { href: "#cronograma", label: "Cronograma" },
  { href: "#garantia", label: "Garantía y Pago" },
] as const;

export default function IntegralLuxuryProposalPage({
  proposal,
}: {
  proposal: IntegralLuxuryProposalData;
}) {
  const {
    metadata,
    clientLogoPath,
    propertyStats,
    heroEyebrow,
    heroTitle,
    heroHighlight,
    heroSummary,
    heroMetrics,
    cctvDiagnostic,
    vehicularFocus,
    blueprints,
    beforeAfterAnexos,
    investmentSystems,
    financialSummary,
    schedule,
    commercialTerms,
  } = proposal;

  return (
    <>
      {/* Header: ONLY MEGASEGURIDAD logo + brand + client name (no Cedro Verde logo here) */}
      <header className="no-print fixed inset-x-0 top-0 z-40 border-b border-white/8 bg-[#090A0F]/85 backdrop-blur-xl">
        <div className="domus-container flex h-16 items-center justify-between gap-4">
          <a
            href="#resumen"
            className="flex shrink-0 items-center gap-3 rounded-lg py-1 focus-visible:outline-2"
          >
            <span className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-[#050608] px-2.5 py-1.5">
              <span className="relative h-8 w-8 shrink-0 sm:h-9 sm:w-9">
                <Image
                  src={metadata.provider.logoPath}
                  alt={`Logo ${metadata.provider.brandName}`}
                  fill
                  sizes="36px"
                  className="object-contain"
                />
              </span>
              <span className="text-sm font-bold tracking-[0.14em] text-slate-100 uppercase sm:text-base">
                {metadata.provider.brandName}
              </span>
            </span>
            <span className="hidden border-l border-white/12 pl-3 text-sm font-semibold tracking-wide text-slate-200 sm:inline xl:hidden 2xl:inline">
              {metadata.client.building}
            </span>
          </a>

          <nav
            aria-label="Secciones de la propuesta"
            className="hidden items-center gap-0.5 xl:flex 2xl:gap-1"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="whitespace-nowrap rounded-lg px-2.5 py-1.5 text-[13px] font-medium text-slate-300 transition hover:bg-white/[0.06] hover:text-[#6EE7B7] 2xl:px-3 2xl:text-sm"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <a
            href="#inversion"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-[#10B981]/40 bg-[#10B981]/12 px-4 py-2 text-sm font-semibold text-[#6EE7B7] transition hover:bg-[#10B981]/20"
          >
            <span className="hidden sm:inline">Total:</span>
            <span className="font-mono tabular-nums">
              {formatCOP(financialSummary.total)}
            </span>
          </a>
        </div>
      </header>

      <main id="main-content" className="relative">
        <IntegralHeroSection
          metadata={metadata}
          clientLogoPath={clientLogoPath}
          propertyStats={propertyStats}
          eyebrow={heroEyebrow}
          title={heroTitle}
          highlight={heroHighlight}
          summary={heroSummary}
          metrics={heroMetrics}
          financialSummary={financialSummary}
        />

        <CctvDiagnosticSection diagnostic={cctvDiagnostic} />

        <VehicularAccessSection vehicularFocus={vehicularFocus} />

        <BlueprintsGallerySection
          blueprints={blueprints}
          anexos={beforeAfterAnexos}
        />

        <InvestmentBreakdownSection
          quoteNumber={metadata.quoteNumber}
          systems={investmentSystems}
          financialSummary={financialSummary}
        />

        <IntegralScheduleSection schedule={schedule} />

        <GuaranteeAndTermsSection
          metadata={metadata}
          financialSummary={financialSummary}
          commercialTerms={commercialTerms}
        />
      </main>

      {/* Footer: BOTH MEGASEGURIDAD and Cedro Verde logos */}
      <footer className="border-t border-white/8 bg-[#06070B] py-10">
        <div className="domus-container flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div className="flex items-center gap-4">
            <span className="print-dark-logo inline-flex items-center gap-2.5 rounded-xl border border-white/10 bg-[#050608] px-3 py-2">
              <span className="relative h-9 w-9 shrink-0">
                <Image
                  src={metadata.provider.logoPath}
                  alt={`Logo ${metadata.provider.brandName}`}
                  fill
                  sizes="36px"
                  className="object-contain"
                />
              </span>
              <span className="text-sm font-bold tracking-[0.14em] text-slate-100 uppercase">
                {metadata.provider.brandName}
              </span>
            </span>
            <div className="text-sm text-slate-400">
              <p className="font-semibold text-slate-200">
                Propuesta #{metadata.quoteNumber} · {metadata.client.building}
              </p>
              <p className="text-xs text-slate-500">
                {metadata.provider.address} · Tel: {metadata.provider.phoneFormatted} ·{" "}
                {metadata.date}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 rounded-2xl border border-white/10 bg-[#0D1018]/90 px-4 py-2.5">
            <span className="relative h-11 w-11 shrink-0 overflow-hidden rounded-xl bg-white/95 p-1">
              <Image
                src={clientLogoPath}
                alt={`Escudo ${metadata.client.building}`}
                width={44}
                height={44}
                sizes="44px"
                className="h-full w-full object-contain"
              />
            </span>
            <div className="text-left">
              <p className="text-xs font-semibold text-slate-200">
                {metadata.client.building}
              </p>
              <p className="font-mono text-[11px] text-[#6EE7B7]">
                {propertyStats}
              </p>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
