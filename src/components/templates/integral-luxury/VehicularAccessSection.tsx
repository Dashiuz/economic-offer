"use client";

import { useState } from "react";
import Image from "next/image";
import { CheckCircle2, Expand, XCircle } from "lucide-react";
import TechnicalLightboxDialog from "@/components/templates/integral-luxury/TechnicalLightboxDialog";
import type { VehicularFocusData } from "@/types/proposal";

export default function VehicularAccessSection({
  vehicularFocus,
}: {
  vehicularFocus: VehicularFocusData;
}) {
  const [activeEvidenceIdx, setActiveEvidenceIdx] = useState<number | null>(
    null
  );

  return (
    <section
      id="vehicular"
      className="relative border-t border-white/6 py-16 sm:py-20"
    >
      <div className="domus-container">
        <div className="max-w-3xl">
          <p className="font-mono text-xs font-semibold tracking-[0.2em] text-[#D4AF37] uppercase sm:text-sm">
            {vehicularFocus.eyebrow}
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-[-0.025em] text-slate-50 sm:text-4xl">
            {vehicularFocus.title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-400">
            {vehicularFocus.subtitle}
          </p>
        </div>

        {/* Problem vs Solution Contrast */}
        <div className="print-cols-2 mt-8 grid gap-5 lg:grid-cols-2">
          <article className="luxury-card rounded-3xl border-rose-400/25 p-6 sm:p-7">
            <div className="flex items-center gap-2.5 border-b border-white/8 pb-4">
              <XCircle className="h-5 w-5 text-rose-400" />
              <h3 className="text-lg font-bold text-rose-200">
                Problemática Actual Identificada
              </h3>
            </div>
            <ul className="mt-5 space-y-4">
              {vehicularFocus.problems.map((item) => (
                <li key={item.title} className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-rose-400"
                  />
                  <p className="text-sm leading-relaxed text-slate-300">
                    <strong className="font-semibold text-slate-100">
                      {item.title}:
                    </strong>{" "}
                    {item.detail}
                  </p>
                </li>
              ))}
            </ul>
          </article>

          <article className="luxury-card rounded-3xl border-[#10B981]/30 p-6 sm:p-7">
            <div className="flex items-center gap-2.5 border-b border-white/8 pb-4">
              <CheckCircle2 className="h-5 w-5 text-[#10B981]" />
              <h3 className="text-lg font-bold text-[#6EE7B7]">
                Solución Integral Propuesta
              </h3>
            </div>
            <ul className="mt-5 space-y-4">
              {vehicularFocus.solutions.map((item) => (
                <li key={item.title} className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#10B981]"
                  />
                  <p className="text-sm leading-relaxed text-slate-300">
                    <strong className="font-semibold text-slate-100">
                      {item.title}:
                    </strong>{" "}
                    {item.detail}
                  </p>
                </li>
              ))}
            </ul>
          </article>
        </div>

        {/* Interactive Evidence Cards */}
        <div className="print-cols-2 mt-6 grid gap-5 md:grid-cols-2">
          {vehicularFocus.evidences.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveEvidenceIdx(idx)}
              className="group luxury-card flex flex-col overflow-hidden rounded-3xl border-white/10 text-left transition hover:border-[#10B981]/50"
            >
              <div className="relative aspect-[16/11] w-full overflow-hidden bg-white">
                <Image
                  src={item.imagePath}
                  alt={`${item.title} — ${item.subtitle}`}
                  width={item.width}
                  height={item.height}
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="h-full w-full object-contain transition duration-500 group-hover:scale-[1.02]"
                />
                <span className="no-print absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-[#090A0F]/85 px-3 py-1.5 text-xs font-semibold text-slate-100 backdrop-blur-md transition group-hover:border-[#10B981]/60 group-hover:text-[#6EE7B7]">
                  <Expand className="h-3.5 w-3.5" />
                  <span>Ampliar</span>
                </span>
              </div>
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <span className="font-mono text-xs font-semibold text-[#6EE7B7]">
                    {item.code}
                  </span>
                  <h4 className="mt-1 text-base font-bold text-slate-100 sm:text-lg">
                    {item.title}
                  </h4>
                  <p className="mt-1.5 text-sm text-slate-400">
                    {item.description}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      <TechnicalLightboxDialog
        items={vehicularFocus.evidences}
        activeIndex={activeEvidenceIdx}
        onChangeIndex={setActiveEvidenceIdx}
      />
    </section>
  );
}
