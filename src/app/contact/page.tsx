import React, { Suspense } from "react";
import type { Metadata } from "next";
import { MapPin, Phone, Mail, Globe, CheckCircle2 } from "lucide-react";
import { HARBOUR_DATA } from "@/data/harbourData";
import { QuoteForm } from "@/components/QuoteForm";

export const metadata: Metadata = {
  title: "Contact & Quote Request",
  description:
    "Contact HARBOUR HEAVEN at 5/22 Markland Drive, Derrimut VIC 3030, Australia or call +61 1800 512 360 for business supply and inventory management enquiries.",
};

interface ContactPageProps {
  searchParams: Promise<{ category?: string; sku?: string }>;
}

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const params = await searchParams;
  const initialCategory = params.category || "managed-inventory";
  const initialSku = params.sku || "";

  return (
    <>
      <section className="relative bg-[#061A36] text-white pt-14 sm:pt-20 pb-24 sm:pb-28">
        <div className="relative z-10 mx-auto max-w-[1320px] px-5 sm:px-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-medium text-sky-200">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Contact &amp; B2B Quote Request
          </span>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-[54px] font-extrabold leading-tight mt-4 max-w-3xl">
            Let&rsquo;s Simplify Your Supply Chain
          </h1>
          <p className="mt-4 max-w-2xl text-base sm:text-lg text-slate-200 leading-relaxed">
            Reach out to discuss managed inventory holding, custom B2B
            allocation, or scheduled supply across any of our six categories.
          </p>
        </div>
      </section>

      <section className="curved-band z-10 bg-[#F8FAFC] py-16 sm:py-24 pb-28">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Details */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-3xl bg-[#061A36] text-white p-7 sm:p-8 shadow-xl space-y-5">
                <div>
                  <span className="font-mono-tech text-xs uppercase tracking-wider text-sky-400">
                    Headquarters &amp; Warehouse
                  </span>
                  <h2 className="font-display text-2xl font-bold mt-1">
                    {HARBOUR_DATA.business.name}
                  </h2>
                </div>

                <div className="space-y-4 text-sm text-slate-200">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                    <div>
                      <div className="text-[11px] uppercase tracking-wider text-slate-400">
                        Address
                      </div>
                      <div>{HARBOUR_DATA.business.address}</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                    <div>
                      <div className="text-[11px] uppercase tracking-wider text-slate-400">
                        Telephone
                      </div>
                      <a
                        href={HARBOUR_DATA.business.phoneHref}
                        className="font-mono-tech font-semibold text-sky-300 hover:text-white"
                      >
                        {HARBOUR_DATA.business.phone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                    <div>
                      <div className="text-[11px] uppercase tracking-wider text-slate-400">
                        Email
                      </div>
                      <a
                        href={`mailto:${HARBOUR_DATA.business.email}`}
                        className="text-white hover:text-sky-300"
                      >
                        {HARBOUR_DATA.business.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Globe className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                    <div>
                      <div className="text-[11px] uppercase tracking-wider text-slate-400">
                        Website
                      </div>
                      <div className="font-mono-tech text-slate-200">
                        {HARBOUR_DATA.business.website}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-3xl border border-slate-200 bg-white p-6 space-y-3">
                <div className="font-display text-base font-bold text-[#061A36]">
                  B2B Supply Advantages
                </div>
                {HARBOUR_DATA.promotions.items.map((promo) => (
                  <div
                    key={promo.id}
                    className="flex items-start gap-2.5 text-sm text-slate-600"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#0284C7] shrink-0 mt-0.5" />
                    <span>{promo.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Quote Form */}
            <div className="lg:col-span-7">
              <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-9 shadow-xl shadow-slate-900/5">
                <h2 className="font-display text-2xl font-bold text-[#061A36]">
                  Business Enquiry &amp; Quote Form
                </h2>
                <p className="mt-1 mb-6 text-sm text-slate-500">
                  Tell us what stock your organisation needs and our Derrimut
                  team will respond promptly.
                </p>
                <Suspense fallback={null}>
                  <QuoteForm
                    key={`${initialCategory}:${initialSku}`}
                    initialCategory={initialCategory}
                    initialSku={initialSku}
                  />
                </Suspense>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
