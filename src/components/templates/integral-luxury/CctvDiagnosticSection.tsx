"use client";

import { useId } from "react";
import { motion, MotionConfig } from "framer-motion";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  MonitorCheck,
  ShieldAlert,
  Siren,
  XCircle,
} from "lucide-react";
import type { CctvDiagnosticData } from "@/types/proposal";

const ACTIVE_PILL_CLASSES = {
  ok: "border-[#10B981]/35 bg-[#10B981]/12 text-[#6EE7B7]",
  warn: "border-amber-400/35 bg-amber-400/12 text-amber-300",
  fail: "border-rose-400/35 bg-rose-400/12 text-rose-300",
} as const;

const ALERT_STYLES = {
  critical: {
    border: "border-rose-400/30 bg-rose-500/[0.05]",
    badge: "border-rose-400/35 bg-rose-400/12 text-rose-300",
    label: "Crítica",
    Icon: Siren,
    iconColor: "text-rose-400",
  },
  warning: {
    border: "border-amber-400/30 bg-amber-500/[0.04]",
    badge: "border-amber-400/35 bg-amber-400/12 text-amber-300",
    label: "Advertencia",
    Icon: AlertTriangle,
    iconColor: "text-amber-300",
  },
  compliance: {
    border: "border-[#10B981]/30 bg-[#10B981]/[0.05]",
    badge: "border-[#10B981]/35 bg-[#10B981]/12 text-[#6EE7B7]",
    label: "Cumplimiento",
    Icon: ShieldAlert,
    iconColor: "text-[#10B981]",
  },
} as const;

