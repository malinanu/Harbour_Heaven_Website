import React, { Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { CatalogShowcase } from "@/components/CatalogShowcase";
import { HarbourIcon } from "@/components/HarbourIcon";
import { HARBOUR_DATA } from "@/data/harbourData";

export const metadata: Metadata = {
  title: "Product Categories & Showcase",
  description:
    "Browse HARBOUR HEAVEN's six core business supply categories: Cleaning & Hygiene, Dangerous Goods and Spills, Kitchen and Essentials, Pharmaceutical Essentials, PPE, and Stationery.",
};

export default function CategoriesPage() {
  return (
    <>
      <section className="relative bg-[#061A36] text-white pt-14 sm:pt-20 pb-24 sm:pb-28">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: "url('/images/hero-banner-3.jpg')" }}
          aria-hidden="true"
        />
        <div className="relative z-10 mx-auto max-w-[1320px] px-5 sm:px-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-medium text-sky-200">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Product Showcase &middot; 6 Core Categories
          </span>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-[54px] font-extrabold leading-tight mt-4">
            Essential Business Supplies
          </h1>
          <p className="mt-4 max-w-2xl text-base sm:text-lg text-slate-200 leading-relaxed">
            Explore our stocked commercial range ready for scheduled
            replenishment or custom B2B allocation from our Derrimut VIC hub,
            with one-day metro dispatch available on eligible lines.
          </p>
        </div>
      </section>

      {/* 6-Category Quick Directory */}
      <section className="curved-band z-10 bg-white pt-14 sm:pt-16 pb-20 sm:pb-24 border-b border-slate-200/70">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] text-[#0284C7]">
                Category Guides
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#061A36] mt-1">
                Explore Dedicated Supply Categories
              </h2>
            </div>
            <p className="text-sm text-slate-600 max-w-md">
              Select a category for compliance specifications, sectors served,
              and managed stock details.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {HARBOUR_DATA.categories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/categories/${encodeURIComponent(cat.slug)}`}
                className="card-haptic card-shine group flex items-center gap-4 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4 hover:bg-white hover:border-[#0284C7]/45 hover:shadow-md"
              >
                <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
                  <Image
                    src={cat.image}
                    alt={cat.imageAlt}
                    fill
                    sizes="64px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5 font-mono-tech text-[11px] font-semibold text-[#0284C7]">
                    <HarbourIcon name={cat.icon} className="w-3.5 h-3.5 shrink-0" />
                    <span>{cat.skuCount}</span>
                  </div>
                  <h3 className="font-display text-base font-bold text-[#061A36] group-hover:text-[#0284C7] transition-colors truncate mt-0.5">
                    {cat.name}
                  </h3>
                  <p className="text-xs text-slate-500 truncate mt-0.5">
                    {cat.highlightBrands.join(" · ")}
                  </p>
                </div>
                <ArrowRight className="w-4 h-4 shrink-0 text-slate-400 group-hover:text-[#0284C7] transition-transform group-hover:translate-x-1" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="curved-band z-20 bg-[#F8FAFC] py-16 sm:py-20 pb-28">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <Suspense
            fallback={
              <div className="rounded-3xl border border-slate-200 bg-white p-12 text-center text-sm text-slate-500">
                Loading product showcase...
              </div>
            }
          >
            <CatalogShowcase />
          </Suspense>
        </div>
      </section>
    </>
  );
}
