import React from "react";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  PackageCheck,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { HARBOUR_DATA } from "@/data/harbourData";
import { HarbourIcon } from "@/components/HarbourIcon";
import { Reveal } from "@/components/Reveal";

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

const SUPPLY_PROCESS_STEPS = [
  {
    num: "01",
    tag: "SCOPING",
    title: "Requirement & Compliance Review",
    desc: "Share your site volumes, product specifications, and compliance needs. Our Derrimut team maps exact SKUs and pack formats to your operations.",
  },
  {
    num: "02",
    tag: "ALLOCATION",
    title: "Derrimut Buffer-Stock Allocation",
    desc: "We purchase and reserve dedicated buffer stock in our Derrimut VIC warehouse on your behalf—freeing up your on-site storerooms.",
  },
  {
    num: "03",
    tag: "DISPATCH",
    title: "Scheduled Metro & Regional Replenishment",
    desc: "Draw down cartons weekly, fortnightly, or on demand with 1-day metro dispatch on eligible lines and zero pallet-minimum pressure.",
  },
  {
    num: "04",
    tag: "SUPPORT",
    title: "Ongoing Account & Stock Optimisation",
    desc: "Consolidated monthly reporting, SDS/compliance documentation, and proactive usage reviews as your sites scale.",
  },
];

export function generateStaticParams() {
  return HARBOUR_DATA.categories.map((cat) => ({
    slug: cat.slug,
  }));
}

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = HARBOUR_DATA.categories.find((c) => c.slug === slug);

  if (!category) {
    return {
      title: "Category Not Found",
    };
  }

  return {
    title: `${category.name} | B2B Supply & Managed Inventory`,
    description: `${category.shortDesc} Stocked and managed at HARBOUR HEAVEN's Derrimut VIC hub (${category.skuCount}).`,
  };
}

