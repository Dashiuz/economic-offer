import Image from "next/image";
import HeroSection from "@/components/HeroSection";
import BeforeAfterShowcase from "@/components/BeforeAfterShowcase";
import ZoneExplorer from "@/components/ZoneExplorer";
import FinancialProposal from "@/components/FinancialProposal";
import ClarificationsSection from "@/components/ClarificationsSection";
import ImplementationSchedule from "@/components/ImplementationSchedule";
import CommercialTerms from "@/components/CommercialTerms";
import {
  FINANCIAL_SUMMARY,
  formatCOP,
  QUOTE_METADATA,
} from "@/data/domus-quote";

const NAV_LINKS = [
  { href: "#resumen", label: "Resumen" },
  { href: "#transformacion", label: "Antes y Después" },
  { href: "#zonas", label: "Zonas del Edificio" },
  { href: "#inversion", label: "Propuesta Económica" },
  { href: "#aclaraciones", label: "Aclaraciones" },
  { href: "#cronograma", label: "Cronograma" },
  { href: "#condiciones", label: "Condiciones" },
] as const;

export default function HomePage() {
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
                  src={QUOTE_METADATA.provider.logoPath}
                  alt="Logo MEGASEGURIDAD"
                  fill
                  sizes="36px"
                  className="object-contain"
                />
              </span>
              <span className="text-sm font-bold tracking-[0.14em] text-slate-100 uppercase sm:text-base">
                {QUOTE_METADATA.provider.brandName}
              </span>
            </span>
            <span className="hidden border-l border-white/12 pl-3 text-sm font-semibold tracking-wide text-slate-200 sm:inline xl:hidden 2xl:inline">
              {QUOTE_METADATA.client.building}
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
              {formatCOP(FINANCIAL_SUMMARY.total)}
            </span>
          </a>
        </div>
      </header>

      <main id="main-content" className="relative">
        <HeroSection />
        <BeforeAfterShowcase />
        <ZoneExplorer />
        <FinancialProposal />
        <ClarificationsSection />
        <ImplementationSchedule />
        <CommercialTerms />
      </main>

      <footer className="border-t border-white/8 bg-[#06070B] py-8">
        <div className="domus-container flex flex-col items-start justify-between gap-4 text-sm text-slate-500 sm:flex-row sm:items-center">
          <p>
            Propuesta #{QUOTE_METADATA.quoteNumber} ·{" "}
            <strong className="text-slate-300">
              {QUOTE_METADATA.client.building}
            </strong>{" "}
            ({QUOTE_METADATA.client.address})
          </p>
          <p>
            Presentada por {QUOTE_METADATA.provider.brandName} ·{" "}
            {QUOTE_METADATA.date}
          </p>
        </div>
      </footer>
    </>
  );
}
