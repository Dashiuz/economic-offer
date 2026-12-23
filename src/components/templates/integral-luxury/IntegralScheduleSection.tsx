"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import {
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  Info,
  RotateCcw,
} from "lucide-react";
import type { IntegralScheduleData } from "@/types/proposal";

interface PlainDateLike {
  readonly year: number;
  readonly month: number;
  readonly day: number;
  add(duration: { days: number }): PlainDateLike;
  toString(): string;
}

interface TemporalNamespace {
  PlainDate: {
    from(iso: string): PlainDateLike;
  };
}

const ISO_DATE_RE = /^(\d{4})-(\d{2})-(\d{2})$/;

const shortDateFormatter = new Intl.DateTimeFormat("es-CO", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

const fullDateFormatter = new Intl.DateTimeFormat("es-CO", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

function isValidIsoDate(iso: string): boolean {
  const match = ISO_DATE_RE.exec(iso);
  if (!match) return false;
  const y = Number(match[1]);
  const m = Number(match[2]);
  const d = Number(match[3]);
  if (m < 1 || m > 12 || d < 1 || d > 31) return false;
  const check = new Date(Date.UTC(y, m - 1, d));
  return (
    check.getUTCFullYear() === y &&
    check.getUTCMonth() === m - 1 &&
    check.getUTCDate() === d
  );
}

function addCalendarDays(
  iso: string,
  offsetDays: number,
  temporal?: TemporalNamespace
): { year: number; month: number; day: number; iso: string } {
  if (temporal) {
    const plain = temporal.PlainDate.from(iso).add({ days: offsetDays });
    return {
      year: plain.year,
      month: plain.month,
      day: plain.day,
      iso: plain.toString(),
    };
  }
  const [, yStr, mStr, dStr] = ISO_DATE_RE.exec(iso)!;
  const utc = new Date(
    Date.UTC(Number(yStr), Number(mStr) - 1, Number(dStr) + offsetDays)
  );
  const year = utc.getUTCFullYear();
  const month = utc.getUTCMonth() + 1;
  const day = utc.getUTCDate();
  return {
    year,
    month,
    day,
    iso: `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(
      2,
      "0"
    )}`,
  };
}

function formatDateParts(
  parts: { year: number; month: number; day: number },
  variant: "short" | "full"
): string {
  const epoch = Date.UTC(parts.year, parts.month - 1, parts.day);
  return variant === "full"
    ? fullDateFormatter.format(epoch)
    : shortDateFormatter.format(epoch);
}

const ACCENT_BAR_CLASSES = {
  cyan: "from-[#0284C7] to-[#38BDF8]",
  emerald: "from-[#059669] to-[#10B981]",
  gold: "from-[#D4AF37] to-[#F3E5AB]",
} as const;

const ACCENT_BADGE_CLASSES = {
  cyan: "border-[#38BDF8]/35 bg-[#38BDF8]/12 text-[#7DD3FC]",
  emerald: "border-[#10B981]/35 bg-[#10B981]/12 text-[#6EE7B7]",
  gold: "border-[#D4AF37]/35 bg-[#D4AF37]/12 text-[#F3E5AB]",
} as const;

export default function IntegralScheduleSection({
  schedule,
}: {
  schedule: IntegralScheduleData;
}) {
  const [startDateInput, setStartDateInput] = useState(
    schedule.defaultStartDate
  );
  const [temporalReady, setTemporalReady] = useState(false);
  const [allExpanded, setAllExpanded] = useState(false);
  const startDateId = useId();
  const accordionRef = useRef<HTMLDivElement | null>(null);

  // Feature-detect native Temporal; load temporal-polyfill only when missing
  useEffect(() => {
    const globalScope = globalThis as { Temporal?: TemporalNamespace };
    if (globalScope.Temporal) return;
    let active = true;
    import("temporal-polyfill").then((mod) => {
      globalScope.Temporal = mod.Temporal as unknown as TemporalNamespace;
      if (active) setTemporalReady(true);
    });
    return () => {
      active = false;
    };
  }, []);

  // Derive aria-expanded state whenever individual <details> items toggle
  useEffect(() => {
    const container = accordionRef.current;
    if (!container) return;

    const syncExpanded = () => {
      const items = container.querySelectorAll<HTMLDetailsElement>(
        "details.domus-accordion"
      );
      if (items.length === 0) return;
      setAllExpanded(Array.prototype.every.call(items, (el) => el.open));
    };

    container.addEventListener("toggle", syncExpanded, { capture: true });
    return () => {
      container.removeEventListener("toggle", syncExpanded, { capture: true });
    };
  }, []);

  const handleToggleAll = () => {
    const container = accordionRef.current;
    if (!container) return;
    const expand = !allExpanded;
    for (const el of container.querySelectorAll<HTMLDetailsElement>(
      "details.domus-accordion"
    )) {
      el.open = expand;
    }
    setAllExpanded(expand);
  };

  const validStartIso = isValidIsoDate(startDateInput) ? startDateInput : null;

  const computed = useMemo(() => {
    if (!validStartIso) return null;
    void temporalReady;
    const temporalApi = (globalThis as { Temporal?: TemporalNamespace })
      .Temporal;
    const startParts = addCalendarDays(validStartIso, 0, temporalApi);
    const endParts = addCalendarDays(
      validStartIso,
      schedule.totalDays,
      temporalApi
    );

    const weeks = Array.from({ length: schedule.totalWeeks }, (_, idx) => {
      const weekNum = idx + 1;
      const offsetStart = idx * 7;
      const offsetEnd =
        weekNum === schedule.totalWeeks ? schedule.totalDays : weekNum * 7 - 1;
      const from = addCalendarDays(validStartIso, offsetStart, temporalApi);
      const to = addCalendarDays(validStartIso, offsetEnd, temporalApi);
      return {
        weekNum,
        fromShort: formatDateParts(from, "short"),
        toShort: formatDateParts(to, "short"),
      };
    });

    const phases = schedule.phases.map((phase) => {
      const firstWeek = Math.min(...phase.weeks);
      const lastWeek = Math.max(...phase.weeks);
      const from = addCalendarDays(
        validStartIso,
        (firstWeek - 1) * 7,
        temporalApi
      );
      const endOffset =
        lastWeek === schedule.totalWeeks ? schedule.totalDays : lastWeek * 7 - 1;
      const to = addCalendarDays(validStartIso, endOffset, temporalApi);
      return {
        ...phase,
        firstWeek,
        lastWeek,
        fromShort: formatDateParts(from, "short"),
        toShort: formatDateParts(to, "short"),
      };
    });

    return {
      startFull: formatDateParts(startParts, "full"),
      endFull: formatDateParts(endParts, "full"),
      startShort: formatDateParts(startParts, "short"),
      endShort: formatDateParts(endParts, "short"),
      weeks,
      phases,
    };
  }, [validStartIso, temporalReady, schedule]);

  const weekNumbers = Array.from(
    { length: schedule.totalWeeks },
    (_, i) => i + 1
  );

  return (
    <section
      id="cronograma"
      className="relative border-t border-white/6 py-16 sm:py-20"
    >
      <div className="domus-container">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p className="font-mono text-xs font-semibold tracking-[0.2em] text-[#10B981] uppercase sm:text-sm">
              05 · Plan de Ejecución
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-[-0.025em] text-slate-50 sm:text-4xl">
              Cronograma de Obra — {schedule.totalDays} Días Calendario (
              {schedule.totalWeeks} Semanas)
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-400">
              {computed ? (
                <>
                  Plazo proyectado del{" "}
                  <strong className="text-slate-100">
                    {computed.startShort}
                  </strong>{" "}
                  al{" "}
                  <strong className="text-[#6EE7B7]">
                    {computed.endShort}
                  </strong>{" "}
                  ({schedule.totalDays} días calendario). Ajusta la fecha de
                  inicio para simular en vivo el calendario real de firma.
                </>
              ) : (
                "Selecciona una fecha de inicio válida para calcular el cronograma."
              )}
            </p>
          </div>

          {/* Interactive Start Date Picker */}
          <div className="luxury-card no-print flex flex-wrap items-end gap-3 rounded-2xl border-[#10B981]/30 p-4">
            <div>
              <label
                htmlFor={startDateId}
                className="flex items-center gap-1.5 text-xs font-semibold tracking-wider text-slate-300 uppercase"
              >
                <CalendarDays className="h-3.5 w-3.5 text-[#10B981]" />
                <span>Fecha de Inicio</span>
              </label>
              <input
                id={startDateId}
                type="date"
                value={startDateInput}
                onChange={(e) => setStartDateInput(e.target.value)}
                className="domus-date-input mt-1.5 rounded-xl border border-white/15 bg-[#090A0F] px-3 py-2 font-mono text-sm text-slate-100 focus:border-[#10B981] focus:outline-none"
              />
            </div>

            <button
              type="button"
              onClick={() => setStartDateInput(schedule.defaultStartDate)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/12 bg-white/[0.04] px-3.5 py-2.5 text-xs font-semibold text-slate-200 transition hover:border-[#D4AF37]/50 hover:text-[#F3E5AB]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reiniciar</span>
            </button>
          </div>
        </div>

        {/* Summary date banner + Holiday note */}
        <div className="mt-6 grid gap-4 lg:grid-cols-12">
          <div className="luxury-card flex flex-wrap items-center justify-between gap-4 rounded-2xl px-5 py-4 lg:col-span-5">
            <div>
              <p className="text-[11px] font-semibold text-slate-400 uppercase">
                Inicio Estimado
              </p>
              <p className="mt-0.5 text-sm font-bold capitalize text-slate-100">
                {computed?.startFull ?? "—"}
              </p>
            </div>
            <div className="border-l border-white/12 pl-4 text-right sm:text-left">
              <p className="text-[11px] font-semibold text-[#6EE7B7] uppercase">
                Cierre Estimado (+{schedule.totalDays} días)
              </p>
              <p className="mt-0.5 text-sm font-bold capitalize text-[#6EE7B7]">
                {computed?.endFull ?? "—"}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 rounded-2xl border border-[#38BDF8]/25 bg-[#38BDF8]/[0.05] px-5 py-4 text-xs leading-relaxed text-slate-300 lg:col-span-7">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]" />
            <div className="space-y-1">
              <p>{schedule.holidayNote}</p>
              <p className="font-mono text-[11px] text-slate-400">
                {schedule.originalReferenceNote}
              </p>
            </div>
          </div>
        </div>

        {/* Gantt Matrix + Native <details> Accordion */}
        <div className="luxury-card mt-8 rounded-3xl p-5 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/8 pb-4">
            <h3 className="text-base font-bold text-slate-100 sm:text-lg">
              Fases Superpuestas (S1–S12) y Entregables
            </h3>
            <button
              type="button"
              onClick={handleToggleAll}
              aria-expanded={allExpanded}
              className="no-print inline-flex items-center gap-2 rounded-xl border border-[#10B981]/35 bg-[#10B981]/10 px-3.5 py-2 text-xs font-semibold text-[#6EE7B7] transition hover:bg-[#10B981]/20"
            >
              {allExpanded ? "Contraer todas" : "Expandir todas"}
            </button>
          </div>

          {/* Week Header (desktop) */}
          <div
            aria-hidden="true"
            className="mt-4 hidden grid-cols-[minmax(14rem,1.2fr)_repeat(12,minmax(0,1fr))] items-center gap-1 px-2 text-center font-mono text-[11px] font-semibold text-slate-400 lg:grid"
          >
            <span className="text-left uppercase">Fase del Proyecto</span>
            {weekNumbers.map((w) => (
              <span key={w}>S{w}</span>
            ))}
          </div>

          <div ref={accordionRef} className="mt-3 space-y-2.5">
            {(computed?.phases ?? schedule.phases).map((phase) => {
              const rangeText =
                "fromShort" in phase && "toShort" in phase
                  ? `${phase.fromShort} → ${phase.toShort}`
                  : `S${Math.min(...phase.weeks)}–S${Math.max(...phase.weeks)}`;
              return (
                <details
                  key={phase.id}
                  className="domus-accordion rounded-2xl border border-white/10 bg-[#090A0F]/65 transition open:border-[#10B981]/40"
                >
                  {/* No headings inside <summary> per modern-web-guidance: accordion */}
                  <summary className="grid grid-cols-1 items-center gap-3 px-4 py-3.5 lg:grid-cols-[minmax(14rem,1.2fr)_repeat(12,minmax(0,1fr))] lg:gap-1 lg:px-2">
                    <div className="flex items-center justify-between gap-2 lg:pr-2">
                      <div className="flex min-w-0 items-center gap-2.5">
                        <ChevronDown
                          aria-hidden="true"
                          className="accordion-chevron h-4 w-4 shrink-0 text-[#6EE7B7] transition-transform duration-200"
                        />
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className={`rounded-md border px-1.5 py-0.5 font-mono text-[10px] font-bold ${
                                ACCENT_BADGE_CLASSES[phase.accent]
                              }`}
                            >
                              {phase.code}
                            </span>
                            <span className="truncate text-sm font-semibold text-slate-100">
                              {phase.title}
                            </span>
                          </div>
                          <p className="mt-0.5 font-mono text-[11px] text-slate-400">
                            {rangeText}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* 12-week bar cells (desktop) */}
                    {weekNumbers.map((w) => {
                      const active = phase.weeks.includes(w);
                      return (
                        <div
                          key={w}
                          aria-hidden="true"
                          className="hidden h-7 items-center justify-center rounded-md bg-white/[0.03] px-0.5 lg:flex"
                        >
                          {active ? (
                            <span
                              className={`print-gantt-bar block h-4 w-full rounded bg-gradient-to-r ${
                                ACCENT_BAR_CLASSES[phase.accent]
                              }`}
                            />
                          ) : null}
                        </div>
                      );
                    })}

                    {/* Compact week strip (mobile) */}
                    <div
                      aria-hidden="true"
                      className="grid grid-cols-12 gap-1 lg:hidden"
                    >
                      {weekNumbers.map((w) => {
                        const active = phase.weeks.includes(w);
                        return (
                          <span
                            key={w}
                            className={`flex h-5 items-center justify-center rounded text-[9px] font-bold ${
                              active
                                ? `print-gantt-bar bg-gradient-to-r text-[#090A0F] ${
                                    ACCENT_BAR_CLASSES[phase.accent]
                                  }`
                                : "bg-white/[0.04] text-slate-500"
                            }`}
                          >
                            {w}
                          </span>
                        );
                      })}
                    </div>
                  </summary>

                  <div className="border-t border-white/8 bg-[#0D1018]/80 px-5 py-4">
                    <p className="font-mono text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                      Entregables e hitos de control · Semanas{" "}
                      {phase.weeks.map((w) => `S${w}`).join(", ")}
                    </p>
                    <ul className="mt-2.5 grid gap-2 sm:grid-cols-2">
                      {phase.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-sm text-slate-300"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </details>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