export default async function CategoryDetailPage({
  params,
}: CategoryPageProps) {
  const { slug } = await params;
  const category = HARBOUR_DATA.categories.find((c) => c.slug === slug);

  if (!category) {
    notFound();
  }

  const categoryProducts = HARBOUR_DATA.products.filter(
    (p) => p.category === category.slug
  );
  const relatedCategories = HARBOUR_DATA.categories.filter(
    (c) => c.slug !== category.slug
  );

  return (
    <>
      {/* 1. HERO & BREADCRUMBS */}
      <section className="relative overflow-hidden bg-[#061A36] text-white pt-12 sm:pt-16 pb-28 sm:pb-36">
        <div
          className="animate-hero-kenburns absolute inset-0 bg-cover bg-center bg-no-repeat opacity-30"
          style={{ backgroundImage: `url('${category.image}')` }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(105deg, rgba(6,26,54,0.95) 0%, rgba(6,26,54,0.84) 55%, rgba(7,53,69,0.72) 100%)",
          }}
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto max-w-[1320px] px-5 sm:px-8">
          {/* Breadcrumbs */}
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-slate-300 mb-6"
          >
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-500" aria-hidden="true" />
            <Link
              href="/categories"
              className="hover:text-white transition-colors"
            >
              Categories
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-500" aria-hidden="true" />
            <span className="font-medium text-sky-300">{category.name}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 space-y-5">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-medium text-sky-200 backdrop-blur-md">
                <HarbourIcon name={category.icon} className="w-4 h-4 text-sky-300" />
                <span className="font-mono-tech">{category.skuCount}</span>
                <span className="text-white/30">&middot;</span>
                <span>Derrimut VIC Hub Stocked</span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[56px] font-extrabold leading-[1.06] tracking-tight text-white">
                {category.name}
              </h1>

              <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-slate-200">
                {category.shortDesc}
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link
                  href={`/contact?category=${encodeURIComponent(category.slug)}`}
                  className="group inline-flex items-center gap-3 rounded-full bg-[#0284C7] pl-7 pr-2.5 py-2.5 text-sm sm:text-base font-semibold text-white shadow-lg shadow-[#0284C7]/30 transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-[#0369A1] hover:-translate-y-0.5 active:scale-[0.98]"
                >
                  <span>Request a B2B Quote</span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-1 group-hover:scale-105">
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </Link>

                <a
                  href="#category-skus"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3.5 text-sm sm:text-base font-semibold text-white backdrop-blur-md transition-all hover:bg-white/20"
                >
                  <span>View Representative SKUs</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-4">
              <div className="rounded-3xl border border-white/15 bg-white/10 p-5 backdrop-blur-xl space-y-3">
                <div className="font-mono-tech text-[11px] uppercase tracking-wider text-sky-300">
                  Partner Brands in Range
                </div>
                <div className="flex flex-wrap gap-2">
                  {category.highlightBrands.map((brand) => (
                    <span
                      key={brand}
                      className="rounded-full border border-white/20 bg-[#061A36]/60 px-3.5 py-1 text-xs font-semibold text-white"
                    >
                      {brand}
                    </span>
                  ))}
                </div>
                <div className="pt-2 border-t border-white/10 flex items-center gap-2 text-xs text-slate-200">
                  <Truck className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>{category.dispatchTurnaround}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. OVERVIEW & SPECIFICATIONS SPLIT (Light) */}
      <section className="curved-band z-10 bg-[#F8FAFC] py-16 sm:py-24 pb-28 sm:pb-32">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Column: Overview + Compliance & Dispatch */}
            <div className="lg:col-span-6 space-y-6">
              <Reveal>
                <span className="font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] text-[#0284C7]">
                  Category Overview
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#061A36] mt-2 leading-tight">
                  Managed B2B Supply for {category.name}
                </h2>
                <div className="mt-4 space-y-4 text-base text-slate-600 leading-relaxed">
                  {category.overview.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>
              </Reveal>

              <Reveal delayMs={80}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0284C7] mb-2">
                      <Truck className="w-4 h-4" />
                      <span>Derrimut Dispatch</span>
                    </div>
                    <p className="text-sm text-[#061A36] font-medium leading-relaxed">
                      {category.dispatchTurnaround}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0284C7] mb-2">
                      <ShieldCheck className="w-4 h-4" />
                      <span>Compliance &amp; Handling</span>
                    </div>
                    <p className="text-sm text-[#061A36] font-medium leading-relaxed">
                      {category.complianceNote}
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Right Column: Elevated "What's Covered" Card */}
            <div className="lg:col-span-6">
              <Reveal delayMs={100}>
                <div className="rounded-3xl border border-slate-200 bg-white p-7 sm:p-9 shadow-xl shadow-slate-900/5">
                  <div className="flex items-center justify-between gap-3 pb-5 border-b border-slate-100">
                    <div>
                      <span className="font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] text-[#0284C7]">
                        Specifications &amp; Range
                      </span>
                      <h3 className="font-display text-2xl font-bold text-[#061A36] mt-1">
                        What&rsquo;s Covered
                      </h3>
                    </div>
                    <span className="font-mono-tech text-xs font-semibold text-[#061A36] bg-slate-100 px-3.5 py-1.5 rounded-full">
                      {category.skuCount}
                    </span>
                  </div>

                  <ul className="mt-6 space-y-3.5">
                    {category.whatsCovered.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm sm:text-base text-slate-700"
                      >
                        <CheckCircle2 className="w-5 h-5 text-[#0284C7] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8 pt-6 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="text-xs sm:text-sm text-slate-500">
                      Looking for scheduled buffer stock or multi-site supply?
                    </div>
                    <Link
                      href="/#plans"
                      className="shrink-0 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0284C7] hover:underline"
                    >
                      <span>Compare Supply Models</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 3. 4-STEP SUPPLY PROCESS (01-04) */}
      <section className="curved-band z-20 bg-white py-16 sm:py-24 pb-28 sm:pb-32">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div>
                <span className="font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] text-[#0284C7]">
                  How We Supply
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#061A36] mt-2">
                  4-Step Managed Supply Process
                </h2>
              </div>
              <p className="text-sm sm:text-base text-slate-600 max-w-md">
                From initial SKU scoping to automated Derrimut replenishment,
                we take full responsibility for your essential stock.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SUPPLY_PROCESS_STEPS.map((step, idx) => (
              <Reveal key={step.num} delayMs={idx * 70}>
                <div className="card-haptic h-full rounded-3xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-7 hover:bg-white hover:border-[#0284C7]/40 hover:shadow-lg">
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="font-mono-tech text-2xl font-bold text-[#0284C7]">
                      {step.num}
                    </span>
                    <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-slate-500 bg-white border border-slate-200 px-2.5 py-1 rounded-full">
                      {step.tag}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#061A36]">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. SECTORS & FACILITIES SERVED (Dark Navy) */}
      <section className="curved-band surface-navy-depth z-30 text-white py-16 sm:py-20 pb-28 sm:pb-32">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <Reveal>
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="max-w-xl">
                <span className="font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] text-sky-400">
                  Industry Applications
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mt-2">
                  Sectors &amp; Facilities Served
                </h2>
                <p className="mt-2.5 text-sm sm:text-base text-slate-300 leading-relaxed">
                  Our {category.name} range is stocked in Derrimut VIC to
                  support single-site operations and multi-site networks across
                  Australia.
                </p>
              </div>

              <div className="flex flex-wrap gap-3 lg:justify-end lg:max-w-xl">
                {category.sectorsServed.map((sector) => (
                  <span
                    key={sector}
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-5 py-2.5 text-sm font-medium text-white backdrop-blur-sm"
                  >
                    <span className="h-2 w-2 rounded-full bg-sky-400" />
                    <span>{sector}</span>
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4B. CATEGORY VISUAL SHOWCASE (2 Images Per Category, White) */}
      <section className="curved-band z-[35] bg-white py-16 sm:py-24 pb-28 sm:pb-32">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div>
                <span className="font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] text-[#0284C7]">
                  Range Visuals
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#061A36] mt-2">
                  {category.name} in Practice
                </h2>
              </div>
              <p className="text-sm sm:text-base text-slate-600 max-w-md">
                Commercial-grade stock held at our Derrimut VIC hub and
                dispatched ready for frontline deployment.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {category.gallery.map((item, idx) => (
              <Reveal
                key={item.badge}
                delayMs={idx * 90}
                variant={idx === 0 ? "left" : "right"}
              >
                <figure className="card-haptic card-shine group overflow-hidden rounded-3xl border border-slate-200 bg-[#F8FAFC] shadow-sm hover:shadow-xl hover:border-[#0284C7]/40">
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-[#061A36]/50 via-transparent to-transparent"
                      aria-hidden="true"
                    />
                    <span
                      className={`absolute top-4 left-4 rounded-full px-3.5 py-1 text-xs font-semibold shadow-sm backdrop-blur-sm ${
                        idx === 0
                          ? "bg-[#061A36]/90 text-white border border-white/15"
                          : "bg-[#0284C7]/95 text-white border border-sky-300/30"
                      }`}
                    >
                      {item.badge}
                    </span>
                  </div>
                  <figcaption className="p-5 sm:p-6 text-sm sm:text-base text-slate-700 leading-relaxed">
                    {item.caption}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. REPRESENTATIVE SKUS IN THIS CATEGORY (Light) */}
      <section
        id="category-skus"
        className="curved-band scroll-mt-20 z-40 bg-[#F8FAFC] py-16 sm:py-24 pb-28 sm:pb-32"
      >
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div>
                <span className="font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] text-[#0284C7]">
                  Representative Stocked Lines
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#061A36] mt-2">
                  Featured {category.name} SKUs
                </h2>
                <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-2xl">
                  Request a B2B quote or allocation schedule for any SKU below,
                  or contact our team for the full {category.skuCount} manifest.
                </p>
              </div>
              <Link
                href={`/categories?category=${encodeURIComponent(category.slug)}`}
                className="shrink-0 inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#061A36] hover:border-[#0284C7] hover:text-[#0284C7] transition-colors"
              >
                <span>Filter in Full Showcase</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categoryProducts.map((product) => (
              <article
                key={product.sku}
                className="card-haptic card-shine group flex flex-col justify-between rounded-3xl border border-slate-200 bg-white overflow-hidden shadow-sm hover:shadow-xl hover:shadow-slate-900/10 hover:border-[#0284C7]/40"
              >
                <div>
                  <div className="relative h-40 w-full overflow-hidden bg-slate-100 border-b border-slate-100">
                    <Image
                      src={category.image}
                      alt={category.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-[#061A36]/55 via-transparent to-transparent"
                      aria-hidden="true"
                    />
                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                      <span className="font-mono-tech text-xs font-semibold text-[#061A36] bg-white/95 backdrop-blur-sm px-3 py-1 rounded-full shadow-sm">
                        {product.sku}
                      </span>
                      {product.promoTag && (
                        <span className="rounded-full bg-emerald-600/95 backdrop-blur-sm px-3 py-1 text-[11px] font-semibold text-white shadow-sm">
                          {product.promoTag}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="p-6 pb-0">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#0284C7]">
                        {product.categoryLabel}
                      </span>
                      <span className="font-mono-tech text-[11px] font-medium text-slate-500">
                        {product.brand}
                      </span>
                    </div>
                    <h3 className="font-display text-lg font-bold text-[#061A36] leading-snug">
                      {product.name}
                    </h3>
                    <p className="mt-1.5 text-sm text-slate-500">
                      {product.unit}
                    </p>
                  </div>
                </div>

                <div className="p-6 pt-5 mt-5 border-t border-slate-100 space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <div className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700">
                      <PackageCheck className="w-4 h-4 shrink-0" />
                      <span>{product.stockStatus}</span>
                    </div>
                    <span className="font-mono-tech text-[11px] uppercase tracking-wider text-slate-400">
                      B2B Supply
                    </span>
                  </div>

                  <Link
                    href={`/contact?sku=${encodeURIComponent(
                      product.sku
                    )}&category=${encodeURIComponent(product.category)}`}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#061A36] px-5 py-3 text-sm font-semibold text-white hover:bg-[#0284C7] transition-colors"
                  >
                    <span>Request Quote / Enquire</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. RELATED CATEGORIES ("Also From Harbour Heaven") */}
      <section className="curved-band z-50 bg-white py-16 sm:py-24 pb-28 sm:pb-32">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <span className="font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] text-[#0284C7]">
                  Also From Harbour Heaven
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#061A36] mt-2">
                  Explore Other Supply Categories
                </h2>
              </div>
              <Link
                href="/categories"
                className="text-sm font-semibold text-[#0284C7] hover:underline inline-flex items-center gap-1.5"
              >
                <span>View All 6 Categories</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {relatedCategories.map((rel) => (
              <Link
                key={rel.slug}
                href={`/categories/${encodeURIComponent(rel.slug)}`}
                className="card-haptic card-shine group flex flex-col justify-between rounded-3xl border border-slate-200 bg-[#F8FAFC] p-6 hover:bg-white hover:border-[#0284C7]/45 hover:shadow-lg"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#0284C7]/10 text-[#0284C7]">
                      <HarbourIcon name={rel.icon} className="w-5 h-5" />
                    </div>
                    <span className="font-mono-tech text-xs font-semibold text-slate-500">
                      {rel.skuCount}
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#061A36] group-hover:text-[#0284C7] transition-colors">
                    {rel.name}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {rel.shortDesc}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-200/80 flex items-center justify-between text-xs font-semibold text-[#0284C7]">
                  <span>{rel.highlightBrands.join(" · ")}</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7. BOTTOM CTA BAND (Dark Navy) */}
      <section className="curved-band surface-navy-depth z-[60] text-white py-16 sm:py-24 pb-28 sm:pb-32">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 text-center">
          <Reveal>
            <span className="font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] text-sky-400">
              Derrimut VIC Hub &middot; B2B Supply
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-bold text-white mt-2 max-w-2xl mx-auto leading-tight">
              Need Managed {category.name} Stock for Your Sites?
            </h2>
            <p className="mt-4 text-sm sm:text-base text-slate-300 max-w-xl mx-auto leading-relaxed">
              Speak with our Derrimut VIC team to arrange buffer-stock holding,
              custom SKU sourcing, or scheduled metro &amp; regional dispatch.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3.5">
              <Link
                href={`/contact?category=${encodeURIComponent(category.slug)}`}
                className="group inline-flex items-center gap-3 rounded-full bg-[#0284C7] pl-7 pr-2.5 py-2.5 text-sm sm:text-base font-semibold text-white shadow-lg shadow-[#0284C7]/30 transition-all hover:bg-[#0369A1] hover:-translate-y-0.5"
              >
                <span>Request a B2B Quote</span>
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 transition-transform group-hover:translate-x-1">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
              <Link
                href="/categories"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-7 py-3.5 text-sm sm:text-base font-semibold text-white hover:bg-white/20 transition-colors"
              >
                <span>Browse All Categories</span>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
