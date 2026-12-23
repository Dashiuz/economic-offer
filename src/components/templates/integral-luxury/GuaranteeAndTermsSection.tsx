"use client";

import { useState } from "react";
import {
  Check,
  Copy,
  CreditCard,
  Landmark,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Printer,
  ShieldCheck,
} from "lucide-react";
import { formatCOP } from "@/lib/format";
import type {
  IntegralCommercialTerms,
  IntegralFinancialSummary,
  QuoteMetadata,
} from "@/types/proposal";

interface GuaranteeAndTermsSectionProps {
  metadata: QuoteMetadata;
  financialSummary: IntegralFinancialSummary;
  commercialTerms: IntegralCommercialTerms;
}

export default function GuaranteeAndTermsSection({
  metadata,
  financialSummary,
  commercialTerms,
}: GuaranteeAndTermsSectionProps) {
  const [copiedField, setCopiedField] = useState<"account" | "nit" | null>(
    null
  );

  const handleCopy = async (value: string, field: "account" | "nit") => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => {
        setCopiedField((prev) => (prev === field ? null : prev));
      }, 2200);
    } catch {
      setCopiedField(null);
    }
  };

  const mailtoSubject = encodeURIComponent(
    `Propuesta ${metadata.quoteNumber} — ${metadata.client.building}`
  );
  const mailtoHref = `mailto:${metadata.provider.email}?subject=${mailtoSubject}`;

  return (
    <section
      id="garantia"
      className="relative border-t border-white/6 py-16 sm:py-20"
    >
      <div className="domus-container">
        <div className="max-w-3xl">
          <p className="font-mono text-xs font-semibold tracking-[0.2em] text-[#D4AF37] uppercase sm:text-sm">
            06 · Respaldo Contractual y Cierre Ejecutivo
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-[-0.025em] text-slate-50 sm:text-4xl">
            Garantía de Precio Fijo, Forma de Pago y Contacto Directo
          </h2>
        </div>

        {/* Highlighted Fixed Price Guarantee Card */}
        <article className="luxury-card mt-8 overflow-hidden rounded-3xl border-[#10B981]/40 bg-gradient-to-br from-[#10B981]/[0.1] via-[#12141D]/90 to-[#090A0F] p-6 sm:p-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
            <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#10B981]/40 bg-[#10B981]/15 text-[#6EE7B7]">
              <ShieldCheck className="h-7 w-7" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="font-mono text-xs font-semibold tracking-[0.18em] text-[#6EE7B7] uppercase">
                Respaldo Contractual {metadata.provider.legalName}.
              </p>
              <h3 className="mt-1 text-xl font-bold text-slate-50 sm:text-2xl">
                {commercialTerms.guarantee.title}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-slate-200">
                {commercialTerms.guarantee.statement}
              </p>
              <p className="mt-3 border-t border-white/10 pt-3 text-xs italic text-slate-400">
                * {commercialTerms.guarantee.exclusionNote}
              </p>
            </div>
          </div>
        </article>

        {/* Payment Scheme + Bank Details | Direct Contact */}
        <div className="print-cols-2 mt-6 grid gap-6 lg:grid-cols-12">
          {/* Payment & Bank Block */}
          <article className="luxury-card flex flex-col justify-between rounded-3xl border-[#D4AF37]/30 p-6 sm:p-7 lg:col-span-7">
            <div>
              <div className="flex items-center gap-2.5">
                <CreditCard className="h-5 w-5 text-[#D4AF37]" />
                <h3 className="text-lg font-bold text-slate-100 sm:text-xl">
                  {commercialTerms.paymentSchemeTitle}
                </h3>
              </div>
              <p className="mt-1.5 text-sm text-slate-400">
                {commercialTerms.paymentSchemeSubtitle}
              </p>

              <div className="print-cols-2 mt-5 grid gap-4 sm:grid-cols-2">
                {commercialTerms.phases.map((phase) => (
                  <div
                    key={phase.step}
                    className="rounded-2xl border border-white/10 bg-[#090A0F]/80 p-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold text-[#6EE7B7]">
                        Hito {phase.step}
                      </span>
                      <span className="rounded-full border border-[#D4AF37]/35 bg-[#D4AF37]/12 px-2.5 py-0.5 font-mono text-xs font-bold text-[#F3E5AB]">
                        {phase.percentage}
                      </span>
                    </div>
                    <p className="mt-2 text-base font-bold text-slate-100">
                      {phase.title}
                    </p>
                    <p className="text-gold-gradient mt-1 font-mono text-xl font-bold tabular-nums">
                      {formatCOP(phase.amount)}
                    </p>
                    <p className="mt-1.5 text-xs text-slate-400">{phase.note}</p>
                  </div>
                ))}
              </div>

              <div className="mt-4 rounded-2xl border border-white/10 bg-[#090A0F]/60 px-4 py-3 text-xs text-slate-300">
                <p>
                  <strong className="text-slate-100">
                    Total proyecto (IVA incluido):
                  </strong>{" "}
                  <span className="font-mono font-semibold text-[#F3E5AB] tabular-nums">
                    {formatCOP(financialSummary.total)} COP
                  </span>{" "}
                  · {commercialTerms.validityNote}
                </p>
                <p className="mt-1 text-slate-400">
                  {commercialTerms.taxNote}
                </p>
              </div>
            </div>

            {/* Official Bank Account with Copy buttons */}
            <div className="mt-6 rounded-2xl border border-[#D4AF37]/25 bg-[#090A0F]/90 p-5">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-[#D4AF37] uppercase">
                <Landmark className="h-4 w-4" />
                <span>Datos Bancarios Oficiales</span>
              </div>

              <div className="mt-3 space-y-2.5 text-sm text-slate-200">
                <p>
                  <strong className="text-slate-400">Banco:</strong>{" "}
                  {commercialTerms.bankAccount.bank} ·{" "}
                  {commercialTerms.bankAccount.accountType}
                </p>
                <p>
                  <strong className="text-slate-400">Titular:</strong>{" "}
                  {commercialTerms.bankAccount.holder}.
                </p>

                <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5">
                  <div>
                    <span className="text-xs text-slate-400">
                      Cuenta Corriente N.º{" "}
                    </span>
                    <strong className="font-mono text-base text-slate-50 tabular-nums">
                      {commercialTerms.bankAccount.accountNumber}
                    </strong>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      handleCopy(
                        commercialTerms.bankAccount.accountNumber,
                        "account"
                      )
                    }
                    className="no-print inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.06] px-3 py-1.5 text-xs font-semibold text-slate-200 transition hover:border-[#10B981]/50 hover:text-[#6EE7B7]"
                  >
                    {copiedField === "account" ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#10B981]" />
                        <span>Copiado</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-[#D4AF37]" />
                        <span>Copiar cuenta</span>
                      </>
                    )}
                  </button>
                </div>

                {commercialTerms.bankAccount.nit ? (
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5">
                    <div>
                      <span className="text-xs text-slate-400">NIT: </span>
                      <strong className="font-mono text-base text-slate-50 tabular-nums">
                        {commercialTerms.bankAccount.nit}
                      </strong>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        handleCopy(commercialTerms.bankAccount.nit!, "nit")
                      }
                      className="no-print inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.06] px-3 py-1.5 text-xs font-semibold text-slate-200 transition hover:border-[#10B981]/50 hover:text-[#6EE7B7]"
                    >
                      {copiedField === "nit" ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#10B981]" />
                          <span>Copiado</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5 text-[#D4AF37]" />
                          <span>Copiar NIT</span>
                        </>
                      )}
                    </button>
                  </div>
                ) : null}
              </div>
            </div>
          </article>

          {/* Direct Contact & CTAs */}
          <article className="luxury-card flex flex-col justify-between rounded-3xl border-[#10B981]/30 p-6 sm:p-7 lg:col-span-5">
            <div>
              <p className="font-mono text-xs font-semibold tracking-[0.18em] text-[#6EE7B7] uppercase">
                Atención Ejecutiva
              </p>
              <h3 className="mt-2 text-2xl font-bold text-slate-50">
                {metadata.provider.representative}
              </h3>
              <p className="mt-1 text-sm font-medium text-[#38BDF8]">
                {metadata.provider.role}
              </p>
              <p className="mt-0.5 text-xs text-slate-400">
                {metadata.provider.brandName} · Cotización #
                {metadata.quoteNumber}
              </p>

              <div className="mt-6 space-y-3 rounded-2xl border border-white/10 bg-[#090A0F]/80 p-5 text-sm text-slate-300">
                <p className="flex items-center gap-3 font-mono">
                  <Phone className="h-4 w-4 shrink-0 text-[#10B981]" />
                  <span>{metadata.provider.phoneFormatted}</span>
                </p>
                <p className="flex items-center gap-3 break-all">
                  <Mail className="h-4 w-4 shrink-0 text-[#D4AF37]" />
                  <span>{metadata.provider.email}</span>
                </p>
                <p className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]" />
                  <span>{metadata.provider.address}</span>
                </p>
              </div>
            </div>

            <div className="no-print mt-6 space-y-3">
              <a
                href={metadata.provider.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#10B981] to-[#059669] px-5 py-3.5 text-sm font-bold text-white shadow-[0_8px_28px_rgba(16,185,129,0.28)] transition hover:brightness-110"
              >
                <MessageCircle className="h-5 w-5" />
                <span>Coordinar por WhatsApp</span>
              </a>

              <a
                href={mailtoHref}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#D4AF37]/40 bg-[#D4AF37]/10 px-5 py-3 text-sm font-semibold text-[#F3E5AB] transition hover:bg-[#D4AF37]/20"
              >
                <Mail className="h-4 w-4" />
                <span>Enviar Correo</span>
              </a>

              <button
                type="button"
                onClick={() => window.print()}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.05] px-5 py-3 text-sm font-semibold text-slate-200 transition hover:border-white/30 hover:text-white"
              >
                <Printer className="h-4 w-4" />
                <span>Exportar PDF / Imprimir</span>
              </button>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
