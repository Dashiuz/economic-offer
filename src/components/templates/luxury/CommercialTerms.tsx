"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, MotionConfig } from "framer-motion";
import {
  CalendarCheck2,
  Check,
  Copy,
  FileCheck2,
  Landmark,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Printer,
  ShieldAlert,
  ShieldCheck,
  Wallet,
} from "lucide-react";
import { formatCOP } from "@/lib/format";
import type {
  CommercialTermsContent,
  FinancialSummary,
  QuoteMetadata,
} from "@/types/proposal";

interface CommercialTermsProps {
  metadata: QuoteMetadata;
  financialSummary: FinancialSummary;
  commercialTerms: CommercialTermsContent;
}

export default function CommercialTerms({
  metadata,
  financialSummary,
  commercialTerms,
}: CommercialTermsProps) {
  const [copiedAccount, setCopiedAccount] = useState(false);

  const handlePrint = () => {
    window.print();
  };

  const handleCopyAccount = async () => {
    try {
      await navigator.clipboard.writeText(
        commercialTerms.paymentScheme.bankAccount.accountNumber
      );
      setCopiedAccount(true);
      window.setTimeout(() => setCopiedAccount(false), 2200);
    } catch {
      setCopiedAccount(false);
    }
  };

  const scheme = commercialTerms.paymentScheme;
  const mailtoSubject = encodeURIComponent(
    `Propuesta ${metadata.client.building} - Cotización ${metadata.quoteNumber}`
  );

  return (
    <MotionConfig reducedMotion="user">
      <section id="condiciones" className="relative pt-16 pb-24 sm:pt-24">
        <div className="domus-container">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-end justify-between gap-4"
          >
            <div>
              <p className="text-xs font-semibold tracking-[0.22em] text-[#10B981] uppercase sm:text-sm">
                Condiciones Comerciales y Contacto
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-[-0.03em] text-slate-50 sm:text-4xl lg:text-[2.65rem]">
                Forma de Pago, Garantía y Atención Directa
              </h2>
            </div>
            <span className="rounded-full border border-[#10B981]/30 bg-[#10B981]/10 px-3.5 py-1 font-mono text-xs font-semibold text-[#10B981] sm:text-sm">
              Sin mensualidades
            </span>
          </motion.div>

          {/* Single Mandatory 50/50 Payment Scheme Card + Tax Transparency + Bank Account */}
          <motion.article
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="luxury-card print-keep-together mt-8 rounded-3xl border-[#D4AF37]/40 bg-gradient-to-br from-[#D4AF37]/10 via-[#12141D] to-[#12141D] p-6 sm:p-8"
          >
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#D4AF37]/35 bg-[#D4AF37]/15 text-[#F3E5AB]">
                  <Wallet className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-xl font-bold text-slate-50 sm:text-2xl">
                    {scheme.title}
                  </h3>
                  <p className="mt-0.5 text-sm text-slate-400 sm:text-base">
                    {scheme.subtitle}
                  </p>
                </div>
              </div>

              <div className="flex flex-col items-start gap-1 sm:items-end">
                <span className="rounded-full border border-[#10B981]/40 bg-[#10B981]/15 px-3.5 py-1 font-mono text-xs font-bold text-[#6EE7B7] sm:text-sm">
                  {scheme.badge}
                </span>
                <span className="text-gold-gradient font-mono text-2xl font-bold tabular-nums sm:text-3xl">
                  {formatCOP(financialSummary.total)}
                </span>
              </div>
            </div>

            {/* Tax Transparency Strip (Art. 454 E.T.) */}
            <div className="mt-5 rounded-2xl border border-[#D4AF37]/30 bg-[#090A0F]/70 px-4 py-3.5 sm:px-5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-slate-300 tabular-nums sm:text-sm">
                <span>
                  Subtotal bruto:{" "}
                  <strong className="text-slate-100">
                    {formatCOP(financialSummary.subtotal)}
                  </strong>
                </span>
                <span>
                  Dto. {Math.round(financialSummary.discountRate * 100)}%:{" "}
                  <strong className="text-[#10B981]">
                    -{formatCOP(financialSummary.discountAmount)}
                  </strong>
                </span>
                <span>
                  Base gravable:{" "}
                  <strong className="text-slate-100">
                    {formatCOP(financialSummary.discountedSubtotal)}
                  </strong>
                </span>
                <span>
                  IVA {Math.round(financialSummary.ivaRate * 100)}%:{" "}
                  <strong className="text-[#38BDF8]">
                    {formatCOP(financialSummary.ivaAmount)}
                  </strong>
                </span>
                <span>
                  Total neto:{" "}
                  <strong className="text-[#F3E5AB]">
                    {formatCOP(financialSummary.total)}
                  </strong>
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-400 sm:text-sm">
                {scheme.taxNote}
              </p>
            </div>

            {/* Two 50% Payment Milestones */}
            <div className="print-cols-2 mt-5 grid gap-4 md:grid-cols-2">
              {scheme.phases.map((phase) => (
                <div
                  key={phase.step}
                  className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#090A0F]/65 p-5"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold text-[#38BDF8] sm:text-sm">
                        PAGO {phase.step}
                      </span>
                      <span className="rounded-lg bg-[#D4AF37]/15 px-3 py-0.5 font-mono text-sm font-bold text-[#F3E5AB]">
                        {phase.percentage}
                      </span>
                    </div>
                    <h4 className="mt-3 text-base font-bold text-slate-100 sm:text-lg">
                      {phase.title}
                    </h4>
                    <p className="mt-2 font-mono text-2xl font-bold text-[#F3E5AB] tabular-nums sm:text-3xl">
                      {formatCOP(phase.amount)}
                    </p>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-slate-400">
                    {phase.note}
                  </p>
                </div>
              ))}
            </div>

            {/* Bank Account Bar with Copy Button */}
            <div className="mt-5 flex flex-col justify-between gap-4 rounded-2xl border border-[#38BDF8]/30 bg-[#090A0F]/75 px-5 py-4 sm:flex-row sm:items-center">
              <div className="flex items-start gap-3 sm:items-center">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#38BDF8]/30 bg-[#38BDF8]/12 text-[#38BDF8]">
                  <Landmark className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-semibold tracking-wider text-[#38BDF8] uppercase">
                    Cuenta Bancaria Autorizada para Pagos
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-slate-100 sm:text-base">
                    {scheme.bankAccount.bank} ·{" "}
                    {scheme.bankAccount.accountType} No.{" "}
                    <span className="font-mono text-[#F3E5AB]">
                      {scheme.bankAccount.accountNumber}
                    </span>
                  </p>
                  <p className="text-xs text-slate-400 sm:text-sm">
                    A nombre de{" "}
                    <strong className="text-slate-200">
                      {scheme.bankAccount.holder}
                    </strong>
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCopyAccount}
                className="no-print inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-[#D4AF37]/40 bg-[#D4AF37]/12 px-4 py-2.5 text-sm font-semibold text-[#F3E5AB] transition hover:bg-[#D4AF37]/22"
              >
                {copiedAccount ? (
                  <>
                    <Check className="h-4 w-4 text-[#10B981]" />
                    <span>Cuenta copiada</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-[#D4AF37]" />
                    <span>Copiar cuenta</span>
                  </>
                )}
              </button>
            </div>
          </motion.article>

          <div className="print-cols-2 mt-6 grid items-stretch gap-6 lg:grid-cols-12">
            {/* Warranty & Validity */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.5,
                delay: 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="luxury-card print-keep-together flex flex-col justify-between rounded-3xl p-6 sm:p-8 lg:col-span-7"
            >
              <div className="print-cols-2 grid gap-6 sm:grid-cols-2">
                <div>
                  <div className="flex items-center gap-2.5 text-base font-bold text-slate-100">
                    <ShieldCheck className="h-5 w-5 text-[#10B981]" />
                    {commercialTerms.warranty.duration}
                  </div>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-slate-300 sm:text-base">
                    {commercialTerms.warranty.description}
                  </p>
                </div>

                <div>
                  <div className="flex items-center gap-2.5 text-base font-bold text-slate-100">
                    <CalendarCheck2 className="h-5 w-5 text-[#38BDF8]" />
                    Validez: {commercialTerms.validity.days} Días Calendario
                  </div>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-slate-300 sm:text-base">
                    {commercialTerms.validity.description}
                  </p>
                </div>
              </div>

              <div className="mt-5 space-y-3">
                <div className="flex items-start gap-3 rounded-2xl border border-amber-500/20 bg-amber-500/[0.05] p-4">
                  <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
                  <p className="text-sm leading-relaxed text-slate-300">
                    <strong className="text-amber-200">Nota legal: </strong>
                    {commercialTerms.warranty.exclusions}
                  </p>
                </div>

                <div className="flex items-start gap-3 rounded-2xl border border-[#38BDF8]/25 bg-[#38BDF8]/[0.05] p-4">
                  <FileCheck2 className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]" />
                  <p className="text-sm leading-relaxed text-slate-300">
                    <strong className="text-[#38BDF8]">
                      {commercialTerms.scopeDelimitation.title}:{" "}
                    </strong>
                    {commercialTerms.scopeDelimitation.description}
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Executive Contact & Print Card */}
            <motion.aside
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.55,
                delay: 0.12,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="luxury-card print-keep-together flex h-full flex-col justify-between rounded-3xl border-[#D4AF37]/30 p-6 sm:p-8 lg:col-span-5"
            >
              <div>
                <div className="print-dark-logo inline-flex items-center gap-3.5 rounded-2xl border border-white/10 bg-[#050608] px-4 py-2.5">
                  <span className="relative h-12 w-12 shrink-0 sm:h-14 sm:w-14">
                    <Image
                      src={metadata.provider.logoPath}
                      alt={`Logo ${metadata.provider.brandName}`}
                      fill
                      sizes="56px"
                      className="object-contain"
                    />
                  </span>
                  <span className="text-xl font-bold tracking-[0.14em] text-slate-100 uppercase">
                    {metadata.provider.brandName}
                  </span>
                </div>

                <div className="mt-6">
                  <p className="font-mono text-xs font-semibold tracking-wider text-[#D4AF37] uppercase sm:text-sm">
                    Contacto Directo de Gerencia
                  </p>
                  <h3 className="mt-1.5 text-2xl font-bold text-slate-50 sm:text-3xl">
                    {metadata.provider.representative}
                  </h3>
                  <p className="mt-1 text-base font-medium text-[#38BDF8]">
                    {metadata.provider.role} · {metadata.provider.legalName}
                  </p>
                </div>

                <dl className="mt-6 space-y-3.5 text-[15px] text-slate-300 sm:text-base">
                  <div className="flex items-center gap-3">
                    <Phone className="h-4 w-4 shrink-0 text-[#D4AF37]" />
                    <dt className="visually-hidden">Teléfono</dt>
                    <dd className="font-mono">
                      {metadata.provider.phoneFormatted}
                    </dd>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="h-4 w-4 shrink-0 text-[#D4AF37]" />
                    <dt className="visually-hidden">Correo electrónico</dt>
                    <dd className="break-all">{metadata.provider.email}</dd>
                  </div>
                  <div className="flex items-center gap-3">
                    <MapPin className="h-4 w-4 shrink-0 text-[#D4AF37]" />
                    <dt className="visually-hidden">Dirección</dt>
                    <dd>{metadata.provider.address}</dd>
                  </div>
                </dl>
              </div>

              <div className="no-print mt-8 space-y-3">
                <a
                  href={metadata.provider.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#10B981] to-[#059669] px-5 py-4 text-base font-bold text-white shadow-[0_8px_28px_rgba(16,185,129,0.28)] transition hover:brightness-110"
                >
                  <MessageCircle className="h-5 w-5" />
                  Consultar o Aprobar por WhatsApp
                </a>

                <div className="grid grid-cols-2 gap-3">
                  <a
                    href={`mailto:${metadata.provider.email}?subject=${mailtoSubject}`}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3.5 text-sm font-semibold text-slate-100 transition hover:border-[#D4AF37]/50 hover:bg-white/[0.08]"
                  >
                    <Mail className="h-4 w-4 text-[#38BDF8]" />
                    Enviar Correo
                  </a>

                  <button
                    type="button"
                    onClick={handlePrint}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#D4AF37]/40 bg-[#D4AF37]/12 px-4 py-3.5 text-sm font-semibold text-[#F3E5AB] transition hover:bg-[#D4AF37]/22"
                  >
                    <Printer className="h-4 w-4 text-[#D4AF37]" />
                    Exportar PDF
                  </button>
                </div>
              </div>
            </motion.aside>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
