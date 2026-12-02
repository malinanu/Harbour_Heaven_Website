import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  CheckCircle2,
  MapPin,
  Phone,
  Mail,
  Globe,
  Quote,
  Truck,
  Warehouse,
} from "lucide-react";
import { HARBOUR_DATA } from "@/data/harbourData";
import { HarbourIcon } from "@/components/HarbourIcon";
import { QuoteForm } from "@/components/QuoteForm";
import { Reveal } from "@/components/Reveal";
import { AnimatedStat } from "@/components/AnimatedStat";
import { BrandMarquee } from "@/components/BrandMarquee";

export default function HomePage() {
  return (
    <>
      {/* 1. HERO BAND */}
      <section className="relative min-h-[min(920px,100dvh)] flex flex-col justify-between overflow-hidden bg-[#061A36] text-white pb-24 sm:pb-28">
        {/* Background Photo + Ambient Ken Burns Drift + Gradient Scrim */}
        <div
          className="animate-hero-kenburns absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/images/hero-banner-1.jpg')" }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(105deg, rgba(6,26,54,0.94) 0%, rgba(6,26,54,0.80) 52%, rgba(7,53,69,0.68) 100%)",
          }}
          aria-hidden="true"
        />

        {/* Hero Main Content */}
        <div className="relative z-10 mx-auto w-full max-w-[1320px] px-5 sm:px-8 pt-12 sm:pt-16 lg:pt-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-7 space-y-6">
              <div
                className="animate-hero-rise inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs sm:text-sm font-medium text-sky-200 backdrop-blur-md"
                style={{ animationDelay: "40ms" }}
              >
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>Derrimut VIC &middot; Managed Inventory &amp; B2B Supply</span>
              </div>

              <h1
                className="animate-hero-rise font-display text-4xl sm:text-5xl lg:text-[64px] font-extrabold leading-[1.03] tracking-tight text-white"
                style={{ animationDelay: "120ms" }}
              >
                Smarter Inventory.
                <br />
                Reliable Supply.
                <br />
                <span className="text-sky-400">Better Business.</span>
              </h1>

              <p
                className="animate-hero-rise max-w-2xl text-base sm:text-lg leading-relaxed text-slate-200"
                style={{ animationDelay: "200ms" }}
              >
                {HARBOUR_DATA.business.keyMessage} Eliminate stockouts, free up
                working capital, and reclaim valuable warehouse space across your
                organisation.
              </p>

              {/* Category Chips */}
              <div
                className="animate-hero-rise flex flex-wrap gap-2 pt-1"
                style={{ animationDelay: "280ms" }}
              >
                {HARBOUR_DATA.categories.map((cat) => (
                  <Link
                    key={cat.slug}
                    href={`/categories/${encodeURIComponent(cat.slug)}`}
                    className="rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-medium text-slate-100 backdrop-blur-sm transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-sky-500/30 hover:border-sky-400/50 hover:-translate-y-0.5 active:scale-[0.97]"
                  >
                    {cat.name}
                  </Link>
                ))}
              </div>

              {/* Dual Pill CTAs with Button-in-Button Trailing Icon */}
              <div
                className="animate-hero-rise flex flex-wrap items-center gap-3.5 pt-2"
                style={{ animationDelay: "360ms" }}
              >
                <Link
                  href="/categories"
                  className="group inline-flex items-center gap-3 rounded-full bg-[#0284C7] pl-7 pr-2.5 py-2.5 text-sm sm:text-base font-semibold text-white shadow-lg shadow-[#0284C7]/30 transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-[#0369A1] hover:-translate-y-0.5 active:scale-[0.98]"
                >
                  <span>Explore Product Showcase</span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-1 group-hover:-translate-y-[1px] group-hover:scale-105">
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-7 py-3.5 text-sm sm:text-base font-semibold text-white backdrop-blur-md transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-white/20 hover:-translate-y-0.5 active:scale-[0.98]"
                >
                  <span>Request a B2B Quote</span>
                </Link>
              </div>
            </div>

            {/* Right Floating Double-Bezel Frosted-Glass Callout Cards */}
            <div className="lg:col-span-5 flex flex-col gap-4">
              <div
                className="animate-hero-rise"
                style={{ animationDelay: "240ms" }}
              >
                <div className="animate-float-slow card-shine rounded-[2rem] bg-white/[0.06] p-1.5 ring-1 ring-white/15 shadow-2xl">
                  <div className="rounded-[calc(2rem-0.375rem)] bg-white/10 p-6 backdrop-blur-xl shadow-[inset_0_1px_1px_rgba(255,255,255,0.18)]">
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-sky-500/20 text-sky-300 border border-sky-400/30">
                        <Warehouse className="w-6 h-6" />
                      </div>
                      <div>
                        <div className="font-mono-tech text-[11px] uppercase tracking-wider text-sky-300">
                          Derrimut Hub &middot; Active
                        </div>
                        <h2 className="font-display text-lg font-bold text-white mt-0.5">
                          Stock Purchased &amp; Stored For You
                        </h2>
                        <p className="text-sm text-slate-200 mt-1.5 leading-relaxed">
                          We hold your essential cleaning, clinical, PPE, and spill
                          containment stock in Derrimut VIC—ready for rapid dispatch.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div
                className="animate-hero-rise"
                style={{ animationDelay: "380ms" }}
              >
                <div className="animate-float-slow-delayed card-shine rounded-[2rem] bg-white/[0.06] p-1.5 ring-1 ring-white/15 shadow-2xl">
                  <div className="rounded-[calc(2rem-0.375rem)] bg-white/10 p-6 backdrop-blur-xl shadow-[inset_0_1px_1px_rgba(255,255,255,0.18)]">
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
                        <Truck className="w-6 h-6" />
                      </div>
                      <div>
                        <div className="font-mono-tech text-[11px] uppercase tracking-wider text-emerald-300">
                          Rapid B2B Logistics
                        </div>
                        <h2 className="font-display text-lg font-bold text-white mt-0.5">
                          Derrimut Hub Stocked &amp; 1-Day Metro
                        </h2>
                        <p className="text-sm text-slate-200 mt-1.5 leading-relaxed">
                          Dependable B2B supply with buffer-stock holding in
                          Derrimut VIC and one-day metro dispatch on eligible
                          allocations.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom 4-Column Frosted-Glass Stats Bar */}
        <div
          className="animate-hero-rise relative z-10 mx-auto w-full max-w-[1320px] px-5 sm:px-8 mt-12"
          style={{ animationDelay: "460ms" }}
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 rounded-3xl border border-white/15 bg-white/10 p-4 sm:p-6 backdrop-blur-xl">
            {HARBOUR_DATA.heroStats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl bg-white/5 px-4 py-3 border border-white/10 transition-colors duration-300 hover:bg-white/10"
              >
                <div className="font-display font-mono-tech text-2xl sm:text-3xl font-bold text-sky-300">
                  <AnimatedStat value={stat.value} />
                </div>
                <div className="mt-1 text-xs sm:text-sm text-slate-200">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. WHY CHOOSE US BAND (Light) */}
      <section className="curved-band z-10 bg-[#F8FAFC] pt-10 sm:pt-12 pb-28 sm:pb-32">
        <div className="mb-14 sm:mb-16">
          <BrandMarquee />
        </div>
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Column: Heading, Lead, Photo + Floating Card */}
            <div className="lg:col-span-5 space-y-6">
              <Reveal variant="left">
                <span className="font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] text-[#0284C7]">
                  Why Choose HARBOUR HEAVEN
                </span>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold leading-tight text-[#061A36] mt-2">
                  An Extension of Your Supply Chain
                </h2>
                <p className="text-base text-slate-600 leading-relaxed mt-3">
                  Whether supporting a growing small business or a multi-site
                  enterprise, we eliminate inventory complexity from procurement
                  to doorstep delivery.
                </p>
              </Reveal>

              <Reveal delayMs={100}>
                <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-900/5">
                  <Image
                    src="/images/story-logistics.jpg"
                    alt="HARBOUR HEAVEN Derrimut VIC dispatch hub and B2B logistics"
                    width={960}
                    height={540}
                    className="w-full h-64 sm:h-72 object-cover"
                  />
                  <div className="p-5 bg-[#061A36] text-white flex items-center justify-between gap-4">
                    <div>
                      <div className="font-mono-tech text-[11px] uppercase tracking-wider text-sky-300">
                        Operational Impact
                      </div>
                      <div className="font-display text-base font-bold mt-0.5">
                        Zero Overstocking &middot; Predictable Supply
                      </div>
                    </div>
                    <Link
                      href="/about"
                      className="shrink-0 rounded-full bg-white/10 px-4 py-2 text-xs font-semibold text-white hover:bg-white/20 transition-colors"
                    >
                      How We Work
                    </Link>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Right Column: 1 + 2x2 Benefit Cards */}
            <div className="lg:col-span-7 space-y-4">
              {HARBOUR_DATA.whyChooseUs.slice(0, 1).map((item) => (
                <Reveal key={item.num}>
                  <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-7 shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between gap-3 mb-3">
                      <span className="font-mono-tech text-xs font-semibold text-[#0284C7]">
                        {item.num} / {item.tag}
                      </span>
                      <span className="rounded-full bg-[#0284C7]/10 px-3 py-1 text-[11px] font-semibold text-[#0284C7]">
                        Core Advantage
                      </span>
                    </div>
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-[#061A36]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </Reveal>
              ))}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {HARBOUR_DATA.whyChooseUs.slice(1).map((item, idx) => (
                  <Reveal key={item.num} delayMs={idx * 60}>
                    <div className="card-haptic h-full rounded-3xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-xl hover:shadow-slate-900/5 hover:border-[#0284C7]/35">
                      <div className="font-mono-tech text-xs font-semibold text-[#0284C7] mb-2">
                        {item.num} / {item.tag}
                      </div>
                      <h3 className="font-display text-lg font-bold text-[#061A36]">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CATEGORIES / SUPPLY RANGE BAND (Dark Navy) */}
      <section className="curved-band surface-navy-depth z-20 text-white py-20 sm:py-24 pb-28 sm:pb-32">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div>
                <span className="font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] text-sky-400">
                  Product Range
                </span>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold text-white mt-2">
                  Six Core Supply Categories
                </h2>
                <p className="mt-2 max-w-2xl text-slate-300 text-sm sm:text-base">
                  Commercial-grade consumables and compliance equipment stocked in
                  Derrimut VIC—ready for scheduled replenishment or B2B quote.
                </p>
              </div>
              <Link
                href="/categories"
                className="inline-flex items-center gap-2 self-start md:self-auto rounded-full bg-[#0284C7] px-6 py-3 text-sm font-semibold text-white hover:bg-[#0369A1] transition-colors"
              >
                <span>Open Product Showcase</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {HARBOUR_DATA.categories.map((cat, idx) => (
              <Reveal key={cat.slug} delayMs={idx * 65} variant="scale">
                <Link
                  href={`/categories/${encodeURIComponent(cat.slug)}`}
                  className="card-haptic card-shine group flex h-full flex-col justify-between rounded-3xl border border-white/12 bg-white/[0.04] overflow-hidden hover:bg-white/[0.08] hover:border-sky-400/50"
                >
                  <div>
                    <div className="relative h-44 w-full overflow-hidden border-b border-white/10 bg-[#0A244D]">
                      <Image
                        src={cat.image}
                        alt={cat.imageAlt}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div
                        className="absolute inset-0 bg-gradient-to-t from-[#061A36]/90 via-[#061A36]/25 to-transparent"
                        aria-hidden="true"
                      />
                      <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between gap-2">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0284C7]/90 text-white backdrop-blur-sm border border-white/20">
                          <HarbourIcon name={cat.icon} className="w-5 h-5" />
                        </div>
                        <span className="font-mono-tech text-xs text-sky-200 bg-[#061A36]/80 backdrop-blur-sm px-3 py-1 rounded-full border border-sky-400/30">
                          {cat.skuCount}
                        </span>
                      </div>
                    </div>

                    <div className="p-6 pb-0">
                      <h3 className="font-display text-xl font-bold text-white group-hover:text-sky-300 transition-colors">
                        {cat.name}
                      </h3>
                      <p className="mt-2.5 text-sm text-slate-300 leading-relaxed">
                        {cat.shortDesc}
                      </p>
                    </div>
                  </div>

                  <div className="mx-6 mb-6 mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-semibold text-sky-300">
                    <span>{cat.highlightBrands.join(" · ")}</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. SUPPLY PLANS / B2B PACKAGES BAND (Light) */}
      <section id="plans" className="curved-band scroll-mt-20 z-30 bg-[#F8FAFC] py-20 sm:py-24 pb-28 sm:pb-32">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <Reveal>
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] text-[#0284C7]">
                Supply Partnerships
              </span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#061A36] mt-2">
                Flexible B2B Supply Models
              </h2>
              <p className="mt-3 text-slate-600 text-sm sm:text-base">
                Choose between on-demand ordering or fully managed inventory
                holding from our Derrimut VIC hub.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            {HARBOUR_DATA.plans.map((plan, idx) => (
              <Reveal key={plan.id} delayMs={idx * 80} variant="scale">
                <div
                  className={`card-haptic card-shine flex h-full flex-col justify-between rounded-3xl p-7 ${
                    plan.highlighted
                      ? "bg-[#061A36] text-white border-2 border-[#0284C7] shadow-2xl shadow-[#061A36]/20"
                      : "bg-white text-[#0F172A] border border-slate-200 shadow-sm hover:shadow-xl"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span
                        className={`font-mono-tech text-xs font-semibold uppercase tracking-wider ${
                          plan.highlighted ? "text-sky-300" : "text-[#0284C7]"
                        }`}
                      >
                        {plan.id.replace("-", " ")}
                      </span>
                      {plan.badge && (
                        <span className="rounded-full bg-[#0284C7] px-3 py-1 text-[11px] font-semibold text-white">
                          {plan.badge}
                        </span>
                      )}
                    </div>

                    <h3 className="font-display text-2xl font-bold">
                      {plan.name}
                    </h3>
                    <p
                      className={`mt-1.5 text-sm ${
                        plan.highlighted ? "text-slate-300" : "text-slate-600"
                      }`}
                    >
                      {plan.subtitle}
                    </p>

                    {/* Inset Price / Summary Box */}
                    <div
                      className={`mt-5 rounded-2xl p-4 ${
                        plan.highlighted
                          ? "bg-white/10 border border-white/15"
                          : "bg-slate-50 border border-slate-200/80"
                      }`}
                    >
                      <div className="font-display text-xl font-bold">
                        {plan.priceLabel}
                      </div>
                      <div
                        className={`text-xs mt-0.5 ${
                          plan.highlighted ? "text-sky-200" : "text-slate-500"
                        }`}
                      >
                        {plan.priceSub}
                      </div>
                    </div>

                    <ul className="mt-6 space-y-3">
                      {plan.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5 text-sm">
                          <CheckCircle2
                            className={`w-4 h-4 shrink-0 mt-0.5 ${
                              plan.highlighted ? "text-sky-400" : "text-[#0284C7]"
                            }`}
                          />
                          <span
                            className={
                              plan.highlighted ? "text-slate-200" : "text-slate-700"
                            }
                          >
                            {feat}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8">
                    <Link
                      href="/contact"
                      className={`w-full inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition-all ${
                        plan.highlighted
                          ? "bg-[#0284C7] text-white hover:bg-[#0369A1]"
                          : "bg-[#061A36] text-white hover:bg-[#0A244D]"
                      }`}
                    >
                      <span>{plan.ctaLabel}</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FEATURED SHOWCASE / BEFORE-AFTER SUPPLY BAND (Harbour Teal Accent) */}
      <section className="curved-band z-40 bg-[#073545] text-white py-20 sm:py-24 pb-28 sm:pb-32">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div>
                <span className="font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] text-sky-300">
                  Supply Transformation
                </span>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold text-white mt-2">
                  Complete Hygiene &amp; Compliance Solutions
                </h2>
              </div>
              <Link
                href="/categories"
                className="inline-flex items-center gap-2 self-start md:self-auto rounded-full border border-white/25 bg-white/10 px-6 py-3 text-sm font-semibold text-white hover:bg-white/20 transition-colors"
              >
                <span>View All Stocked Brands</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </Reveal>

          <div className="space-y-8">
            {HARBOUR_DATA.showcaseItems.map((item, idx) => (
              <Reveal key={item.id} delayMs={idx * 80}>
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center rounded-3xl border border-white/15 bg-white/[0.06] p-5 sm:p-8 backdrop-blur-md">
                  <div
                    className={`lg:col-span-6 overflow-hidden rounded-2xl border border-white/15 ${
                      idx % 2 === 1 ? "lg:order-2" : ""
                    }`}
                  >
                    <Image
                      src={item.image}
                      alt={item.imageAlt}
                      width={960}
                      height={600}
                      className="w-full h-64 sm:h-80 object-cover"
                    />
                  </div>
                  <div
                    className={`lg:col-span-6 space-y-5 ${
                      idx % 2 === 1 ? "lg:order-1" : ""
                    }`}
                  >
                    <span className="font-mono-tech text-xs uppercase tracking-wider text-sky-300">
                      {item.tag}
                    </span>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                      {item.desc}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                      <div className="rounded-2xl border border-white/10 bg-[#061A36]/55 p-4">
                        <div className="font-mono-tech text-[11px] uppercase tracking-wider text-amber-300 mb-1">
                          Before: {item.beforeLabel}
                        </div>
                        <p className="text-xs sm:text-sm text-slate-300">
                          {item.beforeNote}
                        </p>
                      </div>
                      <div className="rounded-2xl border border-sky-400/30 bg-[#0284C7]/20 p-4">
                        <div className="font-mono-tech text-[11px] uppercase tracking-wider text-sky-300 mb-1">
                          With Harbour Heaven: {item.afterLabel}
                        </div>
                        <p className="text-xs sm:text-sm text-white">
                          {item.afterNote}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. TESTIMONIALS BAND (Dark Navy) */}
      <section className="curved-band surface-navy-depth z-50 text-white py-20 sm:py-24 pb-28 sm:pb-32">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <Reveal>
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] text-sky-400">
                Partner Feedback
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mt-2">
                Trusted by Operations &amp; Procurement Teams
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {HARBOUR_DATA.testimonials.map((t, idx) => (
              <Reveal key={t.author} delayMs={idx * 70}>
                <div className="flex h-full flex-col justify-between rounded-3xl border border-white/12 bg-white/[0.04] p-7">
                  <div>
                    <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-full bg-[#0284C7]/25 text-sky-300 border border-sky-400/30">
                      <Quote className="w-4 h-4" />
                    </div>
                    <p className="text-sm sm:text-base leading-relaxed text-slate-200">
                      &ldquo;{t.quote}&rdquo;
                    </p>
                  </div>
                  <div className="mt-6 pt-5 border-t border-white/10">
                    <div className="font-display font-bold text-white">
                      {t.author}
                    </div>
                    <div className="text-xs text-sky-300 mt-0.5">{t.role}</div>
                    <div className="text-xs text-slate-400 mt-0.5">
                      {t.company} &middot; {t.location}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. CONTACT / QUOTE REQUEST BAND (Light) */}
      <section className="curved-band z-[60] bg-[#F8FAFC] py-20 sm:py-24 pb-28 sm:pb-32">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Info + White Contact Box */}
            <div className="lg:col-span-5 space-y-6">
              <Reveal>
                <span className="font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] text-[#0284C7]">
                  Request a Quote
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#061A36] mt-2">
                  Ready to Simplify Your Stock?
                </h2>
                <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
                  Speak with our Derrimut VIC team about managed inventory holding,
                  custom B2B allocation, or scheduled supply across any of our
                  six categories.
                </p>

                <ul className="mt-5 space-y-2.5 text-sm text-slate-700">
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#0284C7] shrink-0" />
                    <span>Derrimut VIC hub buffer-stock holding</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#0284C7] shrink-0" />
                    <span>One-day metro dispatch on eligible SKUs</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#0284C7] shrink-0" />
                    <span>Dedicated B2B account &amp; replenishment support</span>
                  </li>
                </ul>
              </Reveal>

              <Reveal delayMs={80}>
                <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm space-y-3.5">
                  <div className="font-display text-base font-bold text-[#061A36]">
                    Derrimut Headquarters &amp; Warehouse
                  </div>
                  <div className="flex items-start gap-3 text-sm text-slate-600">
                    <MapPin className="w-4 h-4 text-[#0284C7] shrink-0 mt-0.5" />
                    <span>{HARBOUR_DATA.business.address}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <Phone className="w-4 h-4 text-[#0284C7] shrink-0" />
                    <a
                      href={HARBOUR_DATA.business.phoneHref}
                      className="font-mono-tech font-semibold text-[#061A36] hover:text-[#0284C7]"
                    >
                      {HARBOUR_DATA.business.phone}
                    </a>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <Mail className="w-4 h-4 text-[#0284C7] shrink-0" />
                    <a
                      href={`mailto:${HARBOUR_DATA.business.email}`}
                      className="text-slate-600 hover:text-[#0284C7]"
                    >
                      {HARBOUR_DATA.business.email}
                    </a>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-slate-600">
                    <Globe className="w-4 h-4 text-[#0284C7] shrink-0" />
                    <span className="font-mono-tech">{HARBOUR_DATA.business.website}</span>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Right Elevated White Form Card */}
            <div className="lg:col-span-7">
              <Reveal delayMs={100}>
                <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-9 shadow-xl shadow-slate-900/5">
                  <h3 className="font-display text-2xl font-bold text-[#061A36]">
                    Business Quote &amp; Supply Enquiry
                  </h3>
                  <p className="mt-1 mb-6 text-sm text-slate-500">
                    Tell us what stock your organisation needs and our Derrimut
                    team will respond promptly.
                  </p>
                  <QuoteForm />
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
