import React from "react";
import Link from "next/link";
import { ArrowRight, Compass, Home, PackageSearch, Phone } from "lucide-react";
import { HARBOUR_DATA } from "@/data/harbourData";

export default function NotFound() {
  return (
    <>
      {/* Hero 404 Band */}
      <section className="relative overflow-hidden bg-[#061A36] text-white pt-16 sm:pt-24 pb-28 sm:pb-36">
        <div
          className="animate-hero-kenburns absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: "url('/images/story-logistics.jpg')" }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 75% 25%, rgba(2,132,199,0.22) 0%, rgba(6,26,54,0.92) 55%, rgba(6,26,54,0.98) 100%)",
          }}
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto max-w-[1320px] px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div
                className="animate-hero-rise inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs sm:text-sm font-medium text-sky-200 backdrop-blur-md"
                style={{ animationDelay: "40ms" }}
              >
                <span className="h-2 w-2 rounded-full bg-amber-400 animate-pulse" />
                <span>Error 404 &middot; Route Not Found</span>
              </div>

              <h1
                className="animate-hero-rise font-display text-5xl sm:text-6xl lg:text-[72px] font-extrabold leading-[1.02] tracking-tight"
                style={{ animationDelay: "120ms" }}
              >
                <span className="font-mono-tech text-sky-400">404.</span>{" "}
                Off the Manifest.
              </h1>

              <p
                className="animate-hero-rise max-w-xl text-base sm:text-lg leading-relaxed text-slate-200"
                style={{ animationDelay: "200ms" }}
              >
                This page could not be found. It may have been moved, renamed, or
                dispatched elsewhere—let&apos;s get your team back to the right
                supply line.
              </p>

              <div
                className="animate-hero-rise flex flex-wrap items-center gap-3.5 pt-2"
                style={{ animationDelay: "280ms" }}
              >
                <Link
                  href="/"
                  className="group inline-flex items-center gap-3 rounded-full bg-[#0284C7] pl-6 pr-2.5 py-2.5 text-sm sm:text-base font-semibold text-white shadow-lg shadow-[#0284C7]/30 transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-[#0369A1] hover:-translate-y-0.5 active:scale-[0.98]"
                >
                  <Home className="w-4 h-4" />
                  <span>Return Home</span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-1 group-hover:scale-105">
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </Link>

                <Link
                  href="/categories"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3.5 text-sm sm:text-base font-semibold text-white backdrop-blur-md transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-white/20 hover:-translate-y-0.5 active:scale-[0.98]"
                >
                  <PackageSearch className="w-4 h-4 text-sky-300" />
                  <span>Browse Product Showcase</span>
                </Link>
              </div>
            </div>

            {/* Double-Bezel Status Card */}
            <div
              className="lg:col-span-5 animate-hero-rise"
              style={{ animationDelay: "240ms" }}
            >
              <div className="animate-float-slow card-shine rounded-[2rem] bg-white/[0.06] p-1.5 ring-1 ring-white/15 shadow-2xl">
                <div className="rounded-[calc(2rem-0.375rem)] bg-white/10 p-6 sm:p-7 backdrop-blur-xl shadow-[inset_0_1px_1px_rgba(255,255,255,0.18)] space-y-5">
                  <div className="flex items-center justify-between border-b border-white/10 pb-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sky-500/20 text-sky-300 border border-sky-400/30">
                        <Compass className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="font-mono-tech text-[11px] uppercase tracking-wider text-sky-300">
                          Navigation Recovery
                        </div>
                        <div className="font-display text-lg font-bold text-white">
                          Quick Destinations
                        </div>
                      </div>
                    </div>
                    <span className="font-mono-tech text-xs text-amber-300 bg-amber-400/10 border border-amber-400/25 px-3 py-1 rounded-full">
                      HTTP 404
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {[
                      { label: "Home Overview", href: "/" },
                      { label: "Product Showcase", href: "/categories" },
                      { label: "About Us", href: "/about" },
                      { label: "Our Story", href: "/our-story" },
                    ].map((dest) => (
                      <Link
                        key={dest.href}
                        href={dest.href}
                        className="group flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-medium text-slate-100 transition-colors hover:bg-sky-500/20 hover:border-sky-400/40"
                      >
                        <span>{dest.label}</span>
                        <ArrowRight className="w-3.5 h-3.5 text-sky-300 transition-transform group-hover:translate-x-0.5" />
                      </Link>
                    ))}
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-[#061A36]/60 p-4 flex items-center justify-between gap-3">
                    <div className="text-xs text-slate-300">
                      Need a specific SKU from our Derrimut hub?
                    </div>
                    <Link
                      href="/contact"
                      className="shrink-0 inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-sky-300 hover:bg-white/20 transition-colors"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      <span>Ask Team</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Curved-Band Category Quick Jump */}
      <section className="curved-band z-10 bg-[#F8FAFC] py-16 sm:py-20 pb-24">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] text-[#0284C7]">
                Looking for Stock?
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#061A36] mt-1">
                Jump Straight to a Supply Category
              </h2>
            </div>
            <Link
              href="/contact"
              className="text-sm font-semibold text-[#0284C7] hover:underline inline-flex items-center gap-1.5"
            >
              <span>Request a B2B Quote</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {HARBOUR_DATA.categories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/categories/${encodeURIComponent(cat.slug)}`}
                className="card-haptic card-shine group flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm hover:border-[#0284C7]/40 hover:shadow-md"
              >
                <div>
                  <div className="font-mono-tech text-[11px] font-semibold text-[#0284C7]">
                    {cat.skuCount}
                  </div>
                  <div className="font-display text-base font-bold text-[#061A36] group-hover:text-[#0284C7] transition-colors mt-0.5">
                    {cat.name}
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#0284C7] transition-transform group-hover:translate-x-1" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
