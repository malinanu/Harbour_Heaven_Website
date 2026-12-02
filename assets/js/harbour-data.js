/**
 * HARBOUR HEAVEN — Structured Business, Catalog & Promotional Data
 * Aligned with Website Content Brief & Reference Banners
 */

window.HARBOUR_DATA = {
  business: {
    name: "HARBOUR HEAVEN",
    tagline: "Smarter Inventory. Reliable Supply. Better Business.",
    keyMessage:
      "HARBOUR HEAVEN helps businesses simplify inventory management by taking responsibility for purchasing, storing and supplying essential stock.",
    address: "5/22 Markland Drive, Derrimut VIC 3030, Australia",
    email: "hello@cartone.com.au",
    phone: "+61 1800 512 360",
    referenceWebsite: "www.cartone.com.au"
  },

  /**
   * Section 6: Promotions & Customer Offers
   * Only displayed on the website when current and applicable (active: true).
   */
  promotions: {
    active: true,
    freeShippingThresholdAUD: 200,
    items: [
      {
        id: "free-shipping",
        label: "Free shipping on orders over AUD $200"
      },
      {
        id: "one-day-delivery",
        label: "One-day delivery promotion on eligible metro orders"
      },
      {
        id: "member-discounts",
        label: "Member discounts on selected sale items (T&Cs apply)"
      }
    ]
  },

  /**
   * Section 4: Six Main Product Categories
   */
  categories: [
    {
      slug: "cleaning-hygiene",
      name: "Cleaning & Hygiene",
      shortDesc:
        "Commercial disinfectants, washroom dispensers, multifold hand towels, heavy-duty wipes, and facility sanitation supplies.",
      skuCount: "140+ SKUs",
      icon: "sparkles"
    },
    {
      slug: "dangerous-goods-spills",
      name: "Dangerous Goods and Spills",
      shortDesc:
        "Compliant chemical spill kits, laboratory absorbents, clinical & sharps waste containers, and hazardous containment systems.",
      skuCount: "65+ SKUs",
      icon: "warning"
    },
    {
      slug: "kitchen-essentials",
      name: "Kitchen and Essentials",
      shortDesc:
        "Food-service consumables, commercial catering wraps, breakroom tea & coffee supplies, and food-safe surface cleaners.",
      skuCount: "110+ SKUs",
      icon: "coffee"
    },
    {
      slug: "pharmaceutical-essentials",
      name: "Pharmaceutical Essentials",
      shortDesc:
        "Clinical waste bins, pharmaceutical disposal units, sterile swabs, and healthcare-grade facility consumables.",
      skuCount: "85+ SKUs",
      icon: "firstAid"
    },
    {
      slug: "ppe",
      name: "Personal Protective Equipment (PPE)",
      shortDesc:
        "Powder-free vinyl & nitrile examination gloves, protective eyewear, respirators, aprons, and site safety apparel.",
      skuCount: "120+ SKUs",
      icon: "shield"
    },
    {
      slug: "stationery",
      name: "Stationery",
      shortDesc:
        "Workplace paper goods, thermal labels, archival filing, shipping dockets, and everyday administrative essentials.",
      skuCount: "95+ SKUs",
      icon: "package"
    }
  ],

  /**
   * Representative B2B Catalog Items (featuring brands from supplied banners)
   */
  products: [
    {
      sku: "HH-CH-148430",
      name: "Tork Xpress Multifold Hand Towel Advanced (Case)",
      category: "cleaning-hygiene",
      categoryLabel: "Cleaning & Hygiene",
      unit: "Carton of 21 Packs",
      priceAUD: 89.50,
      stockStatus: "In Stock · Derrimut Hub",
      promoTag: "Member Discount"
    },
    {
      sku: "HH-CH-5012",
      name: "Northfork Toilet Bowl & Urinal Cleaner 5L",
      category: "cleaning-hygiene",
      categoryLabel: "Cleaning & Hygiene",
      unit: "5 Litre Jerrycan",
      priceAUD: 28.90,
      stockStatus: "In Stock · Derrimut Hub",
      promoTag: null
    },
    {
      sku: "HH-DG-9001",
      name: "Stratex 120L Wheeled Chemical Spill Kit",
      category: "dangerous-goods-spills",
      categoryLabel: "Dangerous Goods and Spills",
      unit: "Complete Mobile Unit",
      priceAUD: 265.00,
      stockStatus: "In Stock · Derrimut Hub",
      promoTag: "Free Shipping Eligible"
    },
    {
      sku: "HH-DG-1010",
      name: "ZeoMed Laboratory Spill Kit 10 Litre",
      category: "dangerous-goods-spills",
      categoryLabel: "Dangerous Goods and Spills",
      unit: "10L Sealed Bucket",
      priceAUD: 74.00,
      stockStatus: "In Stock · Derrimut Hub",
      promoTag: null
    },
    {
      sku: "HH-DG-X900",
      name: "Liquasweep X900 Sponge Absorbent Pack",
      category: "dangerous-goods-spills",
      categoryLabel: "Dangerous Goods and Spills",
      unit: "1L / 10-Pack Carton",
      priceAUD: 62.40,
      stockStatus: "In Stock · Derrimut Hub",
      promoTag: "One-Day Metro"
    },
    {
      sku: "HH-PE-3020",
      name: "Clinical Waste & Sharps Containment Bin 20L",
      category: "pharmaceutical-essentials",
      categoryLabel: "Pharmaceutical Essentials",
      unit: "Pack of 4 Bins",
      priceAUD: 118.00,
      stockStatus: "In Stock · Derrimut Hub",
      promoTag: "Member Discount"
    },
    {
      sku: "HH-PE-4050",
      name: "Pharmaceutical Waste & GMO Disposal Pails",
      category: "pharmaceutical-essentials",
      categoryLabel: "Pharmaceutical Essentials",
      unit: "Carton of 6 Units",
      priceAUD: 142.00,
      stockStatus: "In Stock · Derrimut Hub",
      promoTag: null
    },
    {
      sku: "HH-PPE-7710",
      name: "Ultra Fresh Powder-Free Vinyl Examination Gloves",
      category: "ppe",
      categoryLabel: "Personal Protective Equipment (PPE)",
      unit: "Carton of 10 x 100 Gloves",
      priceAUD: 84.00,
      stockStatus: "In Stock · Derrimut Hub",
      promoTag: "One-Day Metro"
    },
    {
      sku: "HH-PPE-2290",
      name: "Bastion Heavy Duty Surface & Hand Wipes",
      category: "ppe",
      categoryLabel: "Personal Protective Equipment (PPE)",
      unit: "Tub of 90 Wipes (x6)",
      priceAUD: 96.00,
      stockStatus: "In Stock · Derrimut Hub",
      promoTag: null
    },
    {
      sku: "HH-KE-3310",
      name: "Commercial Breakroom Foil & Cling Wrap Dispenser",
      category: "kitchen-essentials",
      categoryLabel: "Kitchen and Essentials",
      unit: "Carton of 6 Rolls",
      priceAUD: 68.50,
      stockStatus: "In Stock · Derrimut Hub",
      promoTag: null
    },
    {
      sku: "HH-KE-3380",
      name: "Food-Grade Microfibre Colour-Coded Cloths",
      category: "kitchen-essentials",
      categoryLabel: "Kitchen and Essentials",
      unit: "Pack of 50 Cloths",
      priceAUD: 44.00,
      stockStatus: "In Stock · Derrimut Hub",
      promoTag: "Member Discount"
    },
    {
      sku: "HH-ST-8040",
      name: "A4 80gsm FSC Workplace Copy Paper (5-Ream Box)",
      category: "stationery",
      categoryLabel: "Stationery",
      unit: "Box of 2,500 Sheets",
      priceAUD: 39.50,
      stockStatus: "In Stock · Derrimut Hub",
      promoTag: null
    },
    {
      sku: "HH-ST-8120",
      name: "Thermal Warehouse Dispatch Labels 100x150mm",
      category: "stationery",
      categoryLabel: "Stationery",
      unit: "Carton of 12 Rolls",
      priceAUD: 108.00,
      stockStatus: "In Stock · Derrimut Hub",
      promoTag: "One-Day Metro"
    }
  ]
};
