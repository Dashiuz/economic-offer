import Image from "next/image";
import { ShieldAlert } from "lucide-react";
import { SHARED_PROVIDER_BASE } from "@/data/shared/provider";

export default function NotFound() {
  return (
    <main
      id="main-content"
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-5 py-16"
    >
      <div className="luxury-card relative w-full max-w-lg rounded-3xl border-white/12 p-8 text-center sm:p-10">
        <div className="mx-auto inline-flex items-center gap-3 rounded-2xl border border-white/10 bg-[#050608] px-4 py-2">
          <span className="relative h-9 w-9 shrink-0">
            <Image
              src={SHARED_PROVIDER_BASE.logoPath}
              alt={`Logo ${SHARED_PROVIDER_BASE.brandName}`}
              fill
              sizes="36px"
              className="object-contain"
            />
          </span>
          <span className="text-base font-bold tracking-[0.14em] text-slate-100 uppercase">
            {SHARED_PROVIDER_BASE.brandName}
          </span>
        </div>

        <div className="mt-6 flex justify-center">
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-amber-400/35 bg-amber-400/10 text-amber-300">
            <ShieldAlert className="h-6 w-6" />
          </span>
        </div>

        <h1 className="mt-4 text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl">
          Propuesta no encontrada
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
          El enlace solicitado no corresponde a ninguna propuesta comercial
          vigente. Por favor verifique la dirección con su asesor de{" "}
          {SHARED_PROVIDER_BASE.brandName}.
        </p>
      </div>
    </main>
  );
}
