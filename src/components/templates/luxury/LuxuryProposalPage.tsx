import Image from "next/image";
import BeforeAfterShowcase from "@/components/templates/luxury/BeforeAfterShowcase";
import ClarificationsSection from "@/components/templates/luxury/ClarificationsSection";
import CommercialTerms from "@/components/templates/luxury/CommercialTerms";
import FinancialProposal from "@/components/templates/luxury/FinancialProposal";
import HeroSection from "@/components/templates/luxury/HeroSection";
import ImplementationSchedule from "@/components/templates/luxury/ImplementationSchedule";
import ZoneExplorer from "@/components/templates/luxury/ZoneExplorer";
import { formatCOP } from "@/lib/format";
import type { LuxuryProposalData } from "@/types/proposal";

export default function LuxuryProposalPage({
  proposal,
}: {
  proposal: LuxuryProposalData;
}) {
  const {
    metadata,
    hero,
    heroMetrics,
    beforeAfter,
    zones,
    engineeringPillars,
    categories,
    items,
    financialSummary,
    clarifications,
    schedule,
    commercialTerms,
  } = proposal;

  const hasBeforeAfter = Boolean(beforeAfter && beforeAfter.length > 0);
  const hasZones = Boolean(zones && zones.zones.length > 0);
  const hasClarifications = Boolean(
    clarifications && clarifications.items.length > 0
  );
  const hasSchedule = Boolean(schedule);

  const navLinks = [
    { href: "#resumen", label: "Resumen" },
    ...(hasBeforeAfter
      ? [{ href: "#transformacion", label: "Antes y Después" }]
      : []),
    ...(hasZones ? [{ href: "#zonas", label: "Zonas del Edificio" }] : []),
    { href: "#inversion", label: "Propuesta Económica" },
    ...(hasClarifications
      ? [{ href: "#aclaraciones", label: "Aclaraciones" }]
      : []),
    ...(hasSchedule ? [{ href: "#cronograma", label: "Cronograma" }] : []),
    { href: "#condiciones", label: "Condiciones" },
  ];

  return (
    <>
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
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="whitespace-nowrap rounded-lg px-2.5 py-1.5 text-[13px] font-medium text-slate-300 transition hover:bg-white/[0.06] hover:text-[#F3E5AB] 2xl:px-3 2xl:text-sm"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <a
            href="#inversion"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-[#D4AF37]/40 bg-[#D4AF37]/12 px-4 py-2 text-sm font-semibold text-[#F3E5AB] transition hover:bg-[#D4AF37]/20"
          >
            <span className="hidden sm:inline">Total:</span>
            <span className="font-mono tabular-nums">
              {formatCOP(financialSummary.total)}
            </span>
          </a>
        </div>
      </header>

      <main id="main-content" className="relative">
        <HeroSection
          metadata={metadata}
          hero={hero}
          metrics={heroMetrics}
          financialSummary={financialSummary}
          hasZonesSection={hasZones}
        />
        {hasBeforeAfter ? <BeforeAfterShowcase cases={beforeAfter!} /> : null}
        {hasZones ? (
          <ZoneExplorer
            section={zones!}
            engineeringPillars={engineeringPillars}
          />
        ) : null}
        <FinancialProposal
          metadata={metadata}
          categories={categories}
          items={items}
          financialSummary={financialSummary}
        />
        {hasClarifications ? (
          <ClarificationsSection clarifications={clarifications!} />
        ) : null}
        {hasSchedule ? <ImplementationSchedule schedule={schedule!} /> : null}
        <CommercialTerms
          metadata={metadata}
          financialSummary={financialSummary}
          commercialTerms={commercialTerms}
        />
      </main>

      <footer className="border-t border-white/8 bg-[#06070B] py-8">
        <div className="domus-container flex flex-col items-start justify-between gap-4 text-sm text-slate-500 sm:flex-row sm:items-center">
          <p>
            Propuesta #{metadata.quoteNumber} ·{" "}
            <strong className="text-slate-300">
              {metadata.client.building}
            </strong>{" "}
            ({metadata.client.address})
          </p>
          <p>
            Presentada por {metadata.provider.brandName} · {metadata.date}
          </p>
        </div>
      </footer>
    </>
  );
}
