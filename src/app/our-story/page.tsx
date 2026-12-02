import React from "react";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "Discover the story behind HARBOUR HEAVEN and our mission to simplify business supply and inventory management across Australia.",
};

const CHAPTERS = [
  {
    num: "CHAPTER 01",
    title: "The Supply-Chain Gap",
    desc: "Traditional wholesale forced organisations to either over-purchase and fill their own facilities, or run lean and risk critical stockouts of PPE, hygiene, and clinical consumables.",
  },
  {
    num: "CHAPTER 02",
    title: "Taking Responsibility for Inventory",
    desc: "We built a model where HARBOUR HEAVEN steps in as a dedicated supply partner—purchasing, warehousing, and managing essential stock from our Derrimut VIC hub so clients only draw what they need.",
  },
  {
    num: "CHAPTER 03",
    title: "Structured Supply Meets Human Reliability",
    desc: "Today, we combine six curated commercial product categories with responsive quote & replenishment workflows, predictable stock allocation, and local Derrimut support—helping Australian businesses operate with confidence.",
  },
];

export default function OurStoryPage() {
  return (
    <>
      <section className="relative bg-[#061A36] text-white pt-14 sm:pt-20 pb-24 sm:pb-28">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-25"
          style={{ backgroundImage: "url('/images/story-logistics.jpg')" }}
          aria-hidden="true"
        />
        <div className="relative z-10 mx-auto max-w-[1320px] px-5 sm:px-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-medium text-sky-200">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Our Story
          </span>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-[54px] font-extrabold leading-tight mt-4 max-w-4xl">
            Built Around One Principle: Essential Stock Should Never Be a
            Bottleneck.
          </h1>
          <p className="mt-4 max-w-2xl text-base sm:text-lg text-slate-200 leading-relaxed">
            Businesses of every size face the same operational friction—balancing
            bulk supplier minimums against limited storage space and
            unpredictable demand. HARBOUR HEAVEN was created to solve that
            tension permanently.
          </p>
        </div>
      </section>

      <section className="curved-band z-10 bg-[#F8FAFC] py-16 sm:py-24 pb-28">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <Reveal>
            <div className="mb-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center rounded-3xl border border-slate-200 bg-white p-5 sm:p-7 shadow-sm">
              <div className="lg:col-span-6 overflow-hidden rounded-2xl">
                <Image
                  src="/images/cat-cleaning-hygiene.jpg"
                  alt="HARBOUR HEAVEN commercial cleaning and hygiene supply lines"
                  width={800}
                  height={450}
                  className="w-full h-60 sm:h-72 object-cover"
                />
              </div>
              <div className="lg:col-span-6 space-y-3 px-2">
                <span className="font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] text-[#0284C7]">
                  Melbourne Operations
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#061A36]">
                  Stocked in Derrimut, Delivered Across Australia
                </h2>
                <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                  From commercial washroom and hygiene programs to compliant
                  spill containment and clinical PPE, we manage buffer stock
                  from our Derrimut VIC hub so your team never faces supply
                  interruptions.
                </p>
              </div>
            </div>
          </Reveal>

          <div className="space-y-6">
            {CHAPTERS.map((ch, idx) => (
              <Reveal key={ch.num} delayMs={idx * 70}>
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start rounded-3xl border border-slate-200 bg-white p-7 sm:p-9 shadow-sm">
                  <div className="md:col-span-3">
                    <span className="font-mono-tech text-xs font-semibold tracking-wider text-[#0284C7] bg-[#0284C7]/10 px-3.5 py-1.5 rounded-full">
                      {ch.num}
                    </span>
                  </div>
                  <div className="md:col-span-9 space-y-2.5">
                    <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#061A36]">
                      {ch.title}
                    </h2>
                    <p className="text-slate-600 leading-relaxed max-w-3xl">
                      {ch.desc}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap gap-3.5">
            <Link
              href="/categories"
              className="inline-flex items-center gap-2 rounded-full bg-[#0284C7] px-7 py-3.5 text-sm font-semibold text-white hover:bg-[#0369A1] transition-colors"
            >
              <span>Browse Product Showcase</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-7 py-3.5 text-sm font-semibold text-[#061A36] hover:bg-slate-50 transition-colors"
            >
              <span>Talk With Our Team</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
