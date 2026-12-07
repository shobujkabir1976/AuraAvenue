import { HeroSlide, Product, ProductVariant, OrderRecord } from "../types/store";

export type { HeroSlide };
export const PRODUCT_SHOWCASE_VIDEO_URL = "/videos/aura-avenue-showcase.mp4";
export const HERO_IMAGE = "/src/assets/images/hero_elegance_blush_1796455913114.jpg";

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "blush-signature",
    src: "/src/assets/images/hero_elegance_blush_1796455913114.jpg",
    alt: "ÁURA AVENUE signature maroon handbag, crystal parfum, pearl jewelry, and blush silk drapery",
    captionEn: "Signature Rose & Maroon Capsule",
    captionBn: "সিগনেচার রোজ ও মেরুন ক্যাপসুল",
  },
  {
    id: "silk-couture",
    src: "/src/assets/images/hero_slide_silk_couture_1796456776861.jpg",
    alt: "Blush mulberry silk dress and handloom ivory-gold zari Jamdani drape with pearl jewelry",
    captionEn: "Mulberry Silk & Zari Handloom Edit",
    captionBn: "মালবেরি সিল্ক ও জরি জামদানি কালেকশন",
  },
  {
    id: "parfum-ritual",
    src: "/src/assets/images/hero_slide_parfum_ritual_1796456775703.jpg",
    alt: "Crystal extrait de parfum bottle, botanical serum, and velvet ribbon gift box on travertine stone",
    captionEn: "Extrait de Parfum & Velvet Gift Suite",
    captionBn: "এক্সট্রাইট পারফিউম ও ভেলভেট গিফট কালেকশন",
  },
  {
    id: "atelier-accessories",
    src: "/src/assets/images/hero_slide_atelier_accessories_1796456776623.jpg",
    alt: "Deep maroon calfskin handbag, champagne automatic watch, and gold eyewear on blush linen",
    captionEn: "Archival Leather & Geneva Horology",
    captionBn: "আর্কাইভাল লেদার ও অটোমেটিক টাইমপিস",
  },
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: "aura-chrono-01",
    name: "Calibre 04 Automatic Chronograph",
    nameBn: "ক্যালিবার ০৪ অটোমেটিক ক্রোনোগ্রাফ",
    atelier: "Maison Vesper · Geneva",
    category: "horology",
    priceBdt: 48500,
    compareAtBdt: 54000,
    rating: 4.9,
    reviewCount: 42,
    stock: 7,
    tag: "Limited Run",
    image: "/src/assets/images/product_chronograph_watch_1796441771349.jpg",
    description:
      "Brushed 316L architectural steel case housing a 28,800 vph automatic chronograph movement, domed sapphire crystal, and hand-stitched espresso alligator strap.",
    descriptionBn:
      "ব্রাশড ৩১৬এল স্টিল কেস, ডোমড স্যাফায়ার ক্রিস্টাল এবং হাতে সেলাই করা এস্প্রেসো লেদার স্ট্র্যাপসমৃদ্ধ অটোমেটিক ক্রোনোগ্রাফ ঘড়ি।",
    variants: [
      { id: "champagne-espresso", label: "Champagne / Espresso", swatchHex: "#C9AD7E", image: "/src/assets/images/product_chronograph_watch_1796441771349.jpg", priceDelta: 0 },
      { id: "obsidian-steel", label: "Obsidian / Slate", swatchHex: "#27272A", image: "/src/assets/images/hero_slide_atelier_accessories_1796456776623.jpg", priceDelta: 2500 },
      { id: "rose-maroon", label: "Crimson Rose / Maroon", swatchHex: "#6E1E3F", image: "/src/assets/images/hero_elegance_blush_1796455913114.jpg", priceDelta: 1500 },
      { id: "emerald-dial", label: "Emerald / Gold", swatchHex: "#0F4C3A", image: "/src/assets/images/hero_aura_flagship_1796441771206.jpg", priceDelta: 1800 },
      { id: "ivory-silver", label: "Ivory Pearl / Silver", swatchHex: "#E5DFD5", image: "/src/assets/images/hero_slide_silk_couture_1796456776861.jpg", priceDelta: 0 },
    ],
    specs: [
      { label: "Case Diameter", value: "40.5 mm · 11.2 mm profile" },
      { label: "Movement", value: "Automatic · 48h Power Reserve" },
      { label: "Crystal", value: "Anti-reflective Domed Sapphire" },
      { label: "Water Resistance", value: "100m / 10 ATM" },
    ],
    deliveryNote: "Insured 24h courier in Dhaka · 2-Year Movement Warranty",
    reviews: [
      {
        id: "rev-1",
        author: "Tariq Mahmud",
        city: "Gulshan, Dhaka",
        rating: 5,
        date: "2026-11-18",
        comment: "The champagne sunray dial catches warm light effortlessly. Packaging and authenticity card were immaculate.",
      },
      {
        id: "rev-2",
        author: "Nadia Rahman",
        city: "Banani, Dhaka",
        rating: 5,
        date: "2026-11-04",
        comment: "Purchased as an anniversary gift with COD verification. Arrived within 18 hours.",
      },
    ],
  },
  {
    id: "aura-oud-02",
    name: "Aurum Smoked Oud Extrait 50ml",
    nameBn: "অরাম স্মোকড উদ এক্সট্রাইট ৫০ মি.লি.",
    atelier: "Atelier Santal · Grasse",
    category: "fragrance",
    priceBdt: 14800,
    compareAtBdt: 16500,
    rating: 4.9,
    reviewCount: 68,
    stock: 19,
    tag: "In Stock",
    image: "/src/assets/images/product_oud_fragrance_1796441773490.jpg",
    description:
      "High-concentration 32% extrait de parfum blending aged Assam agarwood, roasted cardamom, warm ambergris, and brushed cedarwood in heavy smoked crystal.",
    descriptionBn:
      "৩২% কনসেনট্রেশনযুক্ত প্রিমিয়াম উদ এক্সট্রাইট পারফিউম—আগারউড, কার্ডামম, অ্যাম্বার ও সিডারউডের সমৃদ্ধ সুবাস।",
    variants: [
      { id: "50ml-extrait", label: "Smoked Amber · 50ml", swatchHex: "#925427", image: "/src/assets/images/product_oud_fragrance_1796441773490.jpg", priceDelta: 0 },
      { id: "crimson-oud", label: "Crimson Velvet · 50ml", swatchHex: "#C2255C", image: "/src/assets/images/hero_elegance_blush_1796455913114.jpg", priceDelta: 1200 },
      { id: "dark-cedar", label: "Dark Cedar · 50ml", swatchHex: "#5C3317", image: "/src/assets/images/hero_slide_parfum_ritual_1796456775703.jpg", priceDelta: 0 },
      { id: "rose-musk", label: "Blush Rose Oud · 50ml", swatchHex: "#D9778D", image: "/src/assets/images/product_botanical_serum_1796441774088.jpg", priceDelta: 900 },
      { id: "100ml-atelier", label: "Royal Gold Flacon · 100ml", swatchHex: "#B8860B", image: "/src/assets/images/hero_aura_flagship_1796441771206.jpg", priceDelta: 9200 },
    ],
    specs: [
      { label: "Top Notes", value: "Black Cardamom, Bergamot Peel" },
      { label: "Heart Notes", value: "Smoked Assam Oud, Saffron" },
      { label: "Base Notes", value: "Amber Resin, Atlas Cedar, Vetiver" },
      { label: "Longevity", value: "12–14 Hours on Skin" },
    ],
    deliveryNote: "Sealed batch-coded flacon · Complimentary 2ml discovery vial included",
    reviews: [
      {
        id: "rev-3",
        author: "Farhan Chowdhury",
        city: "Dhanmondi, Dhaka",
        rating: 5,
        date: "2026-11-22",
        comment: "Deep, refined projection without overwhelming sweetness. The solid brass cap feels weighty and luxurious.",
      },
    ],
  },
  {
    id: "aura-audio-03",
    name: "Eclipse Reference ANC Headphones",
    nameBn: "ইক্লিপস রেফারেন্স এএনসি হেডফোন",
    atelier: "Nordic Acoustics · Copenhagen",
    category: "audio",
    priceBdt: 32900,
    compareAtBdt: 36500,
    rating: 4.8,
    reviewCount: 54,
    stock: 11,
    tag: "In Stock",
    image: "/src/assets/images/product_studio_headphones_1796441771544.jpg",
    description:
      "CNC-machined anodized aluminum wireless headphones with cognac lambskin memory cushions, 40mm beryllium drivers, and studio-grade adaptive noise cancellation.",
    descriptionBn:
      "অ্যানোডাইজড অ্যালুমিনিয়াম ফ্রেম, ল্যাম্বস্কিন ইয়ারকাপ এবং স্টুডিও-গ্রেড অ্যাক্টিভ নয়েজ ক্যান্সেলেশনযুক্ত ওয়্যারলেস হেডফোন।",
    variants: [
      { id: "charcoal-cognac", label: "Charcoal / Cognac", swatchHex: "#8C5230", image: "/src/assets/images/product_studio_headphones_1796441771544.jpg", priceDelta: 0 },
      { id: "obsidian-black", label: "Matte Obsidian", swatchHex: "#18181B", image: "/src/assets/images/hero_aura_flagship_1796441771206.jpg", priceDelta: 0 },
      { id: "burgundy-wine", label: "Burgundy Lambskin", swatchHex: "#6E1E3F", image: "/src/assets/images/hero_slide_atelier_accessories_1796456776623.jpg", priceDelta: 800 },
      { id: "champagne-sand", label: "Champagne Sand", swatchHex: "#DFC9AC", image: "/src/assets/images/hero_slide_silk_couture_1796456776861.jpg", priceDelta: 0 },
      { id: "forest-sage", label: "Nordic Pine Green", swatchHex: "#1E463B", image: "/src/assets/images/hero_slide_parfum_ritual_1796456775703.jpg", priceDelta: 500 },
    ],
    specs: [
      { label: "Drivers", value: "40 mm Beryllium Dynamic" },
      { label: "Battery Life", value: "42 Hours (ANC Active)" },
      { label: "Connectivity", value: "Bluetooth 5.4 · USB-C Lossless" },
      { label: "Materials", value: "Anodized Aluminum & Lambskin" },
    ],
    deliveryNote: "1-Year Official Replacement Warranty · Protective wool travel case included",
    reviews: [
      {
        id: "rev-4",
        author: "Zahin Ahmed",
        city: "Uttara, Dhaka",
        rating: 5,
        date: "2026-11-15",
        comment: "Soundstage is remarkably neutral and the lambskin earpads stay cool even during long flights.",
      },
    ],
  },
  {
    id: "aura-leather-04",
    name: "Archival Calfskin Top-Handle Tote",
    nameBn: "আর্কাইভাল কাফস্কিন টপ-হ্যান্ডেল টোট",
    atelier: "Pelletteria Brera · Milan",
    category: "leather",
    priceBdt: 26400,
    compareAtBdt: 29800,
    rating: 4.9,
    reviewCount: 31,
    stock: 5,
    tag: "Limited Run",
    image: "/src/assets/images/product_leather_tote_1796441772285.jpg",
    description:
      "Structured architectural carryall cut from vegetable-tanned full-grain espresso calfskin, finished with a solid brushed brass clasp and suede-lined laptop compartment.",
    descriptionBn:
      "ভেজিটেবল-ট্যান্ড ফুল-গ্রেইন এস্প্রেসো কাফস্কিন লেদারে তৈরি, ব্রাশড ব্রাস ক্ল্যাস্প ও সুয়েড-লাইনড ল্যাপটপ কম্পার্টমেন্টসহ ব্যাগ।",
    variants: [
      { id: "espresso-brass", label: "Espresso Calfskin", swatchHex: "#4A2E22", image: "/src/assets/images/product_leather_tote_1796441772285.jpg", priceDelta: 0 },
      { id: "maroon-rose", label: "Deep Maroon Rose", swatchHex: "#6E1E3F", image: "/src/assets/images/hero_slide_atelier_accessories_1796456776623.jpg", priceDelta: 600 },
      { id: "onyx-palladium", label: "Onyx Black", swatchHex: "#1C1917", image: "/src/assets/images/hero_elegance_blush_1796455913114.jpg", priceDelta: 1200 },
      { id: "cognac-tan", label: "Saddle Cognac", swatchHex: "#B45309", image: "/src/assets/images/hero_aura_flagship_1796441771206.jpg", priceDelta: 0 },
      { id: "champagne-ivory", label: "Champagne Stone", swatchHex: "#D6CFC2", image: "/src/assets/images/hero_slide_silk_couture_1796456776861.jpg", priceDelta: 800 },
    ],
    specs: [
      { label: "Dimensions", value: "36 × 27 × 14 cm (Fits 14\" Laptop)" },
      { label: "Exterior", value: "Full-Grain Italian Calfskin" },
      { label: "Hardware", value: "Custom Milled Brushed Brass" },
      { label: "Weight", value: "890 g" },
    ],
    deliveryNote: "Delivered in cotton dust bag · Lifetime hardware care",
    reviews: [
      {
        id: "rev-5",
        author: "Samira Kabir",
        city: "Baridhara, Dhaka",
        rating: 5,
        date: "2026-11-10",
        comment: "Holds its structured silhouette perfectly on a conference table. Stitching is museum-grade.",
      },
    ],
  },
  {
    id: "aura-serum-05",
    name: "Luna Botanical Radiance Elixir",
    nameBn: "লুনা বোটানিক্যাল রেডিয়েন্স এলিক্সির",
    atelier: "Laboratoire Botanique · Kyoto",
    category: "fragrance",
    priceBdt: 6850,
    compareAtBdt: 7800,
    rating: 4.8,
    reviewCount: 89,
    stock: 24,
    tag: "In Stock",
    image: "/src/assets/images/product_botanical_serum_1796441774088.jpg",
    description:
      "Cold-pressed camellia seed, triple-weight hyaluronic acid, and bio-fermented rice peptides housed in UV-protective frosted amber glass.",
    descriptionBn:
      "ক্যামেলিয়া সিড, ট্রিপল হায়ালুরোনিক অ্যাসিড ও রাইস পেপটাইড সমৃদ্ধ ফেশিয়াল সিরাম—ফ্রস্টেড অ্যাম্বার গ্লাস বোতলে।",
    variants: [
      { id: "30ml-dropper", label: "Amber Botanical · 30ml", swatchHex: "#B4692B", image: "/src/assets/images/product_botanical_serum_1796441774088.jpg", priceDelta: 0 },
      { id: "rose-camellia", label: "Crimson Camellia · 30ml", swatchHex: "#C2255C", image: "/src/assets/images/hero_slide_parfum_ritual_1796456775703.jpg", priceDelta: 450 },
      { id: "pearl-peptide", label: "Ivory Peptide · 30ml", swatchHex: "#E8DFCA", image: "/src/assets/images/hero_elegance_blush_1796455913114.jpg", priceDelta: 300 },
      { id: "jade-green-tea", label: "Matcha Barrier · 30ml", swatchHex: "#2F6B4F", image: "/src/assets/images/product_oud_fragrance_1796441773490.jpg", priceDelta: 200 },
      { id: "50ml-refill", label: "Amber Reserve · 50ml", swatchHex: "#783F12", image: "/src/assets/images/hero_aura_flagship_1796441771206.jpg", priceDelta: 3400 },
    ],
    specs: [
      { label: "Key Actives", value: "2% Hyaluronic Complex, Bakuchiol" },
      { label: "Formulation", value: "Fragrance-Free · Dermatologist Tested" },
      { label: "Origin", value: "Small-Batch Kyoto Botanicals" },
      { label: "Volume", value: "30 ml / 1.0 fl oz" },
    ],
    deliveryNote: "Temperature-controlled courier · Batch sealed",
    reviews: [
      {
        id: "rev-6",
        author: "Maliha Hossain",
        city: "Nasirabad, Chattogram",
        rating: 5,
        date: "2026-11-26",
        comment: "Absorbs cleanly in humid weather without residue. Noticeable barrier calm within two weeks.",
      },
    ],
  },
  {
    id: "aura-eyewear-06",
    name: "Kyoto Beta-Titanium Optical Frames",
    nameBn: "কিয়োটো বিটা-টাইটানিয়াম আইওয়্যার",
    atelier: "Sabae Optical Works · Fukui",
    category: "leather",
    priceBdt: 18200,
    compareAtBdt: 21000,
    rating: 4.9,
    reviewCount: 27,
    stock: 9,
    tag: "In Stock",
    svgKind: "eyewear",
    description:
      "Featherweight 11-gram Japanese beta-titanium architectural eyewear with anti-reflective mineral sun/blue-light lenses and hand-engraved bridge.",
    descriptionBn:
      "১১ গ্রাম ওজনের জাপানি বিটা-টাইটানিয়াম ফ্রেম, অ্যান্টি-রিফ্লেক্টিভ লেন্স এবং হাতে খোদাইকৃত ব্রিজ।",
    variants: [
      { id: "brushed-gold", label: "Champagne Gold", swatchHex: "#B08D57", image: "/src/assets/images/hero_slide_atelier_accessories_1796456776623.jpg", priceDelta: 0 },
      { id: "pewter-slate", label: "Brushed Pewter", swatchHex: "#52525B", image: "/src/assets/images/hero_aura_flagship_1796441771206.jpg", priceDelta: 0 },
      { id: "rose-titanium", label: "Rose Copper", swatchHex: "#C26D7E", image: "/src/assets/images/hero_elegance_blush_1796455913114.jpg", priceDelta: 600 },
      { id: "obsidian-ink", label: "Obsidian Matte", swatchHex: "#18181B", image: "/src/assets/images/product_chronograph_watch_1796441771349.jpg", priceDelta: 0 },
      { id: "tortoise-amber", label: "Amber Tortoise", swatchHex: "#7C4A26", image: "/src/assets/images/product_leather_tote_1796441772285.jpg", priceDelta: 900 },
    ],
    specs: [
      { label: "Frame Material", value: "Japanese Beta-Titanium (11g)" },
      { label: "Bridge / Temple", value: "48 □ 21 — 145 mm" },
      { label: "Lens Coating", value: "AR + 100% UVA/UVB Filter" },
      { label: "Case", value: "Saddle Leather Hard Case" },
    ],
    deliveryNote: "Complimentary optical adjustment voucher included",
    reviews: [
      {
        id: "rev-7",
        author: "Rashedul Islam",
        city: "Bashundhara, Dhaka",
        rating: 5,
        date: "2026-11-08",
        comment: "Weightless on the bridge even after 10 hours at the desk.",
      },
    ],
  },
  {
    id: "aura-carafe-07",
    name: "Travertine & Borosilicate Pour-Over Set",
    nameBn: "ট্র্যাভার্টিন ও গ্লাস পোর-ওভার কফি সেট",
    atelier: "Kinto Studio · Tokyo",
    category: "living",
    priceBdt: 8900,
    rating: 4.8,
    reviewCount: 38,
    stock: 14,
    tag: "In Stock",
    svgKind: "carafe",
    description:
      "Mouth-blown heat-resistant borosilicate carafe paired with a solid honed travertine collar and precision stainless micro-mesh dripper.",
    descriptionBn:
      "হাতে তৈরি হিট-রেজিস্ট্যান্ট বোরোসিলিকেট গ্লাস ক্যারাফে, ট্র্যাভার্টিন কলার এবং মাইক্রো-মেশ ড্রিপার।",
    variants: [
      { id: "smoked-600ml", label: "Smoked Amber", swatchHex: "#9A6B42", image: "/src/assets/images/hero_slide_parfum_ritual_1796456775703.jpg", priceDelta: 0 },
      { id: "clear-600ml", label: "Clear Crystal", swatchHex: "#D6D3D1", image: "/src/assets/images/hero_aura_flagship_1796441771206.jpg", priceDelta: 0 },
      { id: "blush-quartz", label: "Blush Rose Quartz", swatchHex: "#E8A6BA", image: "/src/assets/images/hero_elegance_blush_1796455913114.jpg", priceDelta: 400 },
      { id: "charcoal-tint", label: "Charcoal Smoked", swatchHex: "#3F3F46", image: "/src/assets/images/product_oud_fragrance_1796441773490.jpg", priceDelta: 300 },
      { id: "olive-sage", label: "Kyoto Sage Tint", swatchHex: "#587259", image: "/src/assets/images/product_botanical_serum_1796441774088.jpg", priceDelta: 400 },
    ],
    specs: [
      { label: "Capacity", value: "600 ml (4 Cups)" },
      { label: "Glassware", value: "Laboratory Borosilicate (120°C rated)" },
      { label: "Collar", value: "Natural Honed Travertine" },
      { label: "Filter", value: "Reusable Etched Stainless Mesh" },
    ],
    deliveryNote: "Foam-cradled protective packaging · Breakage replacement guarantee",
    reviews: [
      {
        id: "rev-8",
        author: "Tanjim Kabir",
        city: "Zindabazar, Sylhet",
        rating: 5,
        date: "2026-11-19",
        comment: "Turns morning single-origin brewing into a ritual. Zero dripping from the spout.",
      },
    ],
  },
  {
    id: "aura-cashmere-08",
    name: "Inner Mongolian Grade-A Cashmere Wrap",
    nameBn: "গ্রেড-এ পিওর ক্যাশমিয়ার র‍্যাপ",
    atelier: "Loom & Reed · Como",
    category: "living",
    priceBdt: 15600,
    compareAtBdt: 18000,
    rating: 4.9,
    reviewCount: 19,
    stock: 6,
    tag: "Limited Run",
    svgKind: "cashmere",
    description:
      "2-ply 100% combed Grade-A cashmere woven on heritage shuttle looms for weightless winter warmth and fluid drape.",
    descriptionBn:
      "১০০% গ্রেড-এ কম্বড ক্যাশমিয়ারে বোনা হালকা ও আরামদায়ক শীতের শাল ও র‍্যাপ।",
    variants: [
      { id: "oatmeal-sand", label: "Oatmeal Travertine", swatchHex: "#D6CFC2", image: "/src/assets/images/hero_slide_silk_couture_1796456776861.jpg", priceDelta: 0 },
      { id: "charcoal-ash", label: "Deep Charcoal", swatchHex: "#3F3F46", image: "/src/assets/images/product_linen_midi_dress_1796442793239.jpg", priceDelta: 0 },
      { id: "crimson-rose", label: "Crimson Rose", swatchHex: "#C2255C", image: "/src/assets/images/hero_elegance_blush_1796455913114.jpg", priceDelta: 500 },
      { id: "deep-maroon", label: "Deep Maroon", swatchHex: "#6E1E3F", image: "/src/assets/images/product_jamdani_heritage_attire_1796442794376.jpg", priceDelta: 500 },
      { id: "blush-pink", label: "Blush Pink", swatchHex: "#F2B8CC", image: "/src/assets/images/product_silk_evening_dress_1796442793678.jpg", priceDelta: 0 },
    ],
    specs: [
      { label: "Composition", value: "100% Grade-A Cashmere (15.5 micron)" },
      { label: "Dimensions", value: "200 × 70 cm" },
      { label: "Weave", value: "2-Ply Heritage Shuttle Loom" },
      { label: "Care", value: "Cedar Storage Pouch Included" },
    ],
    deliveryNote: "Gift-boxed with cedar block · 7-day untouched return",
    reviews: [
      {
        id: "rev-9",
        author: "Farzana Yasmin",
        city: "Lalmatia, Dhaka",
        rating: 5,
        date: "2026-11-28",
        comment: "Unbelievably soft against the skin without shedding.",
      },
    ],
  },
  {
    id: "aura-clock-09",
    name: "Monolith Anodized Desk Timepiece",
    nameBn: "মনোলিথ অ্যানোডাইজড ডেস্ক ঘড়ি",
    atelier: "Braun & Braun Atelier · Frankfurt",
    category: "horology",
    priceBdt: 12400,
    rating: 4.7,
    reviewCount: 23,
    stock: 12,
    tag: "In Stock",
    svgKind: "deskclock",
    description:
      "Silent sweeping quartz desk timepiece milled from a solid block of bead-blasted aluminum with brass baton indices.",
    descriptionBn:
      "সলিড অ্যালুমিনিয়াম ব্লক থেকে তৈরি নিঃশব্দ সুইপিং ডেস্ক ঘড়ি ও ব্রাস ইনডেক্স।",
    variants: [
      { id: "obsidian-brass", label: "Obsidian / Brass", swatchHex: "#27272A", image: "/src/assets/images/product_chronograph_watch_1796441771349.jpg", priceDelta: 0 },
      { id: "champagne-silver", label: "Champagne Silver", swatchHex: "#A8A29E", image: "/src/assets/images/hero_aura_flagship_1796441771206.jpg", priceDelta: 0 },
      { id: "burgundy-anodized", label: "Deep Maroon", swatchHex: "#6E1E3F", image: "/src/assets/images/hero_slide_atelier_accessories_1796456776623.jpg", priceDelta: 400 },
      { id: "rose-champagne", label: "Rose Bronze", swatchHex: "#B76E79", image: "/src/assets/images/hero_elegance_blush_1796455913114.jpg", priceDelta: 400 },
      { id: "forest-slate", label: "British Racing Green", swatchHex: "#1B4332", image: "/src/assets/images/product_studio_headphones_1796441771544.jpg", priceDelta: 300 },
    ],
    specs: [
      { label: "Chassis", value: "CNC Bead-Blasted Aluminum" },
      { label: "Movement", value: "Zero-Tick Sweep Quartz" },
      { label: "Dimensions", value: "95 × 95 × 42 mm" },
      { label: "Weight", value: "440 g" },
    ],
    deliveryNote: "Includes AA lithium cell · 2-Year Desk Warranty",
    reviews: [
      {
        id: "rev-10",
        author: "Arifuzzaman Khan",
        city: "Motijheel, Dhaka",
        rating: 5,
        date: "2026-11-12",
        comment: "Anchors my study desk cleanly. Completely silent sweep.",
      },
    ],
  },
  {
    id: "aura-dress-10",
    name: "Champagne Draped Mulberry Silk Gown",
    nameBn: "শ্যাম্পেইন ড্রেপড মালবেরি সিল্ক গাউন",
    atelier: "Atelier Lumière · Paris",
    category: "apparel",
    priceBdt: 24500,
    compareAtBdt: 28000,
    rating: 4.9,
    reviewCount: 34,
    stock: 6,
    tag: "Limited Run",
    image: "/src/assets/images/product_silk_evening_dress_1796442793678.jpg",
    description:
      "Bias-cut 22-momme 100% mulberry silk satin evening dress featuring sculpted asymmetric cowl draping and French-seamed interior lining.",
    descriptionBn:
      "১০০% মালবেরি সিল্ক সাটিনে তৈরি বায়াস-কাট ইভিনিং গাউন—আর্কিটেকচারাল কাউল ড্রেপিং ও ফ্রেঞ্চ-সিমড লাইনিংসহ।",
    variants: [
      { id: "champagne-silk", label: "Champagne Silk", swatchHex: "#DFC9AC", image: "/src/assets/images/product_silk_evening_dress_1796442793678.jpg", priceDelta: 0 },
      { id: "crimson-rose", label: "Crimson Rose", swatchHex: "#C2255C", image: "/src/assets/images/hero_slide_silk_couture_1796456776861.jpg", priceDelta: 0 },
      { id: "deep-maroon", label: "Deep Maroon", swatchHex: "#6E1E3F", image: "/src/assets/images/hero_elegance_blush_1796455913114.jpg", priceDelta: 0 },
      { id: "blush-petal", label: "Blush Petal", swatchHex: "#F3B6CA", image: "/src/assets/images/product_jamdani_heritage_attire_1796442794376.jpg", priceDelta: 0 },
      { id: "emerald-noir", label: "Midnight Emerald", swatchHex: "#0F4C3A", image: "/src/assets/images/product_linen_midi_dress_1796442793239.jpg", priceDelta: 800 },
    ],
    specs: [
      { label: "Fabric", value: "22-Momme 100% Mulberry Silk" },
      { label: "Silhouette", value: "Bias-Cut Asymmetric Draped Gown" },
      { label: "Finish", value: "Hand-Rolled Hem & Silk Habotai Lining" },
      { label: "Care", value: "Specialist Dry Clean Only" },
    ],
    deliveryNote: "Delivered in breathable garment cover · Complimentary Dhaka fitting alteration",
    reviews: [
      {
        id: "rev-11",
        author: "Tasnim Zaman",
        city: "Gulshan 1, Dhaka",
        rating: 5,
        date: "2026-11-29",
        comment: "The fluid silk drape photographs beautifully and feels weightless for evening receptions.",
      },
    ],
  },
  {
    id: "aura-dress-11",
    name: "Handloom Zari Muslin Jamdani Ensemble",
    nameBn: "হ্যান্ডলুম জরি মসলিন জামদানি কালেকশন",
    atelier: "Sonargaon Loom Collective · Dhaka",
    category: "apparel",
    priceBdt: 29800,
    compareAtBdt: 34000,
    rating: 5.0,
    reviewCount: 47,
    stock: 4,
    tag: "Limited Run",
    image: "/src/assets/images/product_jamdani_heritage_attire_1796442794376.jpg",
    description:
      "80-count hand-spun muslin and raw silk heritage Jamdani ensemble hand-loomed over six weeks with burnished gold zari floral motifs.",
    descriptionBn:
      "৮০-কাউন্ট হাতে কাটা মসলিন ও র-সিল্কের ঐতিহ্যবাহী জামদানি—বার্নিশড গোল্ড জরি মোটিফসহ ছয় সপ্তাহে হাতে বোনা।",
    variants: [
      { id: "ivory-gold-std", label: "Ivory & Gold Zari", swatchHex: "#E8DFCA", image: "/src/assets/images/product_jamdani_heritage_attire_1796442794376.jpg", priceDelta: 0 },
      { id: "crimson-jamdani", label: "Royal Crimson Zari", swatchHex: "#A81D4E", image: "/src/assets/images/hero_slide_silk_couture_1796456776861.jpg", priceDelta: 1500 },
      { id: "maroon-heritage", label: "Deep Maroon Zari", swatchHex: "#6E1E3F", image: "/src/assets/images/hero_elegance_blush_1796455913114.jpg", priceDelta: 1500 },
      { id: "blush-muslin", label: "Blush Rose Muslin", swatchHex: "#EFA8C1", image: "/src/assets/images/product_silk_evening_dress_1796442793678.jpg", priceDelta: 1200 },
      { id: "emerald-zari", label: "Emerald & Antique Gold", swatchHex: "#0D5C4B", image: "/src/assets/images/product_linen_midi_dress_1796442793239.jpg", priceDelta: 3200 },
    ],
    specs: [
      { label: "Weave", value: "Authentic 80-Count Handloom Jamdani" },
      { label: "Warp / Weft", value: "Fine Muslin Cotton & Mulberry Silk" },
      { label: "Artisanship", value: "42 Days · Master Weaver Certified" },
      { label: "Presentation", value: "Cedar-Lined Heirloom Keepsake Box" },
    ],
    deliveryNote: "GI-verified handloom seal included · Insured 24h Dhaka courier",
    reviews: [
      {
        id: "rev-12",
        author: "Meherunnisa Rahman",
        city: "Dhanmondi, Dhaka",
        rating: 5,
        date: "2026-12-01",
        comment: "The zari sheen is understated and regal—completely free of harsh synthetic glitter.",
      },
    ],
  },
  {
    id: "aura-dress-12",
    name: "Tailored Espresso Linen-Silk Midi Dress",
    nameBn: "টেইলর্ড এস্প্রেসো লিনেন-সিল্ক মিডি ড্রেস",
    atelier: "Studio Verrier · Antwerp",
    category: "apparel",
    priceBdt: 11800,
    compareAtBdt: 13500,
    rating: 4.8,
    reviewCount: 29,
    stock: 15,
    tag: "In Stock",
    image: "/src/assets/images/product_linen_midi_dress_1796442793239.jpg",
    description:
      "Breathable Belgian flax linen blended with 30% mulberry silk in deep espresso, tailored with a detachable waist tie and concealed side pockets.",
    descriptionBn:
      "বেলজিয়ান ফ্ল্যাক্স লিনেন ও ৩০% মালবেরি সিল্ক ব্লেন্ডে তৈরি এস্প্রেসো মিডি ড্রেস—ওয়েস্ট বেল্ট ও সাইড পকেটসহ।",
    variants: [
      { id: "espresso-linen", label: "Deep Espresso", swatchHex: "#4A352A", image: "/src/assets/images/product_linen_midi_dress_1796442793239.jpg", priceDelta: 0 },
      { id: "rose-plum", label: "Crimson Plum", swatchHex: "#9E2A5B", image: "/src/assets/images/hero_elegance_blush_1796455913114.jpg", priceDelta: 0 },
      { id: "blush-oat", label: "Blush Oatmeal", swatchHex: "#E6C7D0", image: "/src/assets/images/hero_slide_silk_couture_1796456776861.jpg", priceDelta: 0 },
      { id: "olive-linen", label: "Sage Olive", swatchHex: "#556B52", image: "/src/assets/images/product_silk_evening_dress_1796442793678.jpg", priceDelta: 0 },
      { id: "charcoal-slate", label: "Midnight Onyx", swatchHex: "#27272A", image: "/src/assets/images/product_jamdani_heritage_attire_1796442794376.jpg", priceDelta: 0 },
    ],
    specs: [
      { label: "Composition", value: "70% Belgian Linen · 30% Mulberry Silk" },
      { label: "Length", value: "118 cm (Midi)" },
      { label: "Details", value: "Concealed Pockets & Self-Tie Sash" },
      { label: "Climate Fit", value: "Engineered for Warm Humid Weather" },
    ],
    deliveryNote: "7-day size exchange at doorstep · Cash on Delivery eligible",
    reviews: [
      {
        id: "rev-13",
        author: "Anika Tabassum",
        city: "Banani, Dhaka",
        rating: 5,
        date: "2026-11-24",
        comment: "Ideal weight for Dhaka afternoons—holds structure without creasing easily.",
      },
    ],
  },
];

