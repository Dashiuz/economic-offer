"use client";

import Image from "next/image";
import { motion, MotionConfig } from "framer-motion";
import {
  ArrowDown,
  Building2,
  CalendarClock,
  FileCheck2,
  ShieldCheck,
} from "lucide-react";
import { formatCOP } from "@/lib/format";
import type {
  HeroMetric,
  IntegralFinancialSummary,
  QuoteMetadata,
} from "@/types/proposal";

interface IntegralHeroSectionProps {
  metadata: QuoteMetadata;
  clientLogoPath: string;
  propertyStats: string;
  eyebrow: string;
  title: string;
  highlight: string;
  summary: string;
  metrics: HeroMetric[];
  financialSummary: IntegralFinancialSummary;
}

const EASE_LUXURY: [number, number, number, number] = [0.16, 1, 0.3, 1];

const METRIC_ACCENT_CLASSES = {
  emerald: {
    border: "border-[#10B981]/25 hover:border-[#10B981]/55",
    value: "text-[#6EE7B7]",
    dot: "bg-[#10B981]",
  },
  cyan: {
    border: "border-[#38BDF8]/25 hover:border-[#38BDF8]/55",
    value: "text-[#7DD3FC]",
    dot: "bg-[#38BDF8]",
  },
  gold: {
    border: "border-[#D4AF37]/25 hover:border-[#D4AF37]/55",
    value: "text-gold-gradient",
    dot: "bg-[#D4AF37]",
  },
} as const;

