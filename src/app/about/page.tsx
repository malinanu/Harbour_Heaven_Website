import React from "react";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { ArrowRight, MapPin } from "lucide-react";
import { HARBOUR_DATA } from "@/data/harbourData";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn who HARBOUR HEAVEN is and how we partner with businesses to simplify purchasing, storage, and supply of essential stock.",
};

const BENEFITS = [
  {
    num: "01",
    title: "Purchasing on Your Behalf",
    desc: "Consolidated procurement across Cleaning & Hygiene, PPE, Pharmaceutical Essentials, Dangerous Goods, Kitchen, and Stationery.",
  },
  {
    num: "02",
    title: "Reduced Storage Overhead",
    desc: "Reclaim commercial floor space by letting HARBOUR HEAVEN hold your buffer stock until the moment it is needed.",
  },
  {
    num: "03",
    title: "Minimised Waste & Stronger Cash Flow",
    desc: "Eliminate over-ordering and spoiled consumables while keeping working capital liquid.",
  },
  {
    num: "04",
    title: "Streamlined B2B Supply & Ordering",
    desc: "Browse products anytime via our structured showcase with clear specifications, dedicated account support, and fast dispatch.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="relative bg-[#061A36] text-white pt-14 sm:pt-20 pb-24 sm:pb-28">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: "url('/images/hero-banner-2.jpg')" }}
          aria-hidden="true"
        />
        <div className="relative z-10 mx-auto max-w-[1320px] px-5 sm:px-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-medium text-sky-200">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            About Us &middot; Who We Are
          </span>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-[54px] font-extrabold leading-tight mt-4 max-w-3xl">
            Inventory Should Never Slow Your Business Down.
          </h1>
          <p className="mt-4 max-w-2xl text-base sm:text-lg text-slate-200 leading-relaxed">
            At HARBOUR HEAVEN, we partner with businesses to eliminate the
            complexity of inventory management by purchasing, storing, and
            managing essential stock on their behalf.
          </p>
        </div>
      </section>

      <section className="curved-band z-10 bg-[#F8FAFC] py-16 sm:py-24 pb-28">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <Reveal className="lg:col-span-7">
              <div className="h-full rounded-3xl border border-slate-200 bg-white p-7 sm:p-10 shadow-sm flex flex-col justify-between">
                <div>
                  <span className="font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] text-[#0284C7]">
                    Our Approach
                  </span>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#061A36] mt-2">
                    Focus on Growing Your Business—Not Managing Stockrooms
                  </h2>
                  <p className="mt-4 text-slate-600 leading-relaxed">
                    Instead of tying up capital and valuable warehouse space, we
                    help ensure the products customers need are available when
                    they need them, allowing you to focus on operations, teams,
                    and growth.
                  </p>
                  <p className="mt-4 text-slate-600 leading-relaxed">
                    Whether supporting a small business or a large enterprise,
                    HARBOUR HEAVEN aims to become an extension of your supply
                    chain, providing a smarter and more cost-effective way to
                    manage inventory.
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap gap-3">
                  <Link
                    href="/categories"
                    className="inline-flex items-center gap-2 rounded-full bg-[#0284C7] px-6 py-3 text-sm font-semibold text-white hover:bg-[#0369A1] transition-colors"
                  >
                    <span>Explore Supply Range</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href="/our-story"
                    className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-[#061A36] hover:bg-slate-50 transition-colors"
                  >
                    <span>Read Our Story</span>
                  </Link>
                </div>
              </div>
            </Reveal>

            <Reveal className="lg:col-span-5" delayMs={80}>
              <div className="h-full rounded-3xl bg-[#061A36] text-white p-7 sm:p-8 shadow-xl flex flex-col justify-between">
                <div>
                  <div className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-wider text-sky-300">
                    <MapPin className="w-4 h-4" />
                    <span>Derrimut Hub</span>
                  </div>
                  <h3 className="font-display text-2xl font-bold mt-2">
                    Strategic Melbourne Logistics
                  </h3>
                  <p className="mt-3 text-sm text-slate-300 leading-relaxed">
                    Located at {HARBOUR_DATA.business.address}, our facility
                    anchors rapid metro dispatch and dependable regional supply.
                  </p>
                </div>

                <div className="mt-6 overflow-hidden rounded-2xl border border-white/15">
                  <Image
                    src="/images/story-logistics.jpg"
                    alt="HARBOUR HEAVEN Derrimut VIC dispatch and logistics hub"
                    width={800}
                    height={450}
                    className="w-full h-52 object-cover"
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="curved-band z-20 bg-[#061A36] text-white py-16 sm:py-24 pb-28">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <Reveal>
            <div className="mb-10">
              <span className="font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] text-sky-400">
                Customer Benefits
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold mt-2">
                What Partnership Delivers
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {BENEFITS.map((b, idx) => (
              <Reveal key={b.num} delayMs={idx * 60}>
                <div className="rounded-3xl border border-white/12 bg-white/[0.04] p-7">
                  <div className="font-mono-tech text-xs font-semibold text-sky-400 mb-2">
                    {b.num}
                  </div>
                  <h3 className="font-display text-xl font-bold text-white">
                    {b.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                    {b.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="curved-band z-30 bg-[#F8FAFC] py-16 sm:py-20 pb-28">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 text-center">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#061A36]">
            Ready to Partner With HARBOUR HEAVEN?
          </h2>
          <p className="mt-3 text-slate-600 max-w-xl mx-auto">
            Talk with our Derrimut VIC team about tailored stock holding, custom
            B2B allocation, or scheduled deliveries.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#0284C7] px-7 py-3.5 text-sm font-semibold text-white hover:bg-[#0369A1] transition-colors"
            >
              <span>Request a Quote</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/categories"
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-7 py-3.5 text-sm font-semibold text-[#061A36] hover:bg-slate-50 transition-colors"
            >
              <span>Browse Categories</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
