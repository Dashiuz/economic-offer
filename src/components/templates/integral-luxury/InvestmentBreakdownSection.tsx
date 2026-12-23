"use client";

import { useId, useMemo, useState } from "react";
import { Building2, CheckCircle2, Search } from "lucide-react";
import { formatCOP } from "@/lib/format";
import type {
  IntegralFinancialSummary,
  InvestmentSystemItem,
} from "@/types/proposal";

type FilterMode = "all" | "top3" | "hw" | "obra";

interface InvestmentBreakdownSectionProps {
  quoteNumber: string;
  systems: InvestmentSystemItem[];
  financialSummary: IntegralFinancialSummary;
}

const DONUT_RADIUS = 78;
const DONUT_CIRCUMFERENCE = Number((2 * Math.PI * DONUT_RADIUS).toFixed(2));

const FILTER_OPTIONS: { id: FilterMode; label: string }[] = [
  { id: "all", label: "Ver Todos (6)" },
  { id: "top3", label: "Top 3 Inversión (70,4%)" },
  { id: "hw", label: "Equipos y Red" },
  { id: "obra", label: "Obra y Servicios" },
];

export default function InvestmentBreakdownSection({
  quoteNumber,
  systems,
  financialSummary,
}: InvestmentBreakdownSectionProps) {
  const [selectedId, setSelectedId] = useState<string>(systems[0]?.id ?? "01");
  const [filterMode, setFilterMode] = useState<FilterMode>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const searchId = useId();
  const captionId = useId();

  const activeSystem =
    systems.find((item) => item.id === selectedId) ?? systems[0];

  const donutSegments = useMemo(() => {
    return systems.reduce<
      (InvestmentSystemItem & { segmentLength: number; dashOffset: number })[]
    >((acc, sys) => {
      const prevTotal = acc.reduce((sum, item) => sum + item.segmentLength, 0);
      const segmentLength = Number(
        ((sys.percentage / 100) * DONUT_CIRCUMFERENCE).toFixed(2)
      );
      const dashOffset = Number((-prevTotal).toFixed(2));
      return [...acc, { ...sys, segmentLength, dashOffset }];
    }, []);
  }, [systems]);

  const filteredSystems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return systems.filter((sys) => {
      const matchesFilter =
        filterMode === "all" ||
        (filterMode === "top3" && sys.isTop3) ||
        (filterMode === "hw" && sys.category === "hw") ||
        (filterMode === "obra" && sys.category === "obra");
      if (!matchesFilter) return false;
      if (!q) return true;
      return (
        sys.name.toLowerCase().includes(q) ||
        sys.id.toLowerCase().includes(q) ||
        sys.bullets.some((b) => b.toLowerCase().includes(q))
      );
    });
  }, [systems, filterMode, searchQuery]);

  const filteredSubtotal = useMemo(
    () => filteredSystems.reduce((sum, sys) => sum + sys.subtotal, 0),
    [filteredSystems]
  );

  const filteredPct = useMemo(
    () =>
      Number(
        filteredSystems.reduce((sum, sys) => sum + sys.percentage, 0).toFixed(1)
      ),
    [filteredSystems]
  );

  return (
    <section
      id="inversion"
      className="relative border-t border-white/6 py-16 sm:py-20"
    >
      <div className="domus-container">
        <div className="max-w-3xl">
          <p className="font-mono text-xs font-semibold tracking-[0.2em] text-[#D4AF37] uppercase sm:text-sm">
            04 · Distribución de la Inversión
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-[-0.025em] text-slate-50 sm:text-4xl">
            Participación Porcentual por Frente de Trabajo
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-400">
            Haz clic en cualquier segmento del gráfico o en las barras laterales
            para inspeccionar el alcance exacto y el peso porcentual sobre la
            base gravable de{" "}
            <strong className="font-mono text-slate-200 tabular-nums">
              {formatCOP(financialSummary.subtotal)} COP
            </strong>{" "}
            (antes de IVA).
          </p>
        </div>

        {/* 4 Top Financial KPI Cards */}
        <div className="print-cols-2 mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <article className="luxury-card rounded-2xl p-5">
            <p className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
              Base Gravable (Antes de IVA)
            </p>
            <p className="mt-2 font-mono text-2xl font-bold text-slate-100 tabular-nums">
              {formatCOP(financialSummary.subtotal)}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              6 frentes de trabajo · 100,0%
            </p>
          </article>

          <article className="luxury-card rounded-2xl p-5">
            <p className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
              IVA (19% — Art. 454 E.T.)
            </p>
            <p className="mt-2 font-mono text-2xl font-bold text-[#7DD3FC] tabular-nums">
              {formatCOP(financialSummary.ivaAmount)}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Sobre subtotal base gravable
            </p>
          </article>

          <article className="luxury-card rounded-2xl border-[#D4AF37]/35 p-5">
            <p className="text-xs font-semibold tracking-wider text-[#F3E5AB] uppercase">
              Total Neto a Pagar
            </p>
            <p className="text-gold-gradient mt-2 font-mono text-2xl font-bold tabular-nums">
              {formatCOP(financialSummary.total)}
            </p>
            <p className="mt-1 text-xs text-slate-400">
              COP · IVA incluido · Precio fijo
            </p>
          </article>

          <article className="luxury-card rounded-2xl border-[#10B981]/30 p-5">
            <p className="text-xs font-semibold tracking-wider text-[#6EE7B7] uppercase">
              Anticipo Inicial (50%)
            </p>
            <p className="mt-2 font-mono text-2xl font-bold text-[#6EE7B7] tabular-nums">
              {formatCOP(financialSummary.advance50Percent)}
            </p>
            <p className="mt-1 font-mono text-xs text-slate-400 tabular-nums">
              Saldo 50%: {formatCOP(financialSummary.balance50Percent)}
            </p>
          </article>
        </div>

        {/* Per-apartment informative strip (321 aptos) */}
        <div className="mt-4 flex flex-col justify-between gap-4 rounded-2xl border border-[#10B981]/25 bg-[#10B981]/[0.06] px-5 py-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#10B981]/35 bg-[#10B981]/12 text-[#6EE7B7]">
              <Building2 className="h-5 w-5" />
            </span>
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#6EE7B7] uppercase">
                Referencia Informativa por Apartamento
              </p>
              <p className="text-sm text-slate-300">
                Estimado dividiendo el total con IVA entre los{" "}
                <strong className="text-slate-100">
                  {financialSummary.apartmentsCount} apartamentos
                </strong>{" "}
                del Conjunto Residencial Cedro Verde.
              </p>
            </div>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-6">
            <div>
              <p className="text-[11px] font-medium text-slate-400 uppercase">
                Total / Apto (IVA incl.)
              </p>
              <p className="font-mono text-xl font-bold text-[#F3E5AB] tabular-nums">
                {formatCOP(financialSummary.totalPerApartment)}
              </p>
            </div>
            <div className="border-l border-white/12 pl-6">
              <p className="text-[11px] font-medium text-slate-400 uppercase">
                Por Cuota (50% / 50%)
              </p>
              <p className="font-mono text-xl font-bold text-[#6EE7B7] tabular-nums">
                {formatCOP(financialSummary.installmentPerApartment)}
              </p>
            </div>
          </div>
        </div>

        {/* Interactive Donut + Bars + Detail Panel */}
        <div className="luxury-card mt-8 rounded-3xl p-6 sm:p-8">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            {/* SVG Donut */}
            <div className="flex flex-col items-center justify-center lg:col-span-4">
              <div className="relative h-64 w-64 sm:h-72 sm:w-72">
                <svg
                  viewBox="0 0 220 220"
                  role="img"
                  aria-label="Distribución porcentual de la inversión por frente de trabajo"
                  className="h-full w-full -rotate-90"
                >
                  <circle
                    cx="110"
                    cy="110"
                    r={DONUT_RADIUS}
                    fill="none"
                    stroke="rgba(255,255,255,0.06)"
                    strokeWidth="24"
                  />
                  {donutSegments.map((seg) => {
                    const isActive = seg.id === activeSystem.id;
                    return (
                      <circle
                        key={seg.id}
                        cx="110"
                        cy="110"
                        r={DONUT_RADIUS}
                        fill="none"
                        stroke={seg.accentColor}
                        strokeWidth={isActive ? 30 : 24}
                        strokeDasharray={`${seg.segmentLength} ${DONUT_CIRCUMFERENCE}`}
                        strokeDashoffset={seg.dashOffset}
                        opacity={isActive ? 1 : 0.72}
                        className="cursor-pointer transition-all duration-300"
                        onClick={() => setSelectedId(seg.id)}
                        onMouseEnter={() => setSelectedId(seg.id)}
                      />
                    );
                  })}
                </svg>

                <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-8 text-center">
                  <span
                    className="font-mono text-3xl font-bold tabular-nums"
                    style={{ color: activeSystem.accentColor }}
                  >
                    {activeSystem.percentage.toFixed(1).replace(".", ",")}%
                  </span>
                  <span className="mt-1 line-clamp-2 text-xs font-semibold text-slate-200">
                    {activeSystem.name}
                  </span>
                  <span className="mt-1 font-mono text-xs font-bold text-[#F3E5AB] tabular-nums">
                    {formatCOP(activeSystem.subtotal)}
                  </span>
                </div>
              </div>
              <p className="mt-2 font-mono text-xs text-slate-400">
                Top 3 frentes concentran el{" "}
                <strong className="text-[#6EE7B7]">
                  {financialSummary.top3Percentage.toFixed(1).replace(".", ",")}%
                </strong>{" "}
                de la base
              </p>
            </div>

            {/* Bars + Technical Detail */}
            <div className="space-y-4 lg:col-span-8">
              <div className="space-y-2.5">
                {systems.map((sys) => {
                  const isActive = sys.id === activeSystem.id;
                  return (
                    <button
                      key={sys.id}
                      type="button"
                      onClick={() => setSelectedId(sys.id)}
                      onMouseEnter={() => setSelectedId(sys.id)}
                      aria-pressed={isActive}
                      className={`w-full rounded-2xl border p-3.5 text-left transition ${
                        isActive
                          ? "border-[#10B981]/50 bg-[#10B981]/[0.08]"
                          : "border-white/8 bg-[#090A0F]/60 hover:border-white/20"
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                        <div className="flex min-w-0 items-center gap-2.5">
                          <span
                            className="inline-flex h-6 w-7 shrink-0 items-center justify-center rounded-md font-mono text-[11px] font-bold text-[#090A0F]"
                            style={{ backgroundColor: sys.accentColor }}
                          >
                            {sys.id}
                          </span>
                          <span className="truncate font-semibold text-slate-100">
                            {sys.name}
                          </span>
                        </div>
                        <div className="flex items-center gap-3 font-mono text-xs tabular-nums sm:text-sm">
                          <span className="font-semibold text-slate-200">
                            {formatCOP(sys.subtotal)}
                          </span>
                          <span
                            className="min-w-12 text-right font-bold"
                            style={{ color: sys.accentColor }}
                          >
                            {sys.percentage.toFixed(1).replace(".", ",")}%
                          </span>
                        </div>
                      </div>
                      <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white/[0.06]">
                        <div
                          className="h-full rounded-full transition-all duration-500"
                          style={{
                            width: `${(sys.percentage / 30) * 100}%`,
                            maxWidth: "100%",
                            backgroundColor: sys.accentColor,
                          }}
                        />
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Active system dark detail bullets */}
              <div className="rounded-2xl border border-white/10 bg-[#090A0F]/90 p-5">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/8 pb-3">
                  <h3 className="text-base font-bold text-slate-100">
                    Ítem {activeSystem.id} · {activeSystem.name}
                  </h3>
                  <span className="rounded-full border border-white/12 bg-white/[0.04] px-2.5 py-0.5 font-mono text-xs text-slate-300">
                    {activeSystem.category === "hw"
                      ? "Equipos y Red"
                      : "Obra y Servicios"}
                  </span>
                </div>
                <ul className="mt-3 space-y-2">
                  {activeSystem.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-sm text-slate-300"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0"
                        style={{ color: activeSystem.accentColor }}
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Executive Commercial Table */}
        <div className="luxury-card mt-8 rounded-3xl p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
            <div>
              <h3 className="text-lg font-bold text-slate-100 sm:text-xl">
                Resumen Comercial Ejecutivo — Cotización {quoteNumber}
              </h3>
              <p className="mt-1 text-xs text-slate-400">
                Valores oficiales de venta antes de IVA en pesos colombianos (COP).
              </p>
            </div>

            <div className="no-print relative w-full lg:max-w-xs">
              <label htmlFor={searchId} className="visually-hidden">
                Buscar frente de trabajo o equipo
              </label>
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
              />
              <input
                id={searchId}
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar cámara, fibra, UPS, vidrio..."
                className="w-full rounded-xl border border-white/12 bg-[#090A0F]/90 py-2.5 pr-4 pl-10 text-sm text-slate-100 placeholder:text-slate-500 focus:border-[#10B981]/60 focus:outline-none"
              />
            </div>
          </div>

          <div className="no-print mt-4 flex flex-wrap gap-2">
            {FILTER_OPTIONS.map((opt) => {
              const active = filterMode === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setFilterMode(opt.id)}
                  aria-pressed={active}
                  className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                    active
                      ? "border-[#10B981]/50 bg-[#10B981]/15 text-[#6EE7B7]"
                      : "border-white/12 bg-white/[0.04] text-slate-300 hover:border-white/25 hover:text-slate-100"
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          <div
            tabIndex={0}
            role="region"
            aria-labelledby={captionId}
            className="quote-table-region mt-5 rounded-2xl border border-white/10 bg-[#090A0F]/65"
          >
            <table className="quote-responsive-table w-full text-left text-sm">
              <caption
                id={captionId}
                className="border-b border-white/8 px-4 py-3 text-left font-mono text-xs text-slate-300 tabular-nums"
              >
                Mostrando {filteredSystems.length} de {systems.length} frentes ·
                Subtotal filtrado:{" "}
                <strong className="text-[#F3E5AB]">
                  {formatCOP(filteredSubtotal)}
                </strong>{" "}
                ({filteredPct.toFixed(1).replace(".", ",")}%)
              </caption>
              <thead>
                <tr className="border-b border-white/10 text-xs font-semibold tracking-wider text-slate-400 uppercase">
                  <th scope="col" className="px-4 py-3">
                    Ítem
                  </th>
                  <th scope="col" className="px-4 py-3">
                    Sistema / Frente de Trabajo
                  </th>
                  <th scope="col" className="px-4 py-3">
                    Alcance Principal
                  </th>
                  <th scope="col" className="px-4 py-3 text-right">
                    Valor Antes de IVA
                  </th>
                  <th scope="col" className="px-4 py-3 text-right">
                    % Part.
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/6">
                {filteredSystems.length === 0 ? (
                  <tr>
                    <td
                      colSpan={5}
                      className="px-4 py-8 text-center text-sm text-slate-400"
                    >
                      No se encontraron frentes de trabajo para &ldquo;
                      {searchQuery}&rdquo;.
                    </td>
                  </tr>
                ) : (
                  filteredSystems.map((sys) => (
                    <tr
                      key={sys.id}
                      onClick={() => setSelectedId(sys.id)}
                      className="cursor-pointer transition hover:bg-white/[0.03]"
                    >
                      <th
                        scope="row"
                        className="whitespace-nowrap px-4 py-3.5 font-mono text-xs font-bold text-[#6EE7B7]"
                      >
                        {sys.id}
                      </th>
                      <td
                        data-label="Sistema"
                        className="px-4 py-3.5 font-semibold text-slate-100"
                      >
                        {sys.name}
                      </td>
                      <td
                        data-label="Alcance"
                        className="max-w-md px-4 py-3.5 text-xs leading-relaxed text-slate-400"
                      >
                        {sys.bullets[0]}
                      </td>
                      <td
                        data-label="Valor Antes de IVA"
                        className="whitespace-nowrap px-4 py-3.5 text-right font-mono font-semibold text-slate-100 tabular-nums"
                      >
                        {formatCOP(sys.subtotal)}
                      </td>
                      <td
                        data-label="% Part."
                        className="whitespace-nowrap px-4 py-3.5 text-right font-mono font-bold tabular-nums"
                        style={{ color: sys.accentColor }}
                      >
                        {sys.percentage.toFixed(1).replace(".", ",")}%
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
              <tfoot className="border-t-2 border-[#D4AF37]/30 bg-[#0D1018]">
                <tr>
                  <td
                    colSpan={3}
                    className="px-4 py-3 text-xs font-semibold tracking-wider text-slate-300 uppercase"
                  >
                    Subtotal Base Gravable (Antes de IVA)
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-right font-mono text-sm font-bold text-slate-100 tabular-nums">
                    {formatCOP(financialSummary.subtotal)}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-right font-mono text-sm font-bold text-slate-300 tabular-nums">
                    100,0%
                  </td>
                </tr>
                <tr className="border-t border-white/8">
                  <td
                    colSpan={3}
                    className="px-4 py-3 text-xs font-semibold tracking-wider text-slate-400 uppercase"
                  >
                    IVA (19% sobre base gravable — Art. 454 E.T.)
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-right font-mono text-sm font-semibold text-[#7DD3FC] tabular-nums">
                    {formatCOP(financialSummary.ivaAmount)}
                  </td>
                  <td className="px-4 py-3 text-right font-mono text-xs text-slate-500">
                    —
                  </td>
                </tr>
                <tr className="border-t border-[#D4AF37]/35 bg-[#D4AF37]/[0.07]">
                  <td
                    colSpan={3}
                    className="px-4 py-4 text-sm font-bold tracking-wide text-[#F3E5AB] uppercase"
                  >
                    Total Neto a Pagar (COP — IVA Incluido)
                  </td>
                  <td className="whitespace-nowrap px-4 py-4 text-right font-mono text-lg font-bold text-gold-gradient tabular-nums">
                    {formatCOP(financialSummary.total)}
                  </td>
                  <td className="whitespace-nowrap px-4 py-4 text-right font-mono text-sm font-bold text-[#F3E5AB] tabular-nums">
                    100%
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
