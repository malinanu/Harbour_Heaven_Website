"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Search, ArrowRight, CheckCircle2, PackageCheck } from "lucide-react";
import { HARBOUR_DATA } from "@/data/harbourData";
import { HarbourIcon } from "./HarbourIcon";

export function CatalogShowcase() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const paramCat = searchParams.get("category");

  const validCategory = HARBOUR_DATA.categories.some((c) => c.slug === paramCat)
    ? (paramCat as string)
    : "all";
  const selectedCategory = validCategory;

  const [searchQuery, setSearchQuery] = useState<string>("");

  const setSelectedCategory = (cat: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (cat === "all") {
      params.delete("category");
    } else {
      params.set("category", cat);
    }
    const qs = params.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return HARBOUR_DATA.products.filter((product) => {
      const matchesCat =
        selectedCategory === "all" || product.category === selectedCategory;
      const matchesQuery =
        !q ||
        product.name.toLowerCase().includes(q) ||
        product.sku.toLowerCase().includes(q) ||
        product.brand.toLowerCase().includes(q) ||
        product.categoryLabel.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [selectedCategory, searchQuery]);

  const activeCategoryObj = HARBOUR_DATA.categories.find(
    (c) => c.slug === selectedCategory
  );

  return (
    <div className="space-y-8">
      {/* Toolbar: Category Filter Pills + Search */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 rounded-3xl border border-slate-200 bg-white p-4 sm:p-5 shadow-sm">
        <div
          className="flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filter by product category"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === "all"}
            onClick={() => setSelectedCategory("all")}
            className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
              selectedCategory === "all"
                ? "bg-[#061A36] text-white"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            All Categories ({HARBOUR_DATA.products.length})
          </button>

          {HARBOUR_DATA.categories.map((cat) => (
            <button
              key={cat.slug}
              type="button"
              role="tab"
              aria-selected={selectedCategory === cat.slug}
              onClick={() => setSelectedCategory(cat.slug)}
              className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                selectedCategory === cat.slug
                  ? "bg-[#0284C7] text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-80 shrink-0">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search SKU, product, or brand..."
            aria-label="Search products"
            className="w-full rounded-full border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm text-[#0F172A] placeholder:text-slate-400 focus:bg-white focus:border-[#0284C7] focus:outline-none focus:ring-2 focus:ring-[#0284C7]/20"
          />
        </div>
      </div>

      {/* Selected Category Summary Banner */}
      {activeCategoryObj && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-3xl border border-[#0284C7]/20 bg-[#0284C7]/5 p-5 sm:p-6">
          <div className="flex items-start gap-4">
            <div className="hidden sm:flex items-center gap-2 shrink-0">
              {activeCategoryObj.gallery.slice(0, 2).map((item) => (
                <div
                  key={item.badge}
                  className="relative h-20 w-28 overflow-hidden rounded-2xl border border-[#0284C7]/20"
                >
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="112px"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#0284C7] text-white sm:hidden">
              <HarbourIcon name={activeCategoryObj.icon} className="w-6 h-6" />
            </div>
            <div>
              <div className="font-mono-tech text-xs font-semibold text-[#0284C7]">
                {activeCategoryObj.skuCount} &middot;{" "}
                {activeCategoryObj.highlightBrands.join(", ")}
              </div>
              <h2 className="font-display text-xl font-bold text-[#061A36]">
                {activeCategoryObj.name}
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                {activeCategoryObj.shortDesc}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <Link
              href={`/categories/${encodeURIComponent(activeCategoryObj.slug)}`}
              className="inline-flex items-center gap-2 rounded-full border border-[#0284C7]/35 bg-white px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#0284C7] hover:bg-[#0284C7]/5 transition-colors"
            >
              <span>View Category Guide</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href={`/contact?category=${encodeURIComponent(activeCategoryObj.slug)}`}
              className="inline-flex items-center gap-2 rounded-full bg-[#061A36] px-5 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-[#0A244D] transition-colors"
            >
              <span>Enquire About Range</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      )}

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="rounded-3xl border border-slate-200 bg-white p-12 text-center">
          <p className="font-display text-xl font-bold text-[#061A36]">
            No matching products found
          </p>
          <p className="mt-2 text-sm text-slate-600">
            Try clearing your search term or selecting &ldquo;All Categories&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("all");
              setSearchQuery("");
            }}
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#0284C7] px-5 py-2.5 text-sm font-semibold text-white cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => {
            const catMeta = HARBOUR_DATA.categories.find(
              (c) => c.slug === product.category
            );
            return (
              <article
                key={product.sku}
                className="card-haptic card-shine group flex flex-col justify-between rounded-3xl border border-slate-200 bg-white overflow-hidden shadow-sm hover:shadow-xl hover:shadow-slate-900/10 hover:border-[#0284C7]/40"
              >
                <div>
                  <div className="relative h-40 w-full overflow-hidden bg-slate-100 border-b border-slate-100">
                    <Image
                      src={catMeta?.image ?? "/images/hero-banner-3.jpg"}
                      alt={catMeta?.imageAlt ?? product.name}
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
                    <p className="mt-1.5 text-sm text-slate-500">{product.unit}</p>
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
            );
          })}
        </div>
      )}

      {/* B2B Ordering Notice */}
      <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0284C7]">
            <CheckCircle2 className="w-4 h-4" />
            <span>Custom SKUs &amp; Managed Stock</span>
          </div>
          <h3 className="font-display text-xl font-bold text-[#061A36]">
            Need a tailored B2B supply schedule or custom stock allocation?
          </h3>
          <p className="text-sm text-slate-600 max-w-2xl">
            This showcase highlights representative items from our 615+ stocked
            SKUs. Contact our Derrimut VIC team for full product specifications,
            compliance documentation, and managed inventory holding.
          </p>
        </div>
        <Link
          href="/contact"
          className="shrink-0 inline-flex items-center gap-2 rounded-full bg-[#0284C7] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#0369A1] transition-colors"
        >
          <span>Speak With Our Team</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