export const INITIAL_ORDERS: OrderRecord[] = [
  {
    id: "AA-1041",
    createdAt: "2026-12-03T14:20:00Z",
    status: "Dispatched",
    customerName: "Tariq Mahmud",
    phone: "+880 1711-004821",
    city: "Dhaka Metro",
    address: "House 18, Road 71, Gulshan 2",
    postalCode: "1212",
    paymentMethod: "COD",
    subtotalBdt: 14800,
    shippingBdt: 0,
    discountBdt: 0,
    totalBdt: 14800,
    items: [
      {
        productId: "aura-oud-02",
        name: "Aurum Smoked Oud Extrait 50ml",
        variantLabel: "50 ml Extrait",
        quantity: 1,
        unitPriceBdt: 14800,
      },
    ],
  },
];

export const DEFAULT_FIVE_COLORS: ProductVariant[] = [
  {
    id: "color-crimson-rose",
    label: "Crimson Rose",
    swatchHex: "#C2255C",
    image: "/src/assets/images/hero_slide_silk_couture_1796456776861.jpg",
    priceDelta: 0,
  },
  {
    id: "color-deep-maroon",
    label: "Deep Maroon",
    swatchHex: "#6E1E3F",
    image: "/src/assets/images/hero_elegance_blush_1796455913114.jpg",
    priceDelta: 0,
  },
  {
    id: "color-champagne-gold",
    label: "Champagne Gold",
    swatchHex: "#DFC9AC",
    image: "/src/assets/images/product_silk_evening_dress_1796442793678.jpg",
    priceDelta: 0,
  },
  {
    id: "color-blush-pink",
    label: "Blush Petal",
    swatchHex: "#F3B6CA",
    image: "/src/assets/images/product_jamdani_heritage_attire_1796442794376.jpg",
    priceDelta: 0,
  },
  {
    id: "color-midnight-onyx",
    label: "Midnight Onyx",
    swatchHex: "#27272A",
    image: "/src/assets/images/product_linen_midi_dress_1796442793239.jpg",
    priceDelta: 0,
  },
];

