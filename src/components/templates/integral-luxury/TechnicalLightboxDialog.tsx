"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import {
  ChevronLeft,
  ChevronRight,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import type { TechnicalMediaItem } from "@/types/proposal";

interface TechnicalLightboxDialogProps {
  items: TechnicalMediaItem[];
  activeIndex: number | null;
  onChangeIndex: (nextIndex: number | null) => void;
}

const METRIC_TONE_CLASSES = {
  neutral: "border-white/12 bg-white/[0.04] text-slate-200",
  emerald: "border-[#10B981]/35 bg-[#10B981]/10 text-[#6EE7B7]",
  cyan: "border-[#38BDF8]/35 bg-[#38BDF8]/10 text-[#7DD3FC]",
  gold: "border-[#D4AF37]/35 bg-[#D4AF37]/10 text-[#F3E5AB]",
} as const;

export default function TechnicalLightboxDialog({
  items,
  activeIndex,
  onChangeIndex,
}: TechnicalLightboxDialogProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const titleId = useId();
  const [zoomed, setZoomed] = useState(false);

  const isOpen = activeIndex !== null && items[activeIndex] !== undefined;
  const activeItem = isOpen ? items[activeIndex] : null;
  const canNavigate = items.length > 1;

  const goPrev = useCallback(() => {
    if (activeIndex === null || items.length < 2) return;
    setZoomed(false);
    onChangeIndex((activeIndex - 1 + items.length) % items.length);
  }, [activeIndex, items.length, onChangeIndex]);

  const goNext = useCallback(() => {
    if (activeIndex === null || items.length < 2) return;
    setZoomed(false);
    onChangeIndex((activeIndex + 1) % items.length);
  }, [activeIndex, items.length, onChangeIndex]);

  // Synchronize native <dialog> top-layer modal open/close state
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      setZoomed(false);
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  // Sync React state when browser closes dialog (Esc, <form method="dialog">, closedby)
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = "";
      setZoomed(false);
      onChangeIndex(null);
    };

    dialog.addEventListener("close", handleClose);
    return () => {
      dialog.removeEventListener("close", handleClose);
    };
  }, [onChangeIndex]);

  // Safari fallback for closedby="any" light dismiss (pointer position test)
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if ("closedBy" in HTMLDialogElement.prototype) return;

    const isOutside = (event: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        event.clientX < r.left ||
        event.clientX > r.right ||
        event.clientY < r.top ||
        event.clientY > r.bottom
      );
    };

    let pressedOutside = false;
    const handlePointerDown = (event: PointerEvent) => {
      pressedOutside = isOutside(event);
    };
    const handlePointerUp = (event: PointerEvent) => {
      if (pressedOutside && isOutside(event) && dialog.open) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener("pointerdown", handlePointerDown);
    dialog.addEventListener("pointerup", handlePointerUp);
    return () => {
      dialog.removeEventListener("pointerdown", handlePointerDown);
      dialog.removeEventListener("pointerup", handlePointerUp);
    };
  }, []);

  // Keyboard arrow navigation while open
  useEffect(() => {
    if (!isOpen || !canNavigate) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        goPrev();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        goNext();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, canNavigate, goPrev, goNext]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      className="cedro-lightbox no-print w-[95vw] max-w-6xl overflow-hidden shadow-[0_24px_80px_rgba(0,0,0,0.7)]"
      {...({ closedby: "any" } as Record<string, string>)}
    >
      {activeItem ? (
        <div className="flex max-h-[92dvh] flex-col bg-[#0D1018]">
          {/* Header */}
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-white/10 px-5 py-4 sm:px-6">
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-md border border-[#10B981]/35 bg-[#10B981]/12 px-2 py-0.5 font-mono text-xs font-semibold text-[#6EE7B7]">
                  {activeItem.code}
                </span>
                {canNavigate && activeIndex !== null ? (
                  <span className="font-mono text-xs text-slate-400 tabular-nums">
                    {activeIndex + 1} / {items.length}
                  </span>
                ) : null}
              </div>
              <h1
                id={titleId}
                className="mt-1.5 text-lg font-bold tracking-tight text-slate-50 sm:text-xl"
              >
                {activeItem.title}
              </h1>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setZoomed((prev) => !prev)}
                aria-pressed={zoomed}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.06] px-3 py-2 text-xs font-semibold text-slate-200 transition hover:border-[#10B981]/50 hover:text-[#6EE7B7]"
              >
                {zoomed ? (
                  <>
                    <ZoomOut className="h-4 w-4" />
                    <span>1×</span>
                  </>
                ) : (
                  <>
                    <ZoomIn className="h-4 w-4" />
                    <span>1.8×</span>
                  </>
                )}
              </button>

              <form method="dialog">
                <button
                  type="submit"
                  autoFocus
                  aria-label="Cerrar visor"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/[0.06] text-slate-200 transition hover:border-[#D4AF37]/50 hover:text-[#F3E5AB]"
                >
                  <X className="h-4 w-4" />
                </button>
              </form>
            </div>
          </div>

          {/* Image Stage */}
          <div className="relative flex-1 overflow-auto bg-[#06070B] p-3 sm:p-5">
            <div
              className={`mx-auto transition-transform duration-300 ${
                zoomed ? "w-[180%] max-w-none cursor-zoom-out" : "w-full cursor-zoom-in"
              }`}
              onClick={() => setZoomed((prev) => !prev)}
            >
              <Image
                src={activeItem.imagePath}
                alt={`${activeItem.title} — ${activeItem.subtitle}`}
                width={activeItem.width}
                height={activeItem.height}
                sizes={zoomed ? "180vw" : "(max-width: 1280px) 92vw, 1152px"}
                className="mx-auto h-auto w-full rounded-xl border border-white/10 bg-white object-contain"
              />
            </div>

            {canNavigate ? (
              <>
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Anterior imagen"
                  className="fixed top-1/2 left-4 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-[#090A0F]/85 text-slate-100 backdrop-blur-md transition hover:border-[#10B981]/60 hover:text-[#6EE7B7] sm:inline-flex"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Siguiente imagen"
                  className="fixed top-1/2 right-4 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-[#090A0F]/85 text-slate-100 backdrop-blur-md transition hover:border-[#10B981]/60 hover:text-[#6EE7B7] sm:inline-flex"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            ) : null}
          </div>

          {/* Caption & Metrics Footer */}
          <div className="flex flex-col gap-3 border-t border-white/10 bg-[#0D1018] px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <div className="min-w-0 flex-1 space-y-2">
              <p className="text-sm leading-relaxed text-slate-300">
                {activeItem.description}
              </p>
              {activeItem.metrics && activeItem.metrics.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {activeItem.metrics.map((metric) => (
                    <span
                      key={`${activeItem.id}-${metric.label}`}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-xs ${
                        METRIC_TONE_CLASSES[metric.tone ?? "neutral"]
                      }`}
                    >
                      <span className="opacity-80">{metric.label}:</span>
                      <strong className="font-semibold">{metric.value}</strong>
                    </span>
                  ))}
                </div>
              ) : null}
            </div>

            {canNavigate ? (
              <div className="flex shrink-0 items-center justify-end gap-2 sm:hidden">
                <button
                  type="button"
                  onClick={goPrev}
                  className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-white/[0.06] px-3 py-2 text-xs font-semibold text-slate-200"
                >
                  <ChevronLeft className="h-4 w-4" />
                  <span>Anterior</span>
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-white/[0.06] px-3 py-2 text-xs font-semibold text-slate-200"
                >
                  <span>Siguiente</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            ) : null}
          </div>
        </div>
      ) : null}
    </dialog>
  );
}
