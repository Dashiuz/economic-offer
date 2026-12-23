"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import { Camera, Compass, Expand } from "lucide-react";
import TechnicalLightboxDialog from "@/components/templates/integral-luxury/TechnicalLightboxDialog";
import type { TechnicalMediaItem } from "@/types/proposal";

type GalleryTab = "planos" | "anexos";

const METRIC_TONE_CLASSES = {
  neutral: "border-white/12 bg-white/[0.04] text-slate-300",
  emerald: "border-[#10B981]/35 bg-[#10B981]/10 text-[#6EE7B7]",
  cyan: "border-[#38BDF8]/35 bg-[#38BDF8]/10 text-[#7DD3FC]",
  gold: "border-[#D4AF37]/35 bg-[#D4AF37]/10 text-[#F3E5AB]",
} as const;

export default function BlueprintsGallerySection({
  blueprints,
  anexos,
}: {
  blueprints: TechnicalMediaItem[];
  anexos: TechnicalMediaItem[];
}) {
  const [activeTab, setActiveTab] = useState<GalleryTab>("planos");
  const [lightboxState, setLightboxState] = useState<{
    tab: GalleryTab;
    index: number | null;
  }>({ tab: "planos", index: null });

  const planosTabId = useId();
  const anexosTabId = useId();
  const planosTabRef = useRef<HTMLButtonElement | null>(null);
  const anexosTabRef = useRef<HTMLButtonElement | null>(null);
  const planosPanelRef = useRef<HTMLDivElement | null>(null);
  const anexosPanelRef = useRef<HTMLDivElement | null>(null);

  // Manage hidden="until-found" directly on DOM nodes so React doesn't coerce it to boolean hidden=""
  useEffect(() => {
    const planosPanel = planosPanelRef.current;
    const anexosPanel = anexosPanelRef.current;
    if (!planosPanel || !anexosPanel) return;

    if (activeTab === "planos") {
      planosPanel.removeAttribute("hidden");
      anexosPanel.setAttribute("hidden", "until-found");
    } else {
      anexosPanel.removeAttribute("hidden");
      planosPanel.setAttribute("hidden", "until-found");
    }
  }, [activeTab]);

  // Synchronize active tab when browser find-in-page matches inside a hidden="until-found" panel
  useEffect(() => {
    const planosPanel = planosPanelRef.current;
    const anexosPanel = anexosPanelRef.current;
    if (!planosPanel || !anexosPanel) return;

    const handlePlanosMatch = () => setActiveTab("planos");
    const handleAnexosMatch = () => setActiveTab("anexos");

    planosPanel.addEventListener("beforematch", handlePlanosMatch);
    anexosPanel.addEventListener("beforematch", handleAnexosMatch);
    return () => {
      planosPanel.removeEventListener("beforematch", handlePlanosMatch);
      anexosPanel.removeEventListener("beforematch", handleAnexosMatch);
    };
  }, []);

  const selectAndFocusTab = useCallback((tab: GalleryTab) => {
    setActiveTab(tab);
    const targetRef = tab === "planos" ? planosTabRef : anexosTabRef;
    targetRef.current?.focus();
    targetRef.current?.scrollIntoView({
      block: "nearest",
      inline: "nearest",
    });
  }, []);

  const handleTabKeyDown = useCallback(
    (event: React.KeyboardEvent<HTMLButtonElement>) => {
      if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
        event.preventDefault();
        selectAndFocusTab(activeTab === "planos" ? "anexos" : "planos");
      } else if (event.key === "Home") {
        event.preventDefault();
        selectAndFocusTab("planos");
      } else if (event.key === "End") {
        event.preventDefault();
        selectAndFocusTab("anexos");
      }
    },
    [activeTab, selectAndFocusTab]
  );

  const lightboxItems = lightboxState.tab === "planos" ? blueprints : anexos;

  const renderGrid = (items: TechnicalMediaItem[], tab: GalleryTab) => (
    <div className="print-cols-2 mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
      {items.map((item, idx) => (
        <button
          key={item.id}
          type="button"
          onClick={() => setLightboxState({ tab, index: idx })}
          className="group luxury-card flex h-full flex-col overflow-hidden rounded-3xl border-white/10 text-left transition hover:border-[#10B981]/50"
        >
          <div className="relative aspect-[16/11] w-full overflow-hidden border-b border-white/8 bg-white">
            <Image
              src={item.imagePath}
              alt={`${item.title} — ${item.subtitle}`}
              width={item.width}
              height={item.height}
              sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
              className="h-full w-full object-contain transition duration-500 group-hover:scale-[1.03]"
            />
            <span className="no-print absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-[#090A0F]/85 px-2.5 py-1 text-xs font-semibold text-slate-100 backdrop-blur-md transition group-hover:border-[#10B981]/60 group-hover:text-[#6EE7B7]">
              <Expand className="h-3.5 w-3.5" />
              <span>Ampliar</span>
            </span>
          </div>

          <div className="flex flex-1 flex-col justify-between p-5">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-md border border-[#10B981]/30 bg-[#10B981]/10 px-2 py-0.5 font-mono text-[11px] font-semibold text-[#6EE7B7]">
                  {item.code}
                </span>
              </div>
              <h3 className="mt-2.5 text-base font-bold text-slate-100">
                {item.title}
              </h3>
              <p className="mt-1 text-xs font-medium text-[#38BDF8]">
                {item.subtitle}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">
                {item.description}
              </p>
            </div>

            {item.metrics && item.metrics.length > 0 ? (
              <div className="mt-4 flex flex-wrap gap-1.5 border-t border-white/8 pt-3">
                {item.metrics.map((metric) => (
                  <span
                    key={`${item.id}-${metric.label}`}
                    className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 font-mono text-[11px] ${
                      METRIC_TONE_CLASSES[metric.tone ?? "neutral"]
                    }`}
                  >
                    <span className="opacity-75">{metric.label}:</span>
                    <strong className="font-semibold">{metric.value}</strong>
                  </span>
                ))}
              </div>
            ) : null}
          </div>
        </button>
      ))}
    </div>
  );

  return (
    <section
      id="planos"
      className="relative border-t border-white/6 py-16 sm:py-20"
    >
      <div className="domus-container">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p className="font-mono text-xs font-semibold tracking-[0.2em] text-[#10B981] uppercase sm:text-sm">
              03 · Ingeniería de Detalle y Diseño Visual
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-[-0.025em] text-slate-50 sm:text-4xl">
              Planos de Ubicación (CCTV + Faciales) y Anexos Antes/Después
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-400">
              Imágenes optimizadas y alojadas localmente (cero enlaces externos).
              Haz clic en cualquier plano o comparativo para abrir el visor con
              zoom <strong className="text-slate-200">1.8×</strong> y navegación
              por teclado.
            </p>
          </div>

          {/* Accessible tablist (no aria-controls per modern-web-guidance) */}
          <div
            role="tablist"
            aria-label="Categorías de galería técnica"
            className="no-print flex shrink-0 overflow-x-auto border-b border-white/12"
          >
            <button
              ref={planosTabRef}
              id={planosTabId}
              type="button"
              role="tab"
              aria-selected={activeTab === "planos"}
              tabIndex={activeTab === "planos" ? 0 : -1}
              onClick={() => setActiveTab("planos")}
              onKeyDown={handleTabKeyDown}
              className={`cedro-tab flex flex-none items-center gap-2 px-4 py-3 text-sm font-semibold whitespace-nowrap transition ${
                activeTab === "planos"
                  ? "text-[#6EE7B7]"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              <Compass className="h-4 w-4" />
              <span>Planos Técnicos ({blueprints.length})</span>
            </button>

            <button
              ref={anexosTabRef}
              id={anexosTabId}
              type="button"
              role="tab"
              aria-selected={activeTab === "anexos"}
              tabIndex={activeTab === "anexos" ? 0 : -1}
              onClick={() => setActiveTab("anexos")}
              onKeyDown={handleTabKeyDown}
              className={`cedro-tab flex flex-none items-center gap-2 px-4 py-3 text-sm font-semibold whitespace-nowrap transition ${
                activeTab === "anexos"
                  ? "text-[#6EE7B7]"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              <Camera className="h-4 w-4" />
              <span>Anexos Antes y Después ({anexos.length})</span>
            </button>
          </div>
        </div>

        {/* Tabpanels: ZERO padding/border/margin/background directly on the hidden="until-found" element */}
        <div>
          <div
            ref={planosPanelRef}
            role="tabpanel"
            aria-labelledby={planosTabId}
            tabIndex={activeTab === "planos" ? 0 : undefined}
          >
            <div>{renderGrid(blueprints, "planos")}</div>
          </div>

          <div
            ref={anexosPanelRef}
            role="tabpanel"
            aria-labelledby={anexosTabId}
            tabIndex={activeTab === "anexos" ? 0 : undefined}
            suppressHydrationWarning
          >
            <div>{renderGrid(anexos, "anexos")}</div>
          </div>
        </div>
      </div>

      <TechnicalLightboxDialog
        items={lightboxItems}
        activeIndex={lightboxState.index}
        onChangeIndex={(nextIndex) =>
          setLightboxState((prev) => ({ ...prev, index: nextIndex }))
        }
      />
    </section>
  );
}
