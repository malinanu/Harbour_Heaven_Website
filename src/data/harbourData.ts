export type CategoryIconKey =
  | "sparkles"
  | "warning"
  | "coffee"
  | "firstAid"
  | "shield"
  | "package";

export interface CategoryGalleryImage {
  image: string;
  alt: string;
  badge: string;
  caption: string;
}

export interface Category {
  slug: string;
  name: string;
  shortDesc: string;
  skuCount: string;
  icon: CategoryIconKey;
  highlightBrands: string[];
  image: string;
  imageAlt: string;
  gallery: CategoryGalleryImage[];
  overview: string[];
  dispatchTurnaround: string;
  complianceNote: string;
  whatsCovered: string[];
  sectorsServed: string[];
}

export interface Product {
  sku: string;
  name: string;
  category: string;
  categoryLabel: string;
  unit: string;
  stockStatus: string;
  promoTag: string | null;
  brand: string;
}

export interface SupplyPlan {
  id: string;
  name: string;
  subtitle: string;
  priceLabel: string;
  priceSub: string;
  badge?: string;
  highlighted?: boolean;
  features: string[];
  ctaLabel: string;
}

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  company: string;
  location: string;
}

export const HARBOUR_DATA = {
  business: {
    name: "HARBOUR HEAVEN",
    tagline: "Smarter Inventory. Reliable Supply. Better Business.",
    keyMessage:
      "HARBOUR HEAVEN helps businesses simplify inventory management by taking responsibility for purchasing, storing and supplying essential stock.",
    address: "5/22 Markland Drive, Derrimut VIC 3030, Australia",
    email: "hello@harbourheaven.com.au",
    phone: "+61 1800 512 360",
    phoneHref: "tel:+611800512360",
    website: "www.harbourheaven.com.au",
    abn: "ABN 48 612 904 318",
  },

  promotions: {
    active: true,
    items: [
      {
        id: "hub-stocked",
        label: "Derrimut VIC hub buffer-stock holding for B2B partners",
      },
      {
        id: "one-day-delivery",
        label: "One-day metro Melbourne dispatch on eligible allocations",
      },
      {
        id: "custom-allocation",
        label: "Custom B2B supply schedules & consolidated invoicing",
      },
    ],
  },

  heroStats: [
    { value: "06", label: "Core Supply Categories" },
    { value: "615+", label: "Active Commercial SKUs" },
    { value: "Derrimut", label: "VIC Hub Stocked & Managed" },
    { value: "1-Day", label: "Eligible Metro Dispatch" },
  ],

  whyChooseUs: [
    {
      num: "01",
      tag: "ALLOCATION",
      title: "Predictable B2B Supply Guarantee",
      desc: "High-quality commercial and clinical products managed through structured B2B allocation—giving your procurement team continuity without sacrificing standards.",
    },
    {
      num: "02",
      tag: "STORAGE",
      title: "Inventory Management Made Easy",
      desc: "HARBOUR HEAVEN carries and manages the stock on your behalf, so your team never has to track bulk pallet storage or emergency reorders.",
    },
    {
      num: "03",
      tag: "LOGISTICS",
      title: "Reliable Supply & Fast Delivery",
      desc: "Consistent product availability backed by dependable dispatch from our Derrimut VIC hub, including one-day metro dispatch on eligible allocations.",
    },
    {
      num: "04",
      tag: "EFFICIENCY",
      title: "Lower Operating Costs",
      desc: "Reduce on-site storage requirements, minimise product waste, and improve cash flow by drawing what you need, when you need it.",
    },
    {
      num: "05",
      tag: "CONVENIENCE",
      title: "Streamlined B2B Quote & Supply",
      desc: "Browse our six essential supply categories, check specifications, and request custom B2B allocations or scheduled replenishments in minutes.",
    },
  ],

  categories: [
    {
      slug: "cleaning-hygiene",
      name: "Cleaning & Hygiene",
      shortDesc:
        "Commercial disinfectants, washroom dispensers, multifold hand towels, heavy-duty wipes, and facility sanitation supplies.",
      skuCount: "140+ SKUs",
      icon: "sparkles" as CategoryIconKey,
      highlightBrands: ["Tork", "Northfork", "Bastion"],
      image: "/images/cat-cleaning-hygiene.jpg",
      imageAlt: "Commercial washroom dispensers, hand towels, and disinfectant supplies",
      gallery: [
        {
          image: "/images/cat-cleaning-hygiene.jpg",
          alt: "Commercial washroom dispensers, hand towels, and disinfectant jerrycans",
          badge: "Washroom & Surface",
          caption: "Tork dispensers, multifold hand towels, and Northfork commercial disinfectants stocked in carton volumes.",
        },
        {
          image: "/images/story-logistics.jpg",
          alt: "Consolidated cleaning & hygiene cartons ready for Derrimut dispatch",
          badge: "Hub Replenishment",
          caption: "Palletised hygiene stock held in Derrimut VIC for scheduled weekly or fortnightly facility replenishment.",
        },
      ],
      overview: [
        "HARBOUR HEAVEN supplies high-turnover commercial cleaning chemicals, washroom paper systems, and surface sanitation consumables tailored for high-traffic Australian facilities.",
        "Instead of dedicating back-of-house storerooms to pallet loads of hand towels and 5L chemical drums, our Derrimut VIC hub holds your buffer allocation and dispatches replenishment cartons on your schedule.",
      ],
      dispatchTurnaround: "Same-day or 1-day metro Melbourne dispatch from Derrimut VIC",
      complianceNote: "Safety Data Sheets (SDS) & colour-coded hygiene schedules supplied on request",
      whatsCovered: [
        "Tork Xpress multifold hand towels, jumbo toilet rolls & wall dispensers",
        "Northfork commercial disinfectants, neutral floor cleaners & washroom chemicals",
        "Bastion heavy-duty surface wipes & colour-coded microfibre systems",
        "Bin liners, odour control units & high-traffic facility consumables",
        "Batch-tracked chemical lines with current Australian SDS documentation",
      ],
      sectorsServed: [
        "Commercial Offices",
        "Healthcare & Clinics",
        "Hospitality & Venues",
        "Schools & Councils",
        "Warehousing & Logistics",
      ],
    },
    {
      slug: "dangerous-goods-spills",
      name: "Dangerous Goods and Spills",
      shortDesc:
        "Compliant chemical spill kits, laboratory absorbents, clinical & sharps waste containers, and hazardous containment systems.",
      skuCount: "65+ SKUs",
      icon: "warning" as CategoryIconKey,
      highlightBrands: ["Stratex", "ZeoMed", "Liquasweep"],
      image: "/images/cat-dangerous-goods.jpg",
      imageAlt: "Wheeled 120L chemical spill kit, lab spill containment bucket, and absorbent pads",
      gallery: [
        {
          image: "/images/cat-dangerous-goods.jpg",
          alt: "Stratex 120L wheeled chemical spill kit and ZeoMed lab spill containment bucket",
          badge: "Spill Containment",
          caption: "Stratex 120L mobile chemical spill kits, ZeoMed lab buckets, and Liquasweep X900 absorbents.",
        },
        {
          image: "/images/hero-banner-2.jpg",
          alt: "Industrial safety, hazardous goods, and laboratory compliance range",
          badge: "Site Compliance",
          caption: "Tamper-evident refill packs, bunding trays, and WHS-aligned response gear for multi-site warehouses.",
        },
      ],
      overview: [
        "Workplace safety and environmental compliance depend on having the right spill containment and dangerous goods response hardware on-site before an incident occurs.",
        "From 120L mobile chemical spill kits and ZeoMed laboratory buckets to Liquasweep X900 absorbents, we maintain ready-to-deploy stock in Derrimut VIC for rapid multi-site allocation.",
      ],
      dispatchTurnaround: "Priority metro dispatch & 1-day replenishment on stocked spill kits",
      complianceNote: "Aligned with Australian WHS & EPA hazardous spill containment guidelines",
      whatsCovered: [
        "Stratex 120L & 240L wheeled chemical, oil & general-purpose spill kits",
        "ZeoMed laboratory & cytotoxic spill response buckets",
        "Liquasweep X900 sponge absorbents, socks, booms & hazmat pads",
        "Tamper-evident refill packs & wall-mounted emergency response stations",
        "Bunding trays, hazardous waste bags & site compliance signage",
      ],
      sectorsServed: [
        "Warehousing & Logistics",
        "Laboratories & Pathology",
        "Manufacturing Plants",
        "Automotive & Workshops",
        "Cold Storage & Freight",
      ],
    },
    {
      slug: "kitchen-essentials",
      name: "Kitchen and Essentials",
      shortDesc:
        "Food-service consumables, commercial catering wraps, breakroom tea & coffee supplies, and food-safe surface cleaners.",
      skuCount: "110+ SKUs",
      icon: "coffee" as CategoryIconKey,
      highlightBrands: ["Food-Safe", "Breakroom Pro"],
      image: "/images/hero-banner-3.jpg",
      imageAlt: "Commercial kitchen, catering, and breakroom consumables range",
      gallery: [
        {
          image: "/images/hero-banner-3.jpg",
          alt: "Commercial kitchen wraps, catering supplies, and breakroom essentials",
          badge: "Catering & Breakroom",
          caption: "Food-service wraps, breakroom consumables, and high-turnover hospitality carton lines.",
        },
        {
          image: "/images/cat-cleaning-hygiene.jpg",
          alt: "Food-safe surface sanitisers and colour-coded cleaning consumables",
          badge: "Food-Safe Hygiene",
          caption: "HACCP-aligned colour-coded microfibre cloths and food-safe bench sanitisers for prep areas.",
        },
      ],
      overview: [
        "Keep commercial kitchens, staff breakrooms, and catering prep areas stocked without juggling multiple food-service distributors.",
        "We consolidate food-safe surface sanitisers, heavy-duty catering wraps, colour-coded cloths, and everyday breakroom consumables into one predictable Derrimut supply program.",
      ],
      dispatchTurnaround: "1-day metro Melbourne dispatch & scheduled weekly replenishment",
      complianceNote: "Food-grade surface cleaners & HACCP-aligned colour-coded consumables",
      whatsCovered: [
        "Commercial catering foil, cling wrap & baking paper dispenser rolls",
        "Food-grade colour-coded microfibre cloths & heavy-duty scourers",
        "Food-safe bench sanitisers, dishwashing liquids & rinse aids",
        "Breakroom cups, napkins, stirrers & pantry consumables",
        "Disposable food-prep gloves & hairnets for catering teams",
      ],
      sectorsServed: [
        "Hospitality & Food Service",
        "Corporate Breakrooms",
        "Aged Care Kitchens",
        "Schools & Cafeterias",
        "Event & Catering Venues",
      ],
    },
    {
      slug: "pharmaceutical-essentials",
      name: "Pharmaceutical Essentials",
      shortDesc:
        "Clinical waste bins, pharmaceutical disposal units, sterile swabs, and healthcare-grade facility consumables.",
      skuCount: "85+ SKUs",
      icon: "firstAid" as CategoryIconKey,
      highlightBrands: ["Clinical Care", "GMO Containment"],
      image: "/images/hero-banner-1.jpg",
      imageAlt: "Clinical waste, pharmaceutical disposal, and healthcare facility supplies",
      gallery: [
        {
          image: "/images/hero-banner-1.jpg",
          alt: "Colour-coded clinical waste, sharps, and pharmaceutical disposal units",
          badge: "Clinical & Pharma",
          caption: "Colour-coded clinical waste, sharps containers, and GMO disposal pails for clinics and pharmacies.",
        },
        {
          image: "/images/cat-dangerous-goods.jpg",
          alt: "Laboratory spill containment and compliant clinical handling equipment",
          badge: "Lab Containment",
          caption: "ZeoMed laboratory spill kits and sterile treatment-room consumables stocked for priority dispatch.",
        },
      ],
      overview: [
        "Medical practices, pharmacies, and diagnostic laboratories require uninterrupted access to compliant clinical waste, sharps, and pharmaceutical disposal systems.",
        "HARBOUR HEAVEN manages dedicated buffer stock in Derrimut VIC so your clinical rooms stay compliant without overflowing back-office storage.",
      ],
      dispatchTurnaround: "Priority 1-day metro dispatch for clinical & diagnostic networks",
      complianceNote: "Colour-coded clinical, cytotoxic & GMO containment compliant with Australian standards",
      whatsCovered: [
        "Clinical waste & sharps containment bins across multiple litre capacities",
        "Pharmaceutical waste & GMO disposal pails with secure locking lids",
        "Alcohol prep pads, sterile swabs & treatment-room consumables",
        "Clinical-grade surface disinfectant wipes & hand hygiene stations",
        "Multi-site scheduled replenishment for medical & dental groups",
      ],
      sectorsServed: [
        "Medical & GP Clinics",
        "Pharmacies & Dispensaries",
        "Pathology & Laboratories",
        "Dental & Specialist Practices",
        "Aged Care Facilities",
      ],
    },
    {
      slug: "ppe",
      name: "Personal Protective Equipment (PPE)",
      shortDesc:
        "Powder-free vinyl & nitrile examination gloves, protective eyewear, respirators, aprons, and site safety apparel.",
      skuCount: "120+ SKUs",
      icon: "shield" as CategoryIconKey,
      highlightBrands: ["Ultra Fresh", "Bastion"],
      image: "/images/hero-banner-2.jpg",
      imageAlt: "Commercial PPE gloves, protective equipment, and safety supplies",
      gallery: [
        {
          image: "/images/hero-banner-2.jpg",
          alt: "Ultra Fresh examination gloves, respirators, and Bastion barrier wipes",
          badge: "Gloves & Barrier PPE",
          caption: "Ultra Fresh powder-free vinyl & nitrile gloves alongside Bastion wipes and P2 respiratory protection.",
        },
        {
          image: "/images/hero-banner-1.jpg",
          alt: "Healthcare and industrial PPE carton allocations",
          badge: "Managed Allocation",
          caption: "Dedicated carton buffer stock reserved in Derrimut VIC so frontline teams never face stockouts.",
        },
      ],
      overview: [
        "Consistent PPE availability protects both frontline staff and operational continuity. We carry high-volume examination gloves, respiratory protection, and barrier apparel ready for immediate drawdown.",
        "Through our Managed Inventory Program, your organisation can reserve dedicated carton allocations at our Derrimut hub and eliminate emergency stockouts.",
      ],
      dispatchTurnaround: "Same-day or 1-day metro dispatch on core glove & PPE cartons",
      complianceNote: "TGA-listed medical examination gloves & AS/NZS certified safety gear available",
      whatsCovered: [
        "Ultra Fresh powder-free vinyl & nitrile examination gloves (XS–XL)",
        "Bastion heavy-duty industrial gloves & protective barrier wipes",
        "P2 / N95 respirators, surgical masks & face shields",
        "Disposable aprons, coveralls, bouffant caps & overshoes",
        "Safety glasses, hearing protection & high-visibility site essentials",
      ],
      sectorsServed: [
        "Healthcare & Clinics",
        "Warehousing & Logistics",
        "Food Processing",
        "Laboratories & Cleanrooms",
        "Industrial & Trades",
      ],
    },
    {
      slug: "stationery",
      name: "Stationery",
      shortDesc:
        "Workplace paper goods, thermal labels, archival filing, shipping dockets, and everyday administrative essentials.",
      skuCount: "95+ SKUs",
      icon: "package" as CategoryIconKey,
      highlightBrands: ["FSC Workplace", "Dispatch Pro"],
      image: "/images/story-logistics.jpg",
      imageAlt: "Packed commercial cartons, dispatch labels, and workplace stationery supply",
      gallery: [
        {
          image: "/images/story-logistics.jpg",
          alt: "Dispatch Pro thermal labels, packing cartons, and warehouse stationery",
          badge: "Dispatch & Labels",
          caption: "Thermal warehouse shipping labels, packing tapes, and mailroom consumables ready for dispatch.",
        },
        {
          image: "/images/hero-banner-3.jpg",
          alt: "FSC workplace copy paper and administrative office supplies",
          badge: "Workplace Paper",
          caption: "A4/A3 FSC-certified copy paper cartons and archival filing bundled with your regular facility delivery.",
        },
      ],
      overview: [
        "From warehouse thermal dispatch labels to FSC-certified office copy paper and archival filing, HARBOUR HEAVEN consolidates everyday workplace stationery alongside your facility and safety consumables.",
        "Bundle administrative and dispatch stationery into your regular Derrimut delivery to reduce vendor count and simplify monthly procurement.",
      ],
      dispatchTurnaround: "1-day metro Melbourne dispatch · Consolidated with facility stock",
      complianceNote: "FSC-certified workplace paper & high-adhesion thermal logistics labels",
      whatsCovered: [
        "A4 & A3 80gsm FSC-certified workplace copy paper cartons",
        "Thermal warehouse dispatch labels (100x150mm) & shipping dockets",
        "Packing tapes, stretch wrap, carton markers & mailroom supplies",
        "Archival storage boxes, lever-arch files & desk consumables",
        "Whiteboard markers, logbooks & reception stationery kits",
      ],
      sectorsServed: [
        "Warehousing & E-Commerce",
        "Corporate Offices",
        "Schools & Universities",
        "Medical Reception Teams",
        "Councils & Government",
      ],
    },
  ] satisfies Category[],

  products: [
    {
      sku: "HH-CH-148430",
      name: "Tork Xpress Multifold Hand Towel Advanced (Case)",
      category: "cleaning-hygiene",
      categoryLabel: "Cleaning & Hygiene",
      unit: "Carton of 21 Packs",
      stockStatus: "In Stock · Derrimut Hub",
      promoTag: "Managed Stock Eligible",
      brand: "Tork",
    },
    {
      sku: "HH-CH-5012",
      name: "Northfork Toilet Bowl & Urinal Cleaner 5L",
      category: "cleaning-hygiene",
      categoryLabel: "Cleaning & Hygiene",
      unit: "5 Litre Jerrycan",
      stockStatus: "In Stock · Derrimut Hub",
      promoTag: null,
      brand: "Northfork",
    },
    {
      sku: "HH-DG-9001",
      name: "Stratex 120L Wheeled Chemical Spill Kit",
      category: "dangerous-goods-spills",
      categoryLabel: "Dangerous Goods and Spills",
      unit: "Complete Mobile Unit",
      stockStatus: "In Stock · Derrimut Hub",
      promoTag: "Derrimut Hub Stocked",
      brand: "Stratex",
    },
    {
      sku: "HH-DG-1010",
      name: "ZeoMed Laboratory Spill Kit 10 Litre",
      category: "dangerous-goods-spills",
      categoryLabel: "Dangerous Goods and Spills",
      unit: "10L Sealed Bucket",
      stockStatus: "In Stock · Derrimut Hub",
      promoTag: null,
      brand: "ZeoMed",
    },
    {
      sku: "HH-DG-X900",
      name: "Liquasweep X900 Sponge Absorbent Pack",
      category: "dangerous-goods-spills",
      categoryLabel: "Dangerous Goods and Spills",
      unit: "1L / 10-Pack Carton",
      stockStatus: "In Stock · Derrimut Hub",
      promoTag: "1-Day Metro Dispatch",
      brand: "Liquasweep",
    },
    {
      sku: "HH-PE-3020",
      name: "Clinical Waste & Sharps Containment Bin 20L",
      category: "pharmaceutical-essentials",
      categoryLabel: "Pharmaceutical Essentials",
      unit: "Pack of 4 Bins",
      stockStatus: "In Stock · Derrimut Hub",
      promoTag: "Managed Stock Eligible",
      brand: "Clinical Care",
    },
    {
      sku: "HH-PE-4050",
      name: "Pharmaceutical Waste & GMO Disposal Pails",
      category: "pharmaceutical-essentials",
      categoryLabel: "Pharmaceutical Essentials",
      unit: "Carton of 6 Units",
      stockStatus: "In Stock · Derrimut Hub",
      promoTag: null,
      brand: "Clinical Care",
    },
    {
      sku: "HH-PPE-7710",
      name: "Ultra Fresh Powder-Free Vinyl Examination Gloves",
      category: "ppe",
      categoryLabel: "Personal Protective Equipment (PPE)",
      unit: "Carton of 10 x 100 Gloves",
      stockStatus: "In Stock · Derrimut Hub",
      promoTag: "1-Day Metro Dispatch",
      brand: "Ultra Fresh",
    },
    {
      sku: "HH-PPE-2290",
      name: "Bastion Heavy Duty Surface & Hand Wipes",
      category: "ppe",
      categoryLabel: "Personal Protective Equipment (PPE)",
      unit: "Tub of 90 Wipes (x6)",
      stockStatus: "In Stock · Derrimut Hub",
      promoTag: null,
      brand: "Bastion",
    },
    {
      sku: "HH-KE-3310",
      name: "Commercial Breakroom Foil & Cling Wrap Dispenser",
      category: "kitchen-essentials",
      categoryLabel: "Kitchen and Essentials",
      unit: "Carton of 6 Rolls",
      stockStatus: "In Stock · Derrimut Hub",
      promoTag: null,
      brand: "Breakroom Pro",
    },
    {
      sku: "HH-KE-3380",
      name: "Food-Grade Microfibre Colour-Coded Cloths",
      category: "kitchen-essentials",
      categoryLabel: "Kitchen and Essentials",
      unit: "Pack of 50 Cloths",
      stockStatus: "In Stock · Derrimut Hub",
      promoTag: "Custom B2B Allocation",
      brand: "Food-Safe",
    },
    {
      sku: "HH-ST-8040",
      name: "A4 80gsm FSC Workplace Copy Paper (5-Ream Box)",
      category: "stationery",
      categoryLabel: "Stationery",
      unit: "Box of 2,500 Sheets",
      stockStatus: "In Stock · Derrimut Hub",
      promoTag: null,
      brand: "FSC Workplace",
    },
    {
      sku: "HH-ST-8120",
      name: "Thermal Warehouse Dispatch Labels 100x150mm",
      category: "stationery",
      categoryLabel: "Stationery",
      unit: "Carton of 12 Rolls",
      stockStatus: "In Stock · Derrimut Hub",
      promoTag: "1-Day Metro Dispatch",
      brand: "Dispatch Pro",
    },
  ] satisfies Product[],

  plans: [
    {
      id: "on-demand",
      name: "On-Demand Business Supply",
      subtitle: "Ideal for growing clinics, offices, and hospitality venues",
      priceLabel: "Flexible B2B Drawdown",
      priceSub: "No minimum lock-in · Request stock as needed",
      features: [
        "Access to all 6 core supply categories",
        "Derrimut VIC hub stocked & ready for dispatch",
        "One-day metro dispatch on eligible SKUs",
        "Consolidated carton & unit allocation",
        "Fast quote turnaround from Derrimut VIC",
      ],
      ctaLabel: "Request Supply Quote",
    },
    {
      id: "managed-inventory",
      name: "Managed Inventory Program",
      subtitle: "We purchase, store & allocate essential stock on your behalf",
      priceLabel: "Custom Buffer Stock",
      priceSub: "Held in Derrimut VIC · Zero warehouse overhead",
      features: [
        "Dedicated buffer stock reserved at our hub",
        "Scheduled weekly or fortnightly replenishment",
        "Free up on-site storerooms & working capital",
        "Priority allocation on high-turnover lines",
        "Consolidated monthly invoicing & reporting",
      ],
      ctaLabel: "Discuss Managed Stock",
    },
    {
      id: "enterprise",
      name: "Enterprise Multi-Site Partner",
      subtitle: "Tailored supply chain integration for healthcare & logistics networks",
      priceLabel: "Multi-Site Allocation",
      priceSub: "Coordinated dispatch · SLA-backed continuity",
      badge: "Most Popular for Multi-Site",
      highlighted: true,
      features: [
        "Everything in Managed Inventory Program",
        "Multi-site allocation across VIC & interstate",
        "Dedicated account manager in Derrimut",
        "Custom SKU sourcing & compliance documentation",
        "Priority emergency dispatch & safety stock",
      ],
      ctaLabel: "Partner With Our Team",
    },
  ] satisfies SupplyPlan[],

  showcaseItems: [
    {
      id: "clinical-compliance",
      tag: "HEALTHCARE & LABORATORY",
      title: "Clinical Waste, Pharmaceutical & Spill Containment",
      desc: "Complete colour-coded clinical waste, GMO, sharps, and ZeoMed laboratory spill kit programs stocked and ready for rapid metro dispatch.",
      beforeLabel: "Fragmented Vendors",
      beforeNote: "Multiple suppliers, inconsistent bin compliance, and cramped clinic storerooms.",
      afterLabel: "Consolidated Hub Supply",
      afterNote: "Single-source Derrimut stock holding with scheduled replenishment and zero stockouts.",
      image: "/images/hero-banner-1.jpg",
      imageAlt: "HARBOUR HEAVEN clinical waste, pharmaceutical waste, Tork, Northfork, and ZeoMed supply range",
    },
    {
      id: "facility-wide",
      tag: "FACILITY & INDUSTRIAL",
      title: "End-to-End Hygiene, PPE & Site Safety Kits",
      desc: "From Stratex 120L chemical spill kits and Liquasweep X900 absorbents to Ultra Fresh gloves and Bastion wipes—managed under one roof.",
      beforeLabel: "Capital Tied in Bulk",
      beforeNote: "Over-ordering pallets to hit minimums, leading to expired stock and wasted floor space.",
      afterLabel: "On-Demand Replenishment",
      afterNote: "Draw down only what your teams use each week with predictable B2B allocation.",
      image: "/images/cat-dangerous-goods.jpg",
      imageAlt: "HARBOUR HEAVEN industrial spill containment, safety, and facility supply range",
    },
  ],

  testimonials: [
    {
      quote:
        "Moving our clinical waste bins, gloves, and hygiene consumables to HARBOUR HEAVEN freed up an entire back storeroom. Their Derrimut dispatch is consistently on time.",
      author: "Dr. Meera Krishnan",
      role: "Practice Operations Manager",
      company: "Bayside Medical & Diagnostic Group",
      location: "Melbourne VIC",
    },
    {
      quote:
        "Having Stratex spill kits, ZeoMed lab kits, and Tork washroom stock consolidated with one local partner cut our procurement admin in half.",
      author: "Lachlan Reid",
      role: "Warehouse & Safety Lead",
      company: "Westgate Logistics & Cold Storage",
      location: "Derrimut VIC",
    },
    {
      quote:
        "The managed inventory model means we never run out of Ultra Fresh gloves or Northfork cleaners, and we aren't tying up cash in six months of excess pallets.",
      author: "Sophie Alverez",
      role: "Procurement Coordinator",
      company: "Port Phillip Hospitality Venues",
      location: "Southbank VIC",
    },
  ] satisfies Testimonial[],
};
