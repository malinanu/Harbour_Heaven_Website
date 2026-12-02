import React from "react";

const BRANDS = [
  { name: "Tork", tag: "Washroom & Hygiene" },
  { name: "Northfork", tag: "Commercial Cleaning" },
  { name: "Bastion", tag: "Barrier & Wipes" },
  { name: "Stratex", tag: "Chemical Spill Kits" },
  { name: "ZeoMed", tag: "Laboratory Containment" },
  { name: "Liquasweep", tag: "Industrial Absorbents" },
  { name: "Ultra Fresh", tag: "Clinical PPE Gloves" },
  { name: "Clinical Care", tag: "Sharps & Pharma Waste" },
  { name: "FSC Workplace", tag: "Office Paper Goods" },
  { name: "Dispatch Pro", tag: "Warehouse Labels" },
];

export function BrandMarquee() {
  const items = [...BRANDS, ...BRANDS];

  return (
    <div
      className="marquee-wrap relative overflow-hidden border-y border-slate-200/80 bg-white/80 py-4 backdrop-blur-sm"
      aria-label="Stocked commercial partner brands"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#F8FAFC] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#F8FAFC] to-transparent" />

      <div className="animate-marquee items-center gap-4">
        {items.map((brand, idx) => (
          <div
            key={`${brand.name}-${idx}`}
            className="flex shrink-0 items-center gap-2.5 rounded-full border border-slate-200 bg-[#F8FAFC] px-4 py-2 shadow-xs"
          >
            <span className="h-2 w-2 rounded-full bg-[#0284C7]" />
            <span className="font-display text-sm font-bold text-[#061A36]">
              {brand.name}
            </span>
            <span className="font-mono-tech text-[11px] text-slate-500">
              {brand.tag}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