export default function IntegralHeroSection({
  metadata,
  clientLogoPath,
  propertyStats,
  eyebrow,
  title,
  highlight,
  summary,
  metrics,
  financialSummary,
}: IntegralHeroSectionProps) {
  return (
    <MotionConfig reducedMotion="user">
      <section
        id="resumen"
        className="relative overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-20"
      >
        {/* Subtle atmospheric emerald + gold radial glows */}
        <div
          aria-hidden="true"
          className="print-hide-overlay pointer-events-none absolute -top-28 left-1/2 h-[34rem] w-[66rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(16,185,129,0.14)_0%,rgba(56,189,248,0.06)_38%,rgba(212,175,55,0.08)_60%,transparent_76%)] blur-3xl"
        />

        <div className="domus-container relative">
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left narrative column */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: EASE_LUXURY }}
              className="lg:col-span-7"
            >
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#10B981]/35 bg-[#10B981]/12 px-3.5 py-1 font-mono text-xs font-semibold text-[#6EE7B7]">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  {eyebrow}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1 text-xs font-medium text-slate-300">
                  <Building2 className="h-3.5 w-3.5 text-[#38BDF8]" />
                  {propertyStats}
                </span>
              </div>

              <h1 className="mt-6 text-3xl font-bold tracking-[-0.03em] text-slate-50 sm:text-5xl sm:leading-[1.08] lg:text-[3.35rem]">
                {title}{" "}
                <span className="text-emerald-gold-gradient">{highlight}</span>
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                {summary}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-sm text-slate-400">
                <span className="inline-flex items-center gap-2">
                  <FileCheck2 className="h-4 w-4 text-[#10B981]" />
                  <span>
                    Cliente:{" "}
                    <strong className="font-semibold text-slate-200">
                      {metadata.client.building}
                    </strong>
                  </span>
                </span>
                <span className="inline-flex items-center gap-2">
                  <CalendarClock className="h-4 w-4 text-[#D4AF37]" />
                  <span>
                    Emitida: {metadata.date} · Validez {metadata.validityDays}{" "}
                    días
                  </span>
                </span>
              </div>

              <div className="no-print mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#diagnostico"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#10B981] to-[#059669] px-5 py-3 text-sm font-bold text-white shadow-[0_10px_30px_rgba(16,185,129,0.28)] transition hover:brightness-110"
                >
                  <span>Explorar Diagnóstico y Planos</span>
                  <ArrowDown className="h-4 w-4" />
                </a>
                <a
                  href="#inversion"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#D4AF37]/40 bg-[#D4AF37]/10 px-5 py-3 text-sm font-semibold text-[#F3E5AB] transition hover:bg-[#D4AF37]/20"
                >
                  <span>Ver Resumen Económico</span>
                </a>
              </div>
            </motion.div>

            {/* Right emblem + financial anchor card */}
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: EASE_LUXURY }}
              className="lg:col-span-5"
            >
              <div className="luxury-card relative overflow-hidden rounded-3xl border-[#10B981]/30 p-6 sm:p-7">
                <div
                  aria-hidden="true"
                  className="print-hide-overlay pointer-events-none absolute -top-20 -right-20 h-52 w-52 rounded-full bg-[radial-gradient(circle,rgba(16,185,129,0.2)_0%,transparent_70%)] blur-2xl"
                />

                {/* Official Cedro Verde logo integrated into Hero */}
                <div className="relative flex items-center gap-4 border-b border-white/10 pb-5">
                  <div className="relative flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl border border-[#10B981]/35 bg-white/95 p-2 shadow-[0_8px_28px_rgba(16,185,129,0.18)] sm:h-28 sm:w-28">
                    <Image
                      src={clientLogoPath}
                      alt={`Logo oficial ${metadata.client.building}`}
                      width={112}
                      height={112}
                      priority
                      fetchPriority="high"
                      sizes="112px"
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-xs font-semibold tracking-[0.16em] text-[#6EE7B7] uppercase">
                      Propuesta Oficial
                    </p>
                    <p className="mt-1 text-lg font-bold text-slate-50 sm:text-xl">
                      {metadata.client.building}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      {metadata.client.audience}
                    </p>
                  </div>
                </div>

                {/* Financial Headline Block */}
                <div className="relative mt-5 space-y-4">
                  <div>
                    <p className="text-xs font-semibold tracking-[0.14em] text-slate-400 uppercase">
                      Inversión Total (IVA Incluido)
                    </p>
                    <p className="text-gold-gradient mt-1 font-mono text-3xl font-bold tracking-tight tabular-nums sm:text-4xl">
                      {formatCOP(financialSummary.total)}
                    </p>
                    <p className="mt-1 font-mono text-xs text-slate-400 tabular-nums">
                      Base gravable: {formatCOP(financialSummary.subtotal)} + IVA
                      19% ({formatCOP(financialSummary.ivaAmount)})
                    </p>
                  </div>

                  <div className="print-cols-2 grid grid-cols-2 gap-3 rounded-2xl border border-white/10 bg-[#090A0F]/80 p-3.5">
                    <div>
                      <p className="text-[11px] font-medium text-slate-400 uppercase">
                        Esquema 50% / 50%
                      </p>
                      <p className="mt-0.5 font-mono text-sm font-bold text-slate-100 tabular-nums sm:text-base">
                        {formatCOP(financialSummary.advance50Percent)}
                      </p>
                      <p className="text-[11px] text-slate-500">
                        Anticipo inicial
                      </p>
                    </div>
                    <div className="border-l border-white/10 pl-3">
                      <p className="text-[11px] font-medium text-[#6EE7B7] uppercase">
                        Promedio / Apto ({financialSummary.apartmentsCount})
                      </p>
                      <p className="mt-0.5 font-mono text-sm font-bold text-[#6EE7B7] tabular-nums sm:text-base">
                        ~{formatCOP(financialSummary.totalPerApartment)}
                      </p>
                      <p className="font-mono text-[11px] text-slate-400 tabular-nums">
                        {formatCOP(financialSummary.installmentPerApartment)} / cuota
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* 4 KPI Cards */}
          <div className="print-cols-2 mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {metrics.map((metric, idx) => {
              const tone = METRIC_ACCENT_CLASSES[metric.accent];
              const displayValue =
                metric.displayOverride ??
                `${metric.prefix ?? ""}${metric.value}${metric.suffix ?? ""}`;
              return (
                <motion.article
                  key={metric.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.45,
                    delay: 0.14 + idx * 0.06,
                    ease: EASE_LUXURY,
                  }}
                  className={`luxury-card rounded-2xl p-5 ${tone.border}`}
                >
                  <div className="flex items-center gap-2">
                    <span
                      aria-hidden="true"
                      className={`h-2 w-2 rounded-full ${tone.dot}`}
                    />
                    <span className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
                      {metric.label}
                    </span>
                  </div>
                  <p
                    className={`mt-2.5 font-mono text-2xl font-bold tracking-tight tabular-nums sm:text-[1.75rem] ${tone.value}`}
                  >
                    {displayValue}
                  </p>
                  <p className="mt-1 text-xs text-slate-400">{metric.detail}</p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