export default function CctvDiagnosticSection({
  diagnostic,
}: {
  diagnostic: CctvDiagnosticData;
}) {
  const tableCaptionId = useId();
  const opPct = `${diagnostic.operationalPercent.toFixed(1).replace(".", ",")}%`;
  const outPct = `${diagnostic.outOfServicePercent.toFixed(1).replace(".", ",")}%`;

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="diagnostico"
        className="relative border-t border-white/6 py-16 sm:py-20"
      >
        <div className="domus-container">
          <div className="max-w-3xl">
            <p className="font-mono text-xs font-semibold tracking-[0.2em] text-[#38BDF8] uppercase sm:text-sm">
              01 · Diagnóstico Verificado en Sitio
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-[-0.025em] text-slate-50 sm:text-4xl">
              Radiografía Actual del Sistema CCTV y Brechas Críticas
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-400">
              La auditoría visual directa sobre los 4 monitores de la central
              OMT comprobó que, frente a las{" "}
              <strong className="text-slate-200">
                {diagnostic.totalReported} cámaras reportadas
              </strong>
              , solo{" "}
              <strong className="text-slate-200">
                {diagnostic.operationalCount} proyectan imagen
              </strong>{" "}
              ({diagnostic.stableCount} estables y{" "}
              {diagnostic.intermittentCount} intermitentes), dejando una pérdida
              real de cobertura del{" "}
              <strong className="text-rose-300">{outPct}</strong>.
            </p>
          </div>

          {/* Operational split bar + summary */}
          <div className="luxury-card mt-8 rounded-3xl border-[#38BDF8]/25 p-6 sm:p-7">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div className="flex items-center gap-2">
                <MonitorCheck className="h-5 w-5 text-[#38BDF8]" />
                <h3 className="text-lg font-bold text-slate-100">
                  Estado Real del Parque CCTV ({diagnostic.totalReported}{" "}
                  Reportadas)
                </h3>
              </div>
              <p className="text-xs font-medium text-slate-400">
                Operatividad efectiva verificada en central de monitoreo
              </p>
            </div>

            <div
              role="img"
              aria-label={`${opPct} operativas (${diagnostic.operationalCount}) y ${outPct} fuera de servicio (${diagnostic.outOfServiceCount})`}
              className="mt-4 flex h-10 w-full overflow-hidden rounded-xl border border-white/10 bg-[#090A0F]"
            >
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${diagnostic.operationalPercent}%` }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                className="flex h-full items-center justify-center bg-gradient-to-r from-[#059669] to-[#10B981] px-2 text-xs font-bold text-white sm:text-sm"
              >
                <span className="truncate tabular-nums">
                  {opPct} Operativas ({diagnostic.operationalCount})
                </span>
              </motion.div>
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${diagnostic.outOfServicePercent}%` }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{
                  duration: 0.85,
                  delay: 0.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="flex h-full items-center justify-center bg-gradient-to-r from-rose-600 to-rose-500 px-2 text-xs font-bold text-white sm:text-sm"
              >
                <span className="truncate tabular-nums">
                  {outPct} ({diagnostic.outOfServiceCount})
                </span>
              </motion.div>
            </div>

            <div className="print-cols-2 mt-4 flex flex-wrap gap-x-6 gap-y-2 text-xs text-slate-300 sm:text-sm">
              <p className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#10B981]" />
                <span>
                  {diagnostic.stableCount} estables +{" "}
                  {diagnostic.intermittentCount} intermitentes (
                  <span className="font-mono text-xs text-slate-400">
                    {diagnostic.intermittentNote}
                  </span>
                  )
                </span>
              </p>
              <p className="inline-flex items-center gap-2">
                <XCircle className="h-4 w-4 shrink-0 text-rose-400" />
                <span>
                  {diagnostic.explicitFailures} con fallo explícito +{" "}
                  {diagnostic.missingOrBlack} ausentes/negras
                </span>
              </p>
            </div>

            {/* Responsive Table of 4 OMT Monitors */}
            <div
              tabIndex={0}
              role="region"
              aria-labelledby={tableCaptionId}
              className="quote-table-region mt-6 rounded-2xl border border-white/10 bg-[#090A0F]/65"
            >
              <table className="quote-responsive-table w-full text-left text-sm">
                <caption
                  id={tableCaptionId}
                  className="border-b border-white/8 px-4 py-3 text-left font-mono text-xs font-semibold tracking-wider text-slate-400 uppercase"
                >
                  Auditoría por monitor en central OMT (4 monitores)
                </caption>
                <thead>
                  <tr className="border-b border-white/10 text-xs font-semibold tracking-wider text-slate-400 uppercase">
                    <th scope="col" className="px-4 py-3">
                      Monitor Central
                    </th>
                    <th scope="col" className="px-4 py-3 text-center">
                      Activas
                    </th>
                    <th scope="col" className="px-4 py-3 text-center">
                      Fallos
                    </th>
                    <th scope="col" className="px-4 py-3">
                      Hallazgo Clave
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/6">
                  {diagnostic.monitors.map((row) => (
                    <tr
                      key={row.monitor}
                      className="transition hover:bg-white/[0.025]"
                    >
                      <th
                        scope="row"
                        className="whitespace-nowrap px-4 py-3.5 font-semibold text-slate-100"
                      >
                        {row.monitor}
                      </th>
                      <td
                        data-label="Activas"
                        className="px-4 py-3.5 text-center"
                      >
                        <span
                          className={`inline-flex min-w-10 items-center justify-center rounded-full border px-2.5 py-0.5 font-mono text-xs font-bold tabular-nums ${
                            ACTIVE_PILL_CLASSES[row.activeTone]
                          }`}
                        >
                          {row.active}
                        </span>
                      </td>
                      <td
                        data-label="Fallos"
                        className="px-4 py-3.5 text-center"
                      >
                        <span className="inline-flex min-w-10 items-center justify-center rounded-full border border-rose-400/35 bg-rose-400/12 px-2.5 py-0.5 font-mono text-xs font-bold text-rose-300 tabular-nums">
                          {row.failures}
                        </span>
                      </td>
                      <td
                        data-label="Hallazgo Clave"
                        className="px-4 py-3.5 text-slate-300"
                      >
                        {row.finding}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* 4 Critical Alerts */}
          <div className="mt-10">
            <h3 className="text-lg font-bold text-slate-100 sm:text-xl">
              Alertas Críticas de Seguridad Detectadas
            </h3>
            <div className="print-cols-2 mt-4 grid gap-4 md:grid-cols-2">
              {diagnostic.alerts.map((alert) => {
                const style = ALERT_STYLES[alert.severity];
                const Icon = style.Icon;
                return (
                  <article
                    key={alert.id}
                    className={`rounded-2xl border p-5 transition hover:border-white/25 ${style.border}`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <Icon className={`h-5 w-5 shrink-0 ${style.iconColor}`} />
                        <h4 className="text-base font-bold text-slate-100">
                          {alert.title}
                        </h4>
                      </div>
                      <span
                        className={`shrink-0 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-semibold ${style.badge}`}
                      >
                        {style.label}
                      </span>
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                      {alert.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>

          {/* Current -> Proposed Comparison Band */}
          <div className="luxury-card mt-10 rounded-3xl border-[#10B981]/25 p-6 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/8 pb-4">
              <h3 className="text-lg font-bold text-slate-100">
                Transformación Ejecutiva: Estado Actual vs. Solución Propuesta
              </h3>
              <span className="font-mono text-xs font-semibold text-[#6EE7B7]">
                Brechas cerradas al 100%
              </span>
            </div>
            <div className="mt-4 divide-y divide-white/8">
              {diagnostic.comparison.map((row) => (
                <div
                  key={row.current}
                  className="grid items-center gap-3 py-3.5 md:grid-cols-[1fr_auto_1fr]"
                >
                  <p className="flex items-start gap-2.5 text-sm text-rose-200/90">
                    <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                    <span>{row.current}</span>
                  </p>
                  <ArrowRight
                    aria-hidden="true"
                    className="hidden h-4 w-4 text-[#10B981] md:block"
                  />
                  <p className="flex items-start gap-2.5 text-sm font-medium text-[#A7F3D0]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]" />
                    <span>{row.proposed}</span>
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