export function ensureFiveColorVariants(product: Product): Product {
  const catalogMatch = INITIAL_PRODUCTS.find((p) => p.id === product.id);
  const donorPool = catalogMatch?.variants ?? DEFAULT_FIVE_COLORS;
  const existing = Array.isArray(product.variants) ? product.variants : [];

  // Preserve custom images already uploaded/set; backfill only missing image slots
  const hydratedExisting: ProductVariant[] = existing.map((v, idx) => {
    const matchedDonor =
      donorPool.find(
        (d) =>
          d.id === v.id ||
          d.label.toLowerCase() === (v.label || "").toLowerCase()
      ) ?? donorPool[idx % donorPool.length];
    return {
      ...v,
      swatchHex: v.swatchHex || matchedDonor?.swatchHex || "#C2255C",
      image:
        v.image && v.image.trim().length > 0
          ? v.image
          : matchedDonor?.image ||
            (idx === 0 ? product.image : undefined) ||
            DEFAULT_FIVE_COLORS[idx % DEFAULT_FIVE_COLORS.length].image,
    };
  });

  if (hydratedExisting.length >= 5) {
    return {
      ...product,
      variants: hydratedExisting,
    };
  }

  const nextVariants: ProductVariant[] = [...hydratedExisting];
  const seenLabels = new Set(nextVariants.map((v) => v.label.toLowerCase()));

  for (const candidate of [...donorPool, ...DEFAULT_FIVE_COLORS]) {
    if (nextVariants.length >= 5) break;
    if (!seenLabels.has(candidate.label.toLowerCase())) {
      nextVariants.push({
        ...candidate,
        id: `${candidate.id}-${nextVariants.length + 1}`,
      });
      seenLabels.add(candidate.label.toLowerCase());
    }
  }

  let idx = 0;
  while (nextVariants.length < 5) {
    const fallback = DEFAULT_FIVE_COLORS[idx % DEFAULT_FIVE_COLORS.length];
    nextVariants.push({
      id: `color-${idx + 1}-${Date.now().toString(36)}`,
      label: `${fallback.label} ${idx + 1}`,
      swatchHex: fallback.swatchHex,
      image: fallback.image,
      priceDelta: 0,
    });
    idx++;
  }

  return {
    ...product,
    variants: nextVariants,
  };
}

export function normalizeProductList(list: Product[]): Product[] {
  return list.map(ensureFiveColorVariants);
}

export function formatBdt(amount: number): string {
  return `৳ ${amount.toLocaleString("en-BD")}`;
}
