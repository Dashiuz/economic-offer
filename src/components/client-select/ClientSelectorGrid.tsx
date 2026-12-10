"use client";

import { useId, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Building2,
  CalendarDays,
  Check,
  Copy,
  FileText,
  LogOut,
  MapPin,
  Search,
  Sparkles,
} from "lucide-react";
import { logoutAdminAction } from "@/app/client-select/actions";
import { SHARED_PROVIDER_BASE } from "@/data/shared/provider";
import { formatCOP } from "@/lib/format";
import type { ClientCatalogEntry } from "@/types/proposal";

export default function ClientSelectorGrid({
  clients,
}: {
  clients: ClientCatalogEntry[];
}) {
  const [query, setQuery] = useState("");
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null);
  const searchId = useId();

  const filteredClients = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return clients;
    return clients.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.quoteNumber.toLowerCase().includes(q) ||
        c.subtitle.toLowerCase().includes(q) ||
        (c.address?.toLowerCase().includes(q) ?? false)
    );
  }, [clients, query]);

  const handleCopyLink = async (slug: string) => {
    try {
      const url = `${window.location.origin}/${slug}`;
      await navigator.clipboard.writeText(url);
      setCopiedSlug(slug);
      window.setTimeout(() => {
        setCopiedSlug((prev) => (prev === slug ? null : prev));
      }, 2200);
    } catch {
      setCopiedSlug(null);
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 h-[32rem] w-[60rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.1)_0%,rgba(56,189,248,0.05)_45%,transparent_72%)] blur-3xl"
      />

      <header className="sticky top-0 z-30 border-b border-white/8 bg-[#090A0F]/85 backdrop-blur-xl">
        <div className="domus-container flex h-16 items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-[#050608] px-2.5 py-1.5">
              <span className="relative h-8 w-8 shrink-0">
                <Image
                  src={SHARED_PROVIDER_BASE.logoPath}
                  alt={`Logo ${SHARED_PROVIDER_BASE.brandName}`}
                  fill
                  sizes="32px"
                  className="object-contain"
                />
              </span>
              <span className="text-sm font-bold tracking-[0.14em] text-slate-100 uppercase sm:text-base">
                {SHARED_PROVIDER_BASE.brandName}
              </span>
            </span>
            <span className="hidden border-l border-white/12 pl-3 text-sm font-medium text-slate-300 sm:inline">
              Selector de Clientes
            </span>
          </div>

          <form action={logoutAdminAction}>
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-white/[0.04] px-3.5 py-2 text-xs font-semibold text-slate-300 transition hover:border-[#D4AF37]/40 hover:text-[#F3E5AB] sm:text-sm"
            >
              <LogOut className="h-4 w-4" />
              <span>Cerrar sesión</span>
            </button>
          </form>
        </div>
      </header>

      <main id="main-content" className="domus-container relative py-12 sm:py-16">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.22em] text-[#D4AF37] uppercase sm:text-sm">
              Administración de Ofertas Económicas
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-[-0.03em] text-slate-50 sm:text-4xl">
              Seleccione un Cliente para Presentar
            </h1>
            <p className="mt-2 max-w-2xl text-base text-slate-400">
              Cada cliente cuenta con su ruta independiente para compartir de
              forma privada sin exponer las propuestas de otras copropiedades.
            </p>
          </div>

          <div className="relative w-full lg:max-w-sm">
            <label htmlFor={searchId} className="visually-hidden">
              Buscar cliente o cotización
            </label>
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
            />
            <input
              id={searchId}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar cliente, cotización o dirección..."
              className="w-full rounded-xl border border-white/12 bg-[#12141D]/90 py-3 pr-4 pl-10 text-sm text-slate-100 placeholder:text-slate-500 focus:border-[#D4AF37]/60 focus:outline-none"
            />
          </div>
        </div>

        {filteredClients.length === 0 ? (
          <div className="luxury-card mt-8 rounded-3xl p-10 text-center text-slate-400">
            No se encontraron clientes que coincidan con &ldquo;{query}&rdquo;.
          </div>
        ) : (
          <div className="mt-8 grid items-stretch gap-6 md:grid-cols-2 xl:grid-cols-3">
            {filteredClients.map((client) => {
              const isActive = client.status === "active";
              const isCopied = copiedSlug === client.slug;

              return (
                <article
                  key={client.slug}
                  className={`luxury-card flex h-full flex-col justify-between overflow-hidden rounded-3xl ${
                    isActive
                      ? "border-[#D4AF37]/30"
                      : "border-white/10 opacity-95"
                  }`}
                >
                  <div>
                    {/* Visual Header */}
                    <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-white/8 bg-[#0D1018]">
                      {client.thumbnail ? (
                        <Image
                          src={client.thumbnail}
                          alt={`Fachada ${client.name}`}
                          fill
                          sizes="(max-width: 768px) 100vw, 33vw"
                          className="object-cover"
                        />
                      ) : (
                        <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.12)_0%,transparent_70%)] p-6 text-center">
                          <Building2 className="h-10 w-10 text-[#D4AF37]/70" />
                          <span className="font-mono text-xs tracking-wider text-slate-400 uppercase">
                            /{client.slug}
                          </span>
                        </div>
                      )}
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-[#090A0F] via-[#090A0F]/25 to-transparent"
                      />

                      <span
                        className={`absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-xs font-semibold backdrop-blur-md ${
                          isActive
                            ? "border-[#10B981]/45 bg-[#090A0F]/85 text-[#6EE7B7]"
                            : "border-amber-400/45 bg-[#090A0F]/85 text-amber-300"
                        }`}
                      >
                        <Sparkles className="h-3 w-3" />
                        {isActive ? "Activa" : "En preparación"}
                      </span>

                      <span className="absolute right-3 bottom-3 rounded-lg border border-white/15 bg-[#090A0F]/85 px-2.5 py-1 font-mono text-xs text-slate-300 backdrop-blur-md">
                        /{client.slug}
                      </span>
                    </div>

                    {/* Client Content */}
                    <div className="p-6">
                      <div className="flex items-center gap-2 font-mono text-xs text-[#D4AF37]">
                        <FileText className="h-3.5 w-3.5" />
                        <span>Cotización #{client.quoteNumber}</span>
                      </div>
                      <h2 className="mt-2 text-xl font-bold text-slate-50 sm:text-2xl">
                        {client.name}
                      </h2>
                      <p className="mt-1 text-sm text-slate-400">
                        {client.subtitle}
                      </p>

                      <div className="mt-4 space-y-2 text-xs text-slate-300 sm:text-sm">
                        {client.address ? (
                          <p className="flex items-center gap-2">
                            <MapPin className="h-3.5 w-3.5 shrink-0 text-[#38BDF8]" />
                            <span>{client.address}</span>
                          </p>
                        ) : null}
                        <p className="flex items-center gap-2">
                          <CalendarDays className="h-3.5 w-3.5 shrink-0 text-[#D4AF37]" />
                          <span>{client.date}</span>
                        </p>
                      </div>

                      {typeof client.totalAmount === "number" ? (
                        <div className="mt-5 rounded-2xl border border-[#D4AF37]/25 bg-[#090A0F]/70 px-4 py-3">
                          <div className="flex items-baseline justify-between gap-2">
                            <span className="text-xs font-semibold text-slate-400 uppercase">
                              Total Neto
                            </span>
                            <span className="text-gold-gradient font-mono text-lg font-bold tabular-nums">
                              {formatCOP(client.totalAmount)}
                            </span>
                          </div>
                          {client.itemCount || client.paymentSchemeLabel ? (
                            <p className="mt-1 font-mono text-xs text-slate-400">
                              {client.itemCount
                                ? `${client.itemCount} ítems`
                                : ""}
                              {client.itemCount && client.paymentSchemeLabel
                                ? " · "
                                : ""}
                              {client.paymentSchemeLabel ?? ""}
                            </p>
                          ) : null}
                        </div>
                      ) : null}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-3 border-t border-white/8 px-6 py-4">
                    <Link
                      href={`/${client.slug}`}
                      className={`inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition ${
                        isActive
                          ? "bg-gradient-to-r from-[#D4AF37] to-[#F3E5AB] text-[#090A0F] hover:brightness-105"
                          : "border border-white/15 bg-white/[0.06] text-slate-200 hover:border-[#D4AF37]/40"
                      }`}
                    >
                      <span>
                        {isActive ? "Abrir Propuesta" : "Ver Estado"}
                      </span>
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>

                    <button
                      type="button"
                      onClick={() => handleCopyLink(client.slug)}
                      title={`Copiar enlace /${client.slug}`}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.04] px-3.5 py-2.5 text-xs font-semibold text-slate-200 transition hover:border-[#D4AF37]/50 hover:text-[#F3E5AB]"
                    >
                      {isCopied ? (
                        <>
                          <Check className="h-4 w-4 text-[#10B981]" />
                          <span>Copiado</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4 text-[#D4AF37]" />
                          <span>Copiar link</span>
                        </>
                      )}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
