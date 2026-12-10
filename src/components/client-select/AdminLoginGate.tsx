"use client";

import { useActionState, useId, useState } from "react";
import Image from "next/image";
import { Eye, EyeOff, LockKeyhole, ShieldCheck } from "lucide-react";
import {
  loginAdminAction,
  type LoginActionState,
} from "@/app/client-select/actions";
import { SHARED_PROVIDER_BASE } from "@/data/shared/provider";

const initialState: LoginActionState = {};

export default function AdminLoginGate() {
  const [state, formAction, isPending] = useActionState(
    loginAdminAction,
    initialState
  );
  const [showPassword, setShowPassword] = useState(false);
  const passwordId = useId();
  const errorId = useId();

  return (
    <main
      id="main-content"
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-5 py-12"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-[30rem] w-[54rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.12)_0%,rgba(56,189,248,0.06)_45%,transparent_72%)] blur-3xl"
      />

      <div className="luxury-card relative w-full max-w-md rounded-3xl border-[#D4AF37]/30 p-7 sm:p-9">
        <div className="flex items-center gap-3">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-[#050608] p-2">
            <span className="relative h-full w-full">
              <Image
                src={SHARED_PROVIDER_BASE.logoPath}
                alt={`Logo ${SHARED_PROVIDER_BASE.brandName}`}
                fill
                sizes="40px"
                className="object-contain"
              />
            </span>
          </span>
          <div>
            <p className="text-sm font-bold tracking-[0.16em] text-slate-100 uppercase">
              {SHARED_PROVIDER_BASE.brandName}
            </p>
            <p className="text-xs font-medium text-[#D4AF37]">
              Portal Comercial Privado
            </p>
          </div>
        </div>

        <div className="mt-7">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/35 bg-[#D4AF37]/10 px-3 py-1 font-mono text-xs font-semibold text-[#F3E5AB]">
            <ShieldCheck className="h-3.5 w-3.5 text-[#D4AF37]" />
            Acceso Administrador
          </span>
          <h1 className="mt-3 text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl">
            Selector de Propuestas Comerciales
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-400">
            Ingrese la clave de administración para visualizar los clientes
            disponibles y acceder a sus ofertas económicas.
          </p>
        </div>

        <form action={formAction} className="mt-6 space-y-4">
          <div>
            <label
              htmlFor={passwordId}
              className="mb-2 flex items-center gap-2 text-xs font-semibold tracking-wider text-slate-300 uppercase"
            >
              <LockKeyhole className="h-3.5 w-3.5 text-[#D4AF37]" />
              Clave de acceso
            </label>
            <div className="relative">
              <input
                id={passwordId}
                name="password"
                type={showPassword ? "text" : "password"}
                required
                autoComplete="current-password"
                autoFocus
                aria-invalid={Boolean(state.error)}
                aria-describedby={state.error ? errorId : undefined}
                placeholder="Ingrese la clave..."
                className="w-full rounded-xl border border-white/15 bg-[#090A0F]/90 py-3 pr-12 pl-4 font-mono text-sm text-slate-100 placeholder:text-slate-500 focus:border-[#D4AF37]/70 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={
                  showPassword ? "Ocultar clave" : "Mostrar clave"
                }
                className="absolute top-1/2 right-3 -translate-y-1/2 rounded-lg p-1.5 text-slate-400 transition hover:text-slate-200"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>

          {state.error ? (
            <p
              id={errorId}
              role="alert"
              className="rounded-xl border border-rose-500/35 bg-rose-500/10 px-4 py-2.5 text-sm font-medium text-rose-200"
            >
              {state.error}
            </p>
          ) : null}

          <button
            type="submit"
            disabled={isPending}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#F3E5AB] px-6 py-3.5 text-sm font-bold text-[#090A0F] shadow-[0_8px_28px_rgba(212,175,55,0.25)] transition hover:brightness-105 disabled:opacity-60"
          >
            {isPending ? "Verificando..." : "Ingresar al Selector"}
          </button>
        </form>
      </div>
    </main>
  );
}
