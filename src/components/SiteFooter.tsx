import React from "react";
import Link from "next/link";
import { Mail, MapPin, Phone, Globe, CheckCircle2 } from "lucide-react";
import { HarbourLogo } from "./HarbourLogo";
import { HARBOUR_DATA } from "@/data/harbourData";

export function SiteFooter() {
  return (
    <footer className="curved-band z-[70] bg-[#061A36] text-white pt-16 sm:pt-20 pb-10">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4 pb-12 border-b border-white/10">
          {/* Col 1: Brand & Key Message */}
          <div className="space-y-4">
            <HarbourLogo variant="light" />
            <p className="text-sm leading-relaxed text-slate-300">
              {HARBOUR_DATA.business.keyMessage}
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs text-sky-300 font-mono-tech">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              Derrimut VIC Hub · Active
            </div>
          </div>

          {/* Col 2: Supply Categories */}
          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-sky-400 mb-4">
              Supply Categories
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-300">
              {HARBOUR_DATA.categories.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/categories/${encodeURIComponent(cat.slug)}`}
                    className="hover:text-white transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Company */}
          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-sky-400 mb-4">
              Company
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/categories" className="hover:text-white transition-colors">
                  Product Showcase
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/our-story" className="hover:text-white transition-colors">
                  Our Story
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Request a Quote
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Contact & Promotions */}
          <div className="space-y-3">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-sky-400 mb-4">
              Headquarters &amp; Dispatch
            </h3>
            <div className="flex items-start gap-2.5 text-sm text-slate-300">
              <MapPin className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
              <span>{HARBOUR_DATA.business.address}</span>
            </div>
            <div className="flex items-center gap-2.5 text-sm">
              <Phone className="w-4 h-4 text-sky-400 shrink-0" />
              <a
                href={HARBOUR_DATA.business.phoneHref}
                className="font-mono-tech font-semibold text-white hover:text-sky-300 transition-colors"
              >
                {HARBOUR_DATA.business.phone}
              </a>
            </div>
            <div className="flex items-center gap-2.5 text-sm">
              <Mail className="w-4 h-4 text-sky-400 shrink-0" />
              <a
                href={`mailto:${HARBOUR_DATA.business.email}`}
                className="text-slate-300 hover:text-white transition-colors"
              >
                {HARBOUR_DATA.business.email}
              </a>
            </div>
            <div className="flex items-center gap-2.5 text-sm text-slate-300">
              <Globe className="w-4 h-4 text-sky-400 shrink-0" />
              <span className="font-mono-tech">{HARBOUR_DATA.business.website}</span>
            </div>

            {HARBOUR_DATA.promotions.active && (
              <div className="mt-4 rounded-2xl border border-white/10 bg-white/5 p-3.5 space-y-1.5">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-sky-300">
                  B2B Supply Advantages
                </div>
                {HARBOUR_DATA.promotions.items.map((promo) => (
                  <div key={promo.id} className="flex items-start gap-2 text-xs text-slate-300">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{promo.label}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div>
            &copy; {new Date().getFullYear()} {HARBOUR_DATA.business.name}. All rights reserved.{" "}
            <span className="font-mono-tech text-slate-500 ml-1">
              {HARBOUR_DATA.business.abn}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <span>Derrimut Hub Stocked</span>
            <span className="text-slate-600">&bull;</span>
            <span>One-Day Metro Dispatch</span>
            <span className="text-slate-600">&bull;</span>
            <span>Managed B2B Inventory</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
