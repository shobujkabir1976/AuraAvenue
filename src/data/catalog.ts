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
    category: "electronics",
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
      { id: "obsidian-black", label: "Matte Obsidian", swatchHex: "#18181B", image: "/src/assets/images/product_4k_studio_webcam_1796800341111.jpg", priceDelta: 0 },
      { id: "burgundy-wine", label: "Crimson Studio", swatchHex: "#6E1E3F", image: "/src/assets/images/product_gan_charger_dock_1796800341259.jpg", priceDelta: 800 },
      { id: "champagne-sand", label: "Champagne Aluminum", swatchHex: "#DFC9AC", image: "/src/assets/images/electronics_computer_accessories_1796796830408.jpg", priceDelta: 0 },
      { id: "arctic-silver", label: "Arctic Silver", swatchHex: "#D4D4D8", image: "/src/assets/images/product_laptop_stand_setup_1796800341583.jpg", priceDelta: 500 },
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
    category: "skincare",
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
    category: "apparel",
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
    category: "electronics",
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
      { id: "champagne-silver", label: "Champagne Silver", swatchHex: "#A8A29E", image: "/src/assets/images/electronics_computer_accessories_1796796830408.jpg", priceDelta: 0 },
      { id: "burgundy-anodized", label: "Crimson Anodized", swatchHex: "#6E1E3F", image: "/src/assets/images/product_gan_charger_dock_1796800341259.jpg", priceDelta: 400 },
      { id: "brushed-gold", label: "Brushed Gold Desk", swatchHex: "#B08D57", image: "/src/assets/images/product_4k_studio_webcam_1796800341111.jpg", priceDelta: 400 },
      { id: "graphite-slate", label: "Space Graphite", swatchHex: "#3F3F46", image: "/src/assets/images/product_studio_headphones_1796441771544.jpg", priceDelta: 300 },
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
  {
    id: "aura-makeup-13",
    name: "Velvet Rose & Gold Couture Makeup Coffret",
    nameBn: "ভেলভেট রোজ ও গোল্ড মেকআপ কালেকশন",
    atelier: "Maison Lumière · Paris",
    category: "makeup",
    priceBdt: 7900,
    compareAtBdt: 9200,
    rating: 4.9,
    reviewCount: 64,
    stock: 18,
    tag: "In Stock",
    image: "/src/assets/images/makeup_cosmetics_collection_1796796817247.jpg",
    description:
      "Curated Parisian beauty ensemble featuring a satin matte crimson lip bullet, 9-pan rosewood eyeshadow palette, luminous silk tint, and pressed pearl compact.",
    descriptionBn:
      "ভেলভেট ক্রিমসন লিপস্টিক, ৯-শেড রোজউড আইশ্যাডো প্যালেট, সিল্ক ফাউন্ডেশন ও পাউডার কমপ্যাক্টসহ প্রিমিয়াম মেকআপ সেট।",
    variants: [
      { id: "velvet-crimson", label: "Velvet Crimson", swatchHex: "#C81D5E", image: "/src/assets/images/makeup_cosmetics_collection_1796796817247.jpg", priceDelta: 0 },
      { id: "rose-champagne", label: "Champagne Rose", swatchHex: "#DFB256", image: "/src/assets/images/hero_slide_parfum_ritual_1796456775703.jpg", priceDelta: 300 },
      { id: "blush-petal", label: "Blush Petal", swatchHex: "#F2B8CC", image: "/src/assets/images/hero_elegance_blush_1796455913114.jpg", priceDelta: 0 },
      { id: "berry-maroon", label: "Deep Berry Maroon", swatchHex: "#5C0A2B", image: "/src/assets/images/product_botanical_serum_1796441774088.jpg", priceDelta: 400 },
      { id: "satin-nude", label: "Silk Honey Nude", swatchHex: "#D6B094", image: "/src/assets/images/hero_slide_silk_couture_1796456776861.jpg", priceDelta: 0 },
    ],
    specs: [
      { label: "Contents", value: "Lipstick, 9-Pan Palette, Silk Tint & Compact" },
      { label: "Finish", value: "Velvet Matte & Soft-Focus Luminous" },
      { label: "Formulation", value: "Paraben-Free · Dermatologist Tested" },
      { label: "Origin", value: "Made in France · Batch Sealed" },
    ],
    deliveryNote: "Tamper-sealed luxury vanity box · 24h Dhaka courier",
    reviews: [
      {
        id: "rev-14",
        author: "Nusrat Jahan",
        city: "Gulshan 2, Dhaka",
        rating: 5,
        date: "2026-12-02",
        comment: "Rich pigment payoff with zero fallout—the velvet lipstick lasts all evening.",
      },
    ],
  },
  {
    id: "aura-tech-14",
    name: "Anodized Wireless Keyboard, Mouse & USB-C Hub",
    nameBn: "অ্যালুমিনিয়াম ওয়্যারলেস কীবোর্ড ও কম্পিউটার কিট",
    atelier: "Nordic Workstation Lab · Copenhagen",
    category: "electronics",
    priceBdt: 16500,
    compareAtBdt: 18900,
    rating: 4.9,
    reviewCount: 41,
    stock: 13,
    tag: "In Stock",
    image: "/src/assets/images/electronics_computer_accessories_1796796830408.jpg",
    description:
      "CNC-machined champagne aluminum wireless mechanical keyboard paired with an ergonomic silent mouse and 6-in-1 braided USB-C 4K workstation dock.",
    descriptionBn:
      "সিএনসি অ্যালুমিনিয়াম ওয়্যারলেস মেকানিক্যাল কীবোর্ড, সাইলেন্ট মাউস এবং ৬-ইন-১ ইউএসবি-সি হাবসহ কমপ্লিট কম্পিউটার এক্সেসরিজ সেট।",
    variants: [
      { id: "champagne-gold", label: "Champagne Aluminum", swatchHex: "#DFB256", image: "/src/assets/images/electronics_computer_accessories_1796796830408.jpg", priceDelta: 0 },
      { id: "obsidian-pro", label: "Obsidian Matte", swatchHex: "#27272A", image: "/src/assets/images/product_4k_studio_webcam_1796800341111.jpg", priceDelta: 500 },
      { id: "silver-frost", label: "Arctic Silver", swatchHex: "#D4D4D8", image: "/src/assets/images/product_laptop_stand_setup_1796800341583.jpg", priceDelta: 0 },
      { id: "graphite-mouse", label: "Graphite Pro Kit", swatchHex: "#52525B", image: "/src/assets/images/product_ergonomic_mouse_ssd_1796800340657.jpg", priceDelta: 600 },
      { id: "deep-maroon", label: "Crimson Edition", swatchHex: "#9E2A5B", image: "/src/assets/images/product_gan_charger_dock_1796800341259.jpg", priceDelta: 700 },
    ],
    specs: [
      { label: "Connectivity", value: "Tri-Mode Bluetooth 5.3 · 2.4GHz · USB-C" },
      { label: "Compatibility", value: "macOS, Windows, iPadOS & Linux" },
      { label: "Hub Ports", value: "HDMI 4K60, 100W PD, USB 3.2, SD/TF" },
      { label: "Warranty", value: "1-Year Official Replacement Warranty" },
    ],
    deliveryNote: "Foam-cushioned courier box · COD inspection at doorstep",
    reviews: [
      {
        id: "rev-15",
        author: "Imran Hossain",
        city: "Banani, Dhaka",
        rating: 5,
        date: "2026-12-04",
        comment: "Solid aluminum weight and buttery tactile keystrokes—transformed my MacBook desk setup.",
      },
    ],
  },
  {
    id: "aura-tech-15",
    name: "Ergonomic Vertical Mouse & 2TB USB4 NVMe SSD",
    nameBn: "আর্গোনমিক ওয়্যারলেস মাউস ও ২টিবি পোর্টেবল এসএসডি",
    atelier: "Nordic Workstation Lab · Copenhagen",
    category: "electronics",
    priceBdt: 18900,
    compareAtBdt: 21500,
    rating: 4.9,
    reviewCount: 28,
    stock: 9,
    tag: "In Stock",
    image: "/src/assets/images/product_ergonomic_mouse_ssd_1796800340657.jpg",
    description:
      "Champagne-anodized vertical precision mouse featuring an 8,000 DPI glass-tracking laser sensor paired with a CNC-milled 2TB USB4 portable NVMe SSD (3,200 MB/s read).",
    descriptionBn:
      "৮,০০০ ডিপিআই লেজার সেন্সরযুক্ত শ্যাম্পেইন আর্গোনমিক ওয়্যারলেস মাউস ও ৩,২০০ এমবি/সেকেন্ড গতির সিএনসি ২টিবি পোর্টেবল এনভিএমই এসএসডি।",
    variants: [
      { id: "champagne-graphite", label: "Champagne & Graphite", swatchHex: "#C9AD7E", image: "/src/assets/images/product_ergonomic_mouse_ssd_1796800340657.jpg", priceDelta: 0 },
      { id: "obsidian-slate", label: "Obsidian Matte", swatchHex: "#27272A", image: "/src/assets/images/electronics_computer_accessories_1796796830408.jpg", priceDelta: 0 },
      { id: "crimson-gold", label: "Crimson / Gold Accent", swatchHex: "#C2255C", image: "/src/assets/images/product_gan_charger_dock_1796800341259.jpg", priceDelta: 600 },
      { id: "arctic-silver", label: "Arctic Silver 2TB", swatchHex: "#D4D4D8", image: "/src/assets/images/product_laptop_stand_setup_1796800341583.jpg", priceDelta: 500 },
      { id: "brass-studio", label: "Brushed Brass 4TB", swatchHex: "#B08D57", image: "/src/assets/images/product_4k_studio_webcam_1796800341111.jpg", priceDelta: 9500 },
    ],
    specs: [
      { label: "NVMe Throughput", value: "3,200 MB/s Read · USB4 / Thunderbolt 4" },
      { label: "Mouse Sensor", value: "8,000 DPI Darkfield Glass Tracking" },
      { label: "Protection", value: "IP68 Aluminum Thermal Core · 3m Drop" },
      { label: "Battery", value: "70-Day Charge · 1-Min Quick Top-Up" },
    ],
    deliveryNote: "Shock-sealed retail pack · 2-Year Official Replacement Warranty",
    reviews: [
      {
        id: "rev-16",
        author: "Sajidul Karim",
        city: "Dhanmondi, Dhaka",
        rating: 5,
        date: "2026-12-05",
        comment: "Zero wrist fatigue during 8-hour editing sessions, and 4K ProRes transfers fly over the braided USB4 cable.",
      },
    ],
  },
  {
    id: "aura-tech-16",
    name: "140W GaN III Dual USB-C Charger & Braided Cable",
    nameBn: "১৪০ ওয়াট জিএএন ফাস্ট চার্জার ও ম্যাগনেটিক কেবল",
    atelier: "Volta Precision Power · Zurich",
    category: "electronics",
    priceBdt: 7450,
    compareAtBdt: 8500,
    rating: 4.9,
    reviewCount: 53,
    stock: 21,
    tag: "In Stock",
    image: "/src/assets/images/product_gan_charger_dock_1796800341259.jpg",
    description:
      "Pocket-sized Gallium Nitride (GaN III) 140W PD 3.1 power adapter crafted in matte crimson aluminum and brushed gold, bundled with a 240W magnetic braided USB-C cable.",
    descriptionBn:
      "অত্যাধুনিক জিএএন-৩ প্রযুক্তির ১৪০ ওয়াট পিডি ৩.১ ডুয়াল ইউএসবি-সি ফাস্ট চার্জার—ম্যাকবুক প্রো, আইপ্যাড ও ফোন একসাথে চার্জ করতে সক্ষম।",
    variants: [
      { id: "crimson-gold-140w", label: "Crimson & Gold", swatchHex: "#9E2A5B", image: "/src/assets/images/product_gan_charger_dock_1796800341259.jpg", priceDelta: 0 },
      { id: "champagne-pro", label: "Champagne Aluminum", swatchHex: "#DFB256", image: "/src/assets/images/electronics_computer_accessories_1796796830408.jpg", priceDelta: 0 },
      { id: "obsidian-black", label: "Obsidian Stealth", swatchHex: "#18181B", image: "/src/assets/images/product_ergonomic_mouse_ssd_1796800340657.jpg", priceDelta: 0 },
      { id: "silver-160w", label: "Arctic Silver 160W", swatchHex: "#D4D4D8", image: "/src/assets/images/product_laptop_stand_setup_1796800341583.jpg", priceDelta: 1200 },
      { id: "brass-travel", label: "Travel Kit + UK Plug", swatchHex: "#B08D57", image: "/src/assets/images/product_4k_studio_webcam_1796800341111.jpg", priceDelta: 650 },
    ],
    specs: [
      { label: "Total Output", value: "140W Max · Dual USB-C PD 3.1 / PPS" },
      { label: "Thermal Shield", value: "GaN III Active Temperature Guard" },
      { label: "Included Cable", value: "2m Woven Braided 240W E-Marker USB-C" },
      { label: "Compatibility", value: "MacBook Pro 16\", Windows Ultrabooks, Phones" },
    ],
    deliveryNote: "Includes UK 3-Pin & EU travel adapter · 18-Month Warranty",
    reviews: [
      {
        id: "rev-17",
        author: "Mahmudul Hasan",
        city: "Uttara, Dhaka",
        rating: 5,
        date: "2026-12-06",
        comment: "Fast-charges my 16-inch MacBook and iPhone simultaneously without getting hot. Braided cable coils effortlessly.",
      },
    ],
  },
  {
    id: "aura-tech-17",
    name: "CNC Aluminum Foldable Laptop Stand & Glass Trackpad",
    nameBn: "সিএনসি অ্যালুমিনিয়াম ফোল্ডেবল ল্যাপটপ স্ট্যান্ড ও ট্র্যাকপ্যাড",
    atelier: "Nordic Workstation Lab · Copenhagen",
    category: "electronics",
    priceBdt: 11200,
    compareAtBdt: 12900,
    rating: 4.8,
    reviewCount: 36,
    stock: 14,
    tag: "In Stock",
    image: "/src/assets/images/product_laptop_stand_setup_1796800341583.jpg",
    description:
      "Precision CNC-milled brushed champagne aluminum foldable riser supporting 11\"–17\" laptops with passive airflow cooling, paired with an ultra-slim wireless multi-touch glass trackpad.",
    descriptionBn:
      "১১ থেকে ১৭ ইঞ্চি ল্যাপটপের জন্য প্যাসিভ কুলিং ও ৬-ধাপ অ্যাডজাস্টেবল সিএনসি অ্যালুমিনিয়াম স্ট্যান্ড এবং ওয়্যারলেস মাল্টি-টাচ গ্লাস ট্র্যাকপ্যাড।",
    variants: [
      { id: "champagne-silver", label: "Champagne Silver", swatchHex: "#DFC9AC", image: "/src/assets/images/product_laptop_stand_setup_1796800341583.jpg", priceDelta: 0 },
      { id: "space-graphite", label: "Space Graphite", swatchHex: "#3F3F46", image: "/src/assets/images/product_ergonomic_mouse_ssd_1796800340657.jpg", priceDelta: 400 },
      { id: "rose-aluminum", label: "Blush Rose Alloy", swatchHex: "#E8A6BA", image: "/src/assets/images/electronics_computer_accessories_1796796830408.jpg", priceDelta: 500 },
      { id: "crimson-desk", label: "Crimson Edition", swatchHex: "#C2255C", image: "/src/assets/images/product_gan_charger_dock_1796800341259.jpg", priceDelta: 500 },
      { id: "stand-only", label: "Stand Only (No Trackpad)", swatchHex: "#A8A29E", image: "/src/assets/images/product_laptop_stand_setup_1796800341583.jpg", priceDelta: -5400 },
    ],
    specs: [
      { label: "Chassis Material", value: "CNC Bead-Blasted 6061 Aluminum" },
      { label: "Elevation", value: "6 Angles (15°–45°) · Silicone Anti-Slip" },
      { label: "Trackpad", value: "Edge-to-Edge Multi-Touch Force Glass" },
      { label: "Load Capacity", value: "Up to 12 kg (Fits 11\"–17\" Laptops)" },
    ],
    deliveryNote: "Includes wool felt carry sleeve · COD doorstep inspection",
    reviews: [
      {
        id: "rev-18",
        author: "Rifah Tasnia",
        city: "Gulshan 2, Dhaka",
        rating: 5,
        date: "2026-12-06",
        comment: "Zero wobble while typing, folds flat into my tote bag, and lowers laptop fan noise noticeably.",
      },
    ],
  },
  {
    id: "aura-tech-18",
    name: "4K HDR Studio Webcam & Brass Condenser Mic Kit",
    nameBn: "৪কে এইচডিআর ওয়েবক্যাম ও স্টুডিও কনডেনসার মাইক সেট",
    atelier: "Studio Verrier Acoustics · Berlin",
    category: "electronics",
    priceBdt: 22800,
    compareAtBdt: 26000,
    rating: 4.9,
    reviewCount: 22,
    stock: 6,
    tag: "Limited Run",
    image: "/src/assets/images/product_4k_studio_webcam_1796800341111.jpg",
    description:
      "Executive creator kit combining a magnetic 4K Ultra-HD HDR webcam (large 1/2\" low-light sensor + phase-detection autofocus) with a cardioid brushed-brass USB-C studio microphone.",
    descriptionBn:
      "লার্জ ১/২-ইঞ্চি লো-লাইট সেন্সর ও অটো-ফোকাসযুক্ত ৪কে এইচডিআর ম্যাগনেটিক ওয়েবক্যাম এবং ব্রাশড ব্রাস স্টুডিও কনডেনসার মাইক্রোফোন।",
    variants: [
      { id: "obsidian-brass", label: "Obsidian & Brass", swatchHex: "#B08D57", image: "/src/assets/images/product_4k_studio_webcam_1796800341111.jpg", priceDelta: 0 },
      { id: "charcoal-studio", label: "Charcoal Minimal", swatchHex: "#27272A", image: "/src/assets/images/product_studio_headphones_1796441771544.jpg", priceDelta: 0 },
      { id: "champagne-pro", label: "Champagne Workstation", swatchHex: "#DFC9AC", image: "/src/assets/images/electronics_computer_accessories_1796796830408.jpg", priceDelta: 800 },
      { id: "crimson-creator", label: "Crimson Creator Pro", swatchHex: "#6E1E3F", image: "/src/assets/images/product_gan_charger_dock_1796800341259.jpg", priceDelta: 900 },
      { id: "webcam-only", label: "4K Webcam Only", swatchHex: "#52525B", image: "/src/assets/images/product_4k_studio_webcam_1796800341111.jpg", priceDelta: -8500 },
    ],
    specs: [
      { label: "Video Resolution", value: "True 4K 30fps · 1080p 60fps HDR" },
      { label: "Optics & Sensor", value: "1/2\" Sony STARVIS · Dual-Pixel Autofocus" },
      { label: "Microphone", value: "24-bit/96kHz Cardioid Condenser + Shock Mount" },
      { label: "Mounting", value: "Magnetic Monitor Clamp & Weighted Brass Base" },
    ],
    deliveryNote: "Includes braided XLR/USB-C cable · 1-Year Creator Warranty",
    reviews: [
      {
        id: "rev-19",
        author: "Nafis Chowdhury",
        city: "Baridhara, Dhaka",
        rating: 5,
        date: "2026-12-07",
        comment: "Boardroom video calls look like a DSLR stream and voice isolation is crystal clear without acoustic panels.",
      },
    ],
  },
  {
    id: "aura-ink-19",
    name: "Epson 003 Original Ink Refill Set (BK / C / M / Y)",
    nameBn: "ইপসন ০০৩ অরিজিনাল কম্পিউটার প্রিন্টার কালি (৪ কালার সেট)",
    atelier: "Epson EcoTank Genuine Supply · Japan",
    category: "electronics",
    priceBdt: 2550,
    compareAtBdt: 2900,
    rating: 4.9,
    reviewCount: 74,
    stock: 32,
    tag: "In Stock",
    image: "/src/assets/images/product_printer_ink_cmyk_1796801205465.jpg",
    description:
      "Genuine high-yield dye-based 003 printer refill ink bottles engineered for Epson EcoTank L3110, L3150, L3210, L3250, and L5190 printers—delivering 4,500 black and 7,500 color pages with spill-free key-lock nozzles.",
    descriptionBn:
      "ইপসন ইকোট্যাংক L3110, L3150, L3210 ও L3250 প্রিন্টারের জন্য অরিজিনাল ০০৩ রিফিল কালি—ব্ল্যাক ৪,৫০০ পেজ এবং কালার ৭,৫০০ পেজ প্রিন্ট ক্ষমতা।",
    variants: [
      { id: "cmyk-full-set", label: "Full 4-Color Set (BK+C+M+Y)", swatchHex: "#C2255C", image: "/src/assets/images/product_printer_ink_cmyk_1796801205465.jpg", priceDelta: 0 },
      { id: "ink-black-003", label: "Black 003 (BK · 70ml)", swatchHex: "#18181B", image: "/src/assets/images/product_printer_ink_cmyk_1796801205465.jpg", priceDelta: -1850 },
      { id: "ink-cyan-003", label: "Cyan 003 (C · 70ml)", swatchHex: "#0284C7", image: "/src/assets/images/product_printer_ink_cmyk_1796801205465.jpg", priceDelta: -1850 },
      { id: "ink-magenta-003", label: "Magenta 003 (M · 70ml)", swatchHex: "#DB2777", image: "/src/assets/images/product_printer_ink_cmyk_1796801205465.jpg", priceDelta: -1850 },
      { id: "ink-yellow-003", label: "Yellow 003 (Y · 70ml)", swatchHex: "#EAB308", image: "/src/assets/images/product_printer_ink_cmyk_1796801205465.jpg", priceDelta: -1850 },
    ],
    specs: [
      { label: "Ink Formula", value: "Genuine Dye-Based Anti-Clog Formula" },
      { label: "Page Yield", value: "Black 4,500 Pages · Color 7,500 Pages" },
      { label: "Volume", value: "70 ml per Bottle (Key-Lock Nozzle)" },
      { label: "Compatible Models", value: "EcoTank L3110 / L3150 / L3210 / L3250 / L5190" },
    ],
    deliveryNote: "Hologram batch-verified bottles · 24h Dhaka express delivery",
    reviews: [
      {
        id: "rev-20",
        author: "Tanvir Ahmed",
        city: "Mirpur, Dhaka",
        rating: 5,
        date: "2026-12-07",
        comment: "100% genuine sealed bottles with crisp photo output and zero printhead clogging on my L3250.",
      },
    ],
  },
  {
    id: "aura-ram-20",
    name: "Corsair Vengeance DDR5 6000MHz RGB Desktop RAM",
    nameBn: "কর্সেয়ার ভেনজেন্স ডিডিআর৫ ৬০০০ মেগাহার্টজ আরজিবি র‌্যাম",
    atelier: "Corsair Memory Lab · Taiwan",
    category: "electronics",
    priceBdt: 16500,
    compareAtBdt: 18500,
    rating: 4.9,
    reviewCount: 46,
    stock: 16,
    tag: "In Stock",
    image: "/src/assets/images/product_ddr5_rgb_ram_1796801206485.jpg",
    description:
      "High-frequency DDR5 workstation and gaming memory kit featuring solid anodized aluminum heatspreaders, dynamic ten-zone RGB light bars, and dual Intel XMP 3.0 / AMD EXPO profiles.",
    descriptionBn:
      "অ্যানোডাইজড অ্যালুমিনিয়াম হিটস্প্রেডার, আরজিবি লাইটবার এবং Intel XMP 3.0 ও AMD EXPO সাপোর্টযুক্ত হাই-স্পিড ডিডিআর৫ ডেস্কটপ র‌্যাম।",
    variants: [
      { id: "32gb-obsidian-rgb", label: "32GB (2×16GB) Obsidian RGB", swatchHex: "#18181B", image: "/src/assets/images/product_ddr5_rgb_ram_1796801206485.jpg", priceDelta: 0 },
      { id: "32gb-crimson-rgb", label: "32GB Crimson Gold RGB", swatchHex: "#C2255C", image: "/src/assets/images/product_ddr5_rgb_ram_1796801206485.jpg", priceDelta: 400 },
      { id: "32gb-arctic-white", label: "32GB Arctic Silver RGB", swatchHex: "#D4D4D8", image: "/src/assets/images/product_ddr5_rgb_ram_1796801206485.jpg", priceDelta: 500 },
      { id: "16gb-stealth-black", label: "16GB (1×16GB) Stealth Black", swatchHex: "#3F3F46", image: "/src/assets/images/product_ddr5_rgb_ram_1796801206485.jpg", priceDelta: -8000 },
      { id: "64gb-pro-studio", label: "64GB (2×32GB) Pro Studio", swatchHex: "#B08D57", image: "/src/assets/images/product_ddr5_rgb_ram_1796801206485.jpg", priceDelta: 15500 },
    ],
    specs: [
      { label: "Memory Speed", value: "DDR5-6000 MT/s (CL30 Low Latency)" },
      { label: "Tuning Profiles", value: "Intel XMP 3.0 & AMD EXPO Certified" },
      { label: "Cooling", value: "CNC Anodized Aluminum Heatspreader" },
      { label: "Warranty", value: "Lifetime Official Replacement Warranty" },
    ],
    deliveryNote: "Anti-static retail blister · Verified serial seal",
    reviews: [
      {
        id: "rev-21",
        author: "Rafiul Islam",
        city: "Uttara, Dhaka",
        rating: 5,
        date: "2026-12-07",
        comment: "Booted straight at 6000MHz EXPO with zero stability issues and gorgeous warm gold RGB glow.",
      },
    ],
  },
  {
    id: "aura-ssd-21",
    name: "Samsung 990 PRO PCIe 4.0 NVMe M.2 SSD (Heatsink)",
    nameBn: "স্যামসাং ৯৯০ প্রো পিসিআইই ৪.০ এনভিএমই এম.২ এসএসডি",
    atelier: "Samsung Semiconductor · Korea",
    category: "electronics",
    priceBdt: 17500,
    compareAtBdt: 19800,
    rating: 5.0,
    reviewCount: 62,
    stock: 18,
    tag: "In Stock",
    image: "/src/assets/images/product_nvme_m2_ssd_1796801207745.jpg",
    description:
      "Flagship M.2 2280 PCIe Gen 4.0 x4 NVMe 2.0 internal solid-state drive delivering blistering 7,450 MB/s sequential read and 6,900 MB/s write speeds with an integrated slim aluminum thermal heatsink.",
    descriptionBn:
      "৭,৪৫০ এমবি/সেকেন্ড রিড ও ৬,৯০০ এমবি/সেকেন্ড রাইট স্পিডযুক্ত ফ্ল্যাগশিপ এম.২ এনভিএমই এসএসডি—বিল্ট-ইন অ্যালুমিনিয়াম হিটসিংকসহ।",
    variants: [
      { id: "1tb-graphite-heatsink", label: "1TB Graphite Heatsink", swatchHex: "#3F3F46", image: "/src/assets/images/product_nvme_m2_ssd_1796801207745.jpg", priceDelta: 0 },
      { id: "1tb-standard-m2", label: "1TB Bare M.2 2280", swatchHex: "#18181B", image: "/src/assets/images/product_nvme_m2_ssd_1796801207745.jpg", priceDelta: -1000 },
      { id: "2tb-graphite-heatsink", label: "2TB Graphite Heatsink", swatchHex: "#71717A", image: "/src/assets/images/product_nvme_m2_ssd_1796801207745.jpg", priceDelta: 11500 },
      { id: "2tb-gold-edition", label: "2TB Pro Gold Thermal", swatchHex: "#B08D57", image: "/src/assets/images/product_nvme_m2_ssd_1796801207745.jpg", priceDelta: 12500 },
      { id: "4tb-workstation", label: "4TB Creator Reserve", swatchHex: "#5C0A2B", image: "/src/assets/images/product_nvme_m2_ssd_1796801207745.jpg", priceDelta: 34500 },
    ],
    specs: [
      { label: "Sequential Speed", value: "7,450 MB/s Read · 6,900 MB/s Write" },
      { label: "Interface", value: "PCIe Gen 4.0 x4 · NVMe 2.0 (M.2 2280)" },
      { label: "Thermal Control", value: "Nickel-Coated Controller & Slim Heatsink" },
      { label: "Warranty", value: "5-Year Official Warranty" },
    ],
    deliveryNote: "Factory sealed retail box · Compatible with PC, Laptop & PS5",
    reviews: [
      {
        id: "rev-22",
        author: "Faysal Mahmud",
        city: "Bashundhara, Dhaka",
        rating: 5,
        date: "2026-12-08",
        comment: "Windows and DaVinci Resolve load instantly. Heatsink keeps temperatures cool under heavy rendering.",
      },
    ],
  },
  {
    id: "aura-router-22",
    name: "TP-Link Archer AX55 AX3000 Dual-Band Wi-Fi 6 Router",
    nameBn: "টিপি-লিংক আর্চার এএক্স৫৫ ওয়াই-ফাই ৬ গিগাবিট রাউটার",
    atelier: "TP-Link Networking · Global Edition",
    category: "electronics",
    priceBdt: 11900,
    compareAtBdt: 13200,
    rating: 4.8,
    reviewCount: 51,
    stock: 15,
    tag: "In Stock",
    image: "/src/assets/images/product_wifi6_gigabit_router_1796801208765.jpg",
    description:
      "Next-generation 802.11ax Wi-Fi 6 dual-band gigabit router delivering 2,402 Mbps on 5 GHz and 574 Mbps on 2.4 GHz, powered by a dual-core Qualcomm CPU, OFDMA, 4 high-gain antennas, and USB 3.0 media sharing.",
    descriptionBn:
      "৩,০০০ এমবিপিএস গতির ডুয়াল-ব্যান্ড ওয়াই-ফাই ৬ গিগাবিট রাউটার—৪টি হাই-গেইন অ্যান্টেনা, কোয়ালকম সিপিইউ ও ইউএসবি ৩.০ পোর্টসহ।",
    variants: [
      { id: "obsidian-ax3000", label: "Obsidian Black · AX3000", swatchHex: "#18181B", image: "/src/assets/images/product_wifi6_gigabit_router_1796801208765.jpg", priceDelta: 0 },
      { id: "titanium-ax3000", label: "Titanium Slate · AX3000", swatchHex: "#3F3F46", image: "/src/assets/images/product_wifi6_gigabit_router_1796801208765.jpg", priceDelta: 0 },
      { id: "arctic-mesh", label: "Arctic White Mesh Node", swatchHex: "#E4E4E7", image: "/src/assets/images/product_fiber_xpon_onu_1796801208152.jpg", priceDelta: 900 },
      { id: "crimson-pro", label: "Crimson Edition · AX3000", swatchHex: "#6E1E3F", image: "/src/assets/images/product_wifi6_gigabit_router_1796801208765.jpg", priceDelta: 500 },
      { id: "ax5400-triband", label: "AX5400 Tri-Band Pro", swatchHex: "#B08D57", image: "/src/assets/images/product_wifi6_gigabit_router_1796801208765.jpg", priceDelta: 4600 },
    ],
    specs: [
      { label: "Wireless Speed", value: "AX3000 · 2402 Mbps (5GHz) + 574 Mbps (2.4GHz)" },
      { label: "Ports", value: "1× Gigabit WAN + 4× Gigabit LAN + USB 3.0" },
      { label: "Antennas", value: "4× High-Gain Beamforming External Antennas" },
      { label: "Security", value: "WPA3 Encryption & HomeShield Protection" },
    ],
    deliveryNote: "Includes Cat6 gigabit patch cable · 1-Year Official Warranty",
    reviews: [
      {
        id: "rev-23",
        author: "Kazi Shafi",
        city: "Dhanmondi, Dhaka",
        rating: 5,
        date: "2026-12-08",
        comment: "Covers our entire 2,400 sq ft apartment effortlessly with full fiber speed on every room.",
      },
    ],
  },
  {
    id: "aura-onu-23",
    name: "Dual-Mode XPON / GPON Fiber Optic Wi-Fi ONU",
    nameBn: "ডুয়াল-মোড এক্সপন / জিপন ফাইবার অপটিক অনু",
    atelier: "BDCOM & C-Data Fiber Systems",
    category: "electronics",
    priceBdt: 1450,
    compareAtBdt: 1750,
    rating: 4.8,
    reviewCount: 83,
    stock: 27,
    tag: "In Stock",
    image: "/src/assets/images/product_fiber_xpon_onu_1796801208152.jpg",
    description:
      "Universal FTTH fiber optic ONU terminal supporting automatic EPON and GPON OLT handshake, equipped with SC/APC-UPC optical port, Gigabit Ethernet LAN ports, and high-stability dual-antenna wireless.",
    descriptionBn:
      "ইপন ও জিপন অটো-ডিটেকশনযুক্ত ইউনিভার্সাল ফাইবার অপটিক অনু—গিগাবিট ল্যান পোর্ট ও ডুয়াল অ্যান্টেনা ওয়াই-ফাই সুবিধাসহ।",
    variants: [
      { id: "pearl-champagne-onu", label: "Pearl White & Champagne", swatchHex: "#F4F4F5", image: "/src/assets/images/product_fiber_xpon_onu_1796801208152.jpg", priceDelta: 0 },
      { id: "silver-1ge-wifi", label: "Arctic Silver (1GE+WiFi)", swatchHex: "#D4D4D8", image: "/src/assets/images/product_fiber_xpon_onu_1796801208152.jpg", priceDelta: 0 },
      { id: "dualband-ac1200", label: "AC1200 Dual-Band XPON", swatchHex: "#C9AD7E", image: "/src/assets/images/product_fiber_xpon_onu_1796801208152.jpg", priceDelta: 950 },
      { id: "obsidian-bridge", label: "Bridge 1GE Mini ONU", swatchHex: "#3F3F46", image: "/src/assets/images/product_wifi6_gigabit_router_1796801208765.jpg", priceDelta: -300 },
      { id: "onu-patch-bundle", label: "ONU + 3m Fiber Patch Cord", swatchHex: "#10B981", image: "/src/assets/images/product_fiber_xpon_onu_1796801208152.jpg", priceDelta: 250 },
    ],
    specs: [
      { label: "PON Compatibility", value: "Dual-Mode XPON (Auto EPON & GPON)" },
      { label: "Optical Port", value: "SC/APC & SC/UPC Single-Mode FTTH" },
      { label: "LAN Interface", value: "Gigabit Ethernet (1000 Mbps Full Duplex)" },
      { label: "Compatibility", value: "Works with All BD ISPs (BDCOM / Huawei / ZTE OLT)" },
    ],
    deliveryNote: "Tested pre-dispatch · Includes 12V power adapter & 1-Year Warranty",
    reviews: [
      {
        id: "rev-24",
        author: "Ashraful Alam",
        city: "Mohammadpur, Dhaka",
        rating: 5,
        date: "2026-12-08",
        comment: "Plugged in the green fiber patch cord and our ISP provisioned it within 2 minutes—rock-solid ping.",
      },
    ],
  },
  {
    id: "aura-monitor-24",
    name: "LG 27\" 4K UHD IPS Frameless Studio Monitor",
    nameBn: "এলজি ২৭ ইঞ্চি ৪কে ইউএইচডি আইপিএস ফ্রেমলেস মনিটর",
    atelier: "LG Display Engineering · Seoul",
    category: "electronics",
    priceBdt: 54500,
    compareAtBdt: 59500,
    rating: 4.9,
    reviewCount: 39,
    stock: 7,
    tag: "Limited Run",
    image: "/src/assets/images/product_27inch_4k_monitor_1796801208553.jpg",
    description:
      "3-side virtually borderless 27-inch 4K UHD (3840×2160) IPS studio display covering 99% sRGB / 95% DCI-P3 color accuracy, HDR10 support, ergonomic height-tilt aluminum stand, and dual HDMI + DisplayPort.",
    descriptionBn:
      "৯৯% এসআরজিবি ও ৯৫% ডিসিআই-পি৩ কালার একুরেসিযুক্ত ২৭ ইঞ্চি ৪কে আইপিএস ফ্রেমলেস মনিটর—আর্গোনমিক অ্যালুমিনিয়াম স্ট্যান্ডসহ।",
    variants: [
      { id: "silver-27-4k", label: "Brushed Silver · 27\" 4K IPS", swatchHex: "#D4D4D8", image: "/src/assets/images/product_27inch_4k_monitor_1796801208553.jpg", priceDelta: 0 },
      { id: "obsidian-27-4k", label: "Obsidian Matte · 27\" 4K", swatchHex: "#18181B", image: "/src/assets/images/product_27inch_4k_monitor_1796801208553.jpg", priceDelta: 0 },
      { id: "blush-champagne", label: "Champagne Studio Bezel", swatchHex: "#E8A6BA", image: "/src/assets/images/product_27inch_4k_monitor_1796801208553.jpg", priceDelta: 1500 },
      { id: "usbc-ergo-stand", label: "USB-C 90W PD + Ergo Arm", swatchHex: "#52525B", image: "/src/assets/images/product_27inch_4k_monitor_1796801208553.jpg", priceDelta: 13500 },
      { id: "ultragear-144hz", label: "27\" 4K 144Hz Nano IPS", swatchHex: "#C2255C", image: "/src/assets/images/product_27inch_4k_monitor_1796801208553.jpg", priceDelta: 18500 },
    ],
    specs: [
      { label: "Display Panel", value: "27\" 4K UHD (3840 × 2160) Anti-Glare IPS" },
      { label: "Color Accuracy", value: "99% sRGB · 95% DCI-P3 · Factory Calibrated" },
      { label: "Connectivity", value: "2× HDMI 2.0, DisplayPort 1.4, Audio Out" },
      { label: "Ergonomics", value: "Brushed Aluminum Tilt/Height/Pivot Stand" },
    ],
    deliveryNote: "Zero-dead-pixel check before dispatch · 3-Year Official Panel Warranty",
    reviews: [
      {
        id: "rev-25",
        author: "Sadia Afrin",
        city: "Gulshan 1, Dhaka",
        rating: 5,
        date: "2026-12-08",
        comment: "Razor-sharp 4K text clarity for design work and zero backlight bleed. The silver stand looks stunning.",
      },
    ],
  },
  {
    id: "gb-asus-vivobook-25",
    name: "ASUS VivoBook 15 X1504VA (13th Gen Core i5 Laptop)",
    nameBn: "আসুস ভিভোবুক ১৫ (১৩তম জেনারেশন কোর আই৫ ল্যাপটপ)",
    atelier: "ASUS · Global Brand PLC Official",
    category: "electronics",
    priceBdt: 68500,
    compareAtBdt: 73500,
    rating: 4.9,
    reviewCount: 44,
    stock: 9,
    tag: "In Stock",
    image: "/src/assets/images/gb_asus_laptop_1796803034662.jpg",
    description:
      "Official Global Brand PLC distributed ASUS VivoBook 15 featuring 13th Gen Intel Core i5-1335U (10-Core up to 4.6 GHz), 8GB/16GB DDR4 RAM, 512GB PCIe 4.0 NVMe SSD, 15.6\" FHD IPS-level anti-glare 180-degree lay-flat display, and US MIL-STD 810H durability.",
    descriptionBn:
      "গ্লোবাল ব্র্যান্ড পিএলসি অফিসিয়াল ওয়ারেন্টিসহ আসুস ভিভোবুক ১৫—১৩তম জেনারেশন কোর আই৫, ৫১২জিবি এনভিএমই এসএসডি ও ১৫.৬ ইঞ্চি এফএইচডি ডিসপ্লে।",
    variants: [
      { id: "quiet-blue-8gb", label: "Quiet Blue · 8GB / 512GB", swatchHex: "#1E3A5F", image: "/src/assets/images/gb_asus_laptop_1796803034662.jpg", priceDelta: 0 },
      { id: "cool-silver-8gb", label: "Cool Silver · 8GB / 512GB", swatchHex: "#D4D4D8", image: "/src/assets/images/gb_asus_laptop_1796803034662.jpg", priceDelta: 0 },
      { id: "quiet-blue-16gb", label: "Quiet Blue · 16GB / 512GB", swatchHex: "#334155", image: "/src/assets/images/gb_asus_laptop_1796803034662.jpg", priceDelta: 4500 },
      { id: "terracotta-edition", label: "Rose Gold Trim · 16GB", swatchHex: "#C2255C", image: "/src/assets/images/product_laptop_stand_setup_1796800341583.jpg", priceDelta: 5500 },
      { id: "core-i7-pro", label: "Core i7-1355U · 16GB / 1TB", swatchHex: "#18181B", image: "/src/assets/images/gb_asus_laptop_1796803034662.jpg", priceDelta: 24500 },
    ],
    specs: [
      { label: "Processor", value: "Intel Core i5-1335U (10 Cores, 12 Threads, 4.6GHz)" },
      { label: "Memory & Storage", value: "8GB/16GB DDR4 + 512GB M.2 NVMe PCIe 4.0" },
      { label: "Display & Hinge", value: "15.6\" FHD Anti-Glare · 180° Lay-Flat ErgoSense" },
      { label: "Distributor Warranty", value: "2-Year Global Brand PLC Official Warranty" },
    ],
    deliveryNote: "Includes original ASUS backpack & 45W adapter · 2-Year Official Global Brand Warranty",
    reviews: [
      {
        id: "rev-26",
        author: "Mehedi Hasan",
        city: "Mirpur, Dhaka",
        rating: 5,
        date: "2026-12-08",
        comment: "Official Global Brand sticker sealed box. Fast boot, crisp keyboard travel, and silent cooling.",
      },
    ],
  },
  {
    id: "gb-lenovo-ideapad-26",
    name: "Lenovo IdeaPad Slim 3 (Ryzen 5 / Core i5 Laptop)",
    nameBn: "লেনোভো আইডিয়াপ্যাড স্লিম ৩ (রাইজেন ৫ / কোর আই৫ ল্যাপটপ)",
    atelier: "Lenovo · Global Brand PLC Official",
    category: "electronics",
    priceBdt: 66500,
    compareAtBdt: 71000,
    rating: 4.8,
    reviewCount: 38,
    stock: 11,
    tag: "In Stock",
    image: "/src/assets/images/gb_asus_laptop_1796803034662.jpg",
    description:
      "Ultra-portable Lenovo IdeaPad Slim 3 engineered for university and executive multitasking with AMD Ryzen 5 7520U / Intel Core i5 13th Gen options, 16GB LPDDR5 memory, Dolby Audio speakers, privacy webcam shutter, and Rapid Charge Boost.",
    descriptionBn:
      "লেনোভো আইডিয়াপ্যাড স্লিম ৩—১৬জিবি এলপিডিডিআর৫ র‌্যাম, ৫১২জিবি এসএসডি, ডলবি অডিও ও গ্লোবাল ব্র্যান্ড অফিসিয়াল ওয়ারেন্টিসহ।",
    variants: [
      { id: "arctic-grey-r5", label: "Arctic Grey · Ryzen 5 / 16GB", swatchHex: "#71717A", image: "/src/assets/images/gb_asus_laptop_1796803034662.jpg", priceDelta: 0 },
      { id: "abyss-blue-r5", label: "Abyss Blue · Ryzen 5 / 16GB", swatchHex: "#1E3A5F", image: "/src/assets/images/gb_asus_laptop_1796803034662.jpg", priceDelta: 500 },
      { id: "intel-i5-grey", label: "Core i5-13420H · 16GB", swatchHex: "#52525B", image: "/src/assets/images/product_laptop_stand_setup_1796800341583.jpg", priceDelta: 11500 },
      { id: "ryzen3-student", label: "Ryzen 3 7320U · 8GB / 512GB", swatchHex: "#D4D4D8", image: "/src/assets/images/gb_asus_laptop_1796803034662.jpg", priceDelta: -17500 },
      { id: "thinkpad-bundle", label: "With Laptop Stand & Mouse", swatchHex: "#18181B", image: "/src/assets/images/product_laptop_stand_setup_1796800341583.jpg", priceDelta: 3200 },
    ],
    specs: [
      { label: "Processor", value: "AMD Ryzen 5 7520U / Intel Core i5-13420H" },
      { label: "Memory", value: "16GB LPDDR5-5500 Dual-Channel" },
      { label: "Connectivity", value: "Wi-Fi 6, USB-C Full Function, HDMI 1.4, SD Reader" },
      { label: "Warranty", value: "2-Year Global Brand Official Warranty" },
    ],
    deliveryNote: "Includes Lenovo carry bag & 65W Rapid Charger · 2-Year Official Warranty",
    reviews: [
      {
        id: "rev-27",
        author: "Tasnim Jahan",
        city: "Uttara, Dhaka",
        rating: 5,
        date: "2026-12-08",
        comment: "16GB LPDDR5 at this price is unbeatable. Battery easily lasts a full day of lectures.",
      },
    ],
  },
  {
    id: "gb-dell-inspiron-27",
    name: "Dell Inspiron 15 3530 (13th Gen i5 120Hz Laptop)",
    nameBn: "ডেল ইন্সপায়রন ১৫ ৩৫৩০ (১৩তম জেন আই৫ ১২০হার্জ ল্যাপটপ)",
    atelier: "Dell · Global Brand PLC Official",
    category: "electronics",
    priceBdt: 74000,
    compareAtBdt: 78500,
    rating: 4.9,
    reviewCount: 31,
    stock: 8,
    tag: "In Stock",
    image: "/src/assets/images/gb_asus_laptop_1796803034662.jpg",
    description:
      "Dell Inspiron 15 3530 built with a fluid 15.6\" FHD 120Hz WVA ComfortView display, Intel Core i5-1335U processor, 512GB NVMe SSD, lift-hinge ergonomic keyboard, and ExpressCharge 80% in 60 minutes backed by Global Brand PLC.",
    descriptionBn:
      "১২০হার্জ এফএইচডি ডিসপ্লে, কোর আই৫-১৩৩৫ইউ প্রসেসর ও এক্সপ্রেসচার্জ সুবিধাসহ অফিসিয়াল ডেল ইন্সপায়রন ১৫ ৩৫৩০।",
    variants: [
      { id: "carbon-black-8gb", label: "Carbon Black · 8GB / 512GB", swatchHex: "#18181B", image: "/src/assets/images/gb_asus_laptop_1796803034662.jpg", priceDelta: 0 },
      { id: "platinum-silver-8gb", label: "Platinum Silver · 8GB / 512GB", swatchHex: "#E4E4E7", image: "/src/assets/images/gb_asus_laptop_1796803034662.jpg", priceDelta: 500 },
      { id: "carbon-16gb", label: "Carbon Black · 16GB / 512GB", swatchHex: "#3F3F46", image: "/src/assets/images/gb_asus_laptop_1796803034662.jpg", priceDelta: 4500 },
      { id: "core-i3-3520", label: "Core i3-1215U · 8GB / 512GB", swatchHex: "#71717A", image: "/src/assets/images/gb_asus_laptop_1796803034662.jpg", priceDelta: -18000 },
      { id: "core-i7-1tb", label: "Core i7-1355U · 16GB / 1TB", swatchHex: "#C9AD7E", image: "/src/assets/images/product_laptop_stand_setup_1796800341583.jpg", priceDelta: 25000 },
    ],
    specs: [
      { label: "Display", value: "15.6\" FHD (1920×1080) 120Hz 250 nits WVA" },
      { label: "Processor", value: "13th Gen Intel Core i5-1335U (12MB Cache)" },
      { label: "Storage & RAM", value: "8GB/16GB DDR4 + 512GB M.2 PCIe NVMe" },
      { label: "Warranty", value: "2-Year Dell & Global Brand Official Warranty" },
    ],
    deliveryNote: "Official Dell Bangladesh warranty card inside · Same-day Dhaka dispatch",
    reviews: [
      {
        id: "rev-28",
        author: "Rashedul Karim",
        city: "Agrabad, Chattogram",
        rating: 5,
        date: "2026-12-08",
        comment: "120Hz display makes scrolling and Excel spreadsheets noticeably smoother. Delivered safely to Chattogram.",
      },
    ],
  },
  {
    id: "gb-asus-tuf-b760m-28",
    name: "ASUS TUF Gaming B760M-PLUS WIFI Motherboard",
    nameBn: "আসুস টাফ গেমিং বি৭৬০এম-প্লাস ওয়াই-ফাই মাদারবোর্ড",
    atelier: "ASUS TUF · Global Brand PLC Official",
    category: "electronics",
    priceBdt: 25500,
    compareAtBdt: 27900,
    rating: 4.9,
    reviewCount: 49,
    stock: 13,
    tag: "In Stock",
    image: "/src/assets/images/gb_tuf_motherboard_1796803035487.jpg",
    description:
      "Military-grade Micro-ATX Intel LGA 1700 motherboard supporting 12th/13th/14th Gen Core processors with 12+1 DrMOS 50A power stages, PCIe 5.0 SafeSlot, dual PCIe 4.0 M.2 heatsinks, 2.5Gb Ethernet, and onboard Wi-Fi 6.",
    descriptionBn:
      "ইন্টেল এলজিএ ১৭০০ (১২/১৩/১৪ জেন), পিসিআইই ৫.০, ওয়াই-ফাই ৬ ও ২.৫জি ল্যানযুক্ত মিলিটারি-গ্রেড আসুস টাফ মাদারবোর্ড।",
    variants: [
      { id: "b760m-plus-wifi-d5", label: "B760M-PLUS WIFI (DDR5)", swatchHex: "#27272A", image: "/src/assets/images/gb_tuf_motherboard_1796803035487.jpg", priceDelta: 0 },
      { id: "b760m-plus-d4", label: "B760M-PLUS D4 (DDR4)", swatchHex: "#52525B", image: "/src/assets/images/gb_tuf_motherboard_1796803035487.jpg", priceDelta: -2500 },
      { id: "prime-b760m-a", label: "ASUS Prime B760M-A WIFI", swatchHex: "#D4D4D8", image: "/src/assets/images/gb_tuf_motherboard_1796803035487.jpg", priceDelta: -3200 },
      { id: "tuf-b650m-am5", label: "TUF B650M-PLUS WIFI (AM5)", swatchHex: "#C9AD7E", image: "/src/assets/images/gb_tuf_motherboard_1796803035487.jpg", priceDelta: 1500 },
      { id: "rog-strix-b760", label: "ROG Strix B760-A Gaming WIFI", swatchHex: "#C2255C", image: "/src/assets/images/gb_tuf_motherboard_1796803035487.jpg", priceDelta: 6500 },
    ],
    specs: [
      { label: "Socket & Chipset", value: "Intel LGA 1700 · B760 (Supports 14th/13th/12th Gen)" },
      { label: "Power Delivery", value: "12+1 DrMOS Power Stages · 6-Layer PCB" },
      { label: "Expansion", value: "1× PCIe 5.0 x16 SafeSlot + 2× M.2 PCIe 4.0" },
      { label: "Warranty", value: "3-Year Global Brand PLC Official Replacement" },
    ],
    deliveryNote: "Sealed anti-static retail box with Wi-Fi 6 antenna · 3-Year Global Brand Warranty",
    reviews: [
      {
        id: "rev-29",
        author: "Nabil Rahman",
        city: "IDB Bhaban, Dhaka",
        rating: 5,
        date: "2026-12-08",
        comment: "VRM thermals stayed under 58C with my i7-14700K. Authentic Global Brand warranty seal.",
      },
    ],
  },
  {
    id: "gb-asus-rtx4060-29",
    name: "ASUS Dual GeForce RTX 4060 OC 8GB GDDR6 GPU",
    nameBn: "আসুস ডুয়াল জিফোর্স আরটিএক্স ৪০৬০ ওসি ৮জিবি গ্রাফিক্স কার্ড",
    atelier: "ASUS Dual · Global Brand PLC Official",
    category: "electronics",
    priceBdt: 44500,
    compareAtBdt: 47900,
    rating: 4.9,
    reviewCount: 57,
    stock: 10,
    tag: "In Stock",
    image: "/src/assets/images/gb_rtx_gpu_1796803034787.jpg",
    description:
      "Powered by NVIDIA Ada Lovelace architecture with DLSS 3 Frame Generation, 3rd Gen Ray Tracing, Dual Axial-tech 0dB fans, stainless steel bracket, and Auto-Extreme automated precision manufacturing.",
    descriptionBn:
      "ডিএলএসএস ৩ ও রে ট্রেসিংযুক্ত ৮জিবি জিডিডিআর৬ আসুস ডুয়াল আরটিএক্স ৪০৬০ গ্রাফিক্স কার্ড—গ্লোবাল ব্র্যান্ড ৩ বছরের অফিসিয়াল ওয়ারেন্টিসহ।",
    variants: [
      { id: "dual-black-oc", label: "Dual OC Black · 8GB", swatchHex: "#18181B", image: "/src/assets/images/gb_rtx_gpu_1796803034787.jpg", priceDelta: 0 },
      { id: "dual-white-oc", label: "Dual OC White · 8GB", swatchHex: "#F4F4F5", image: "/src/assets/images/gb_rtx_gpu_1796803034787.jpg", priceDelta: 1500 },
      { id: "tuf-3fan-4060", label: "TUF Gaming 3-Fan OC", swatchHex: "#3F3F46", image: "/src/assets/images/gb_rtx_gpu_1796803034787.jpg", priceDelta: 4500 },
      { id: "rtx-4060-ti-8gb", label: "Dual RTX 4060 Ti 8GB", swatchHex: "#C9AD7E", image: "/src/assets/images/gb_rtx_gpu_1796803034787.jpg", priceDelta: 14500 },
      { id: "sapphire-rx7600", label: "Sapphire Pulse RX 7600 8GB", swatchHex: "#C2255C", image: "/src/assets/images/gb_rtx_gpu_1796803034787.jpg", priceDelta: -6500 },
    ],
    specs: [
      { label: "Architecture", value: "NVIDIA Ada Lovelace · 3072 CUDA Cores · DLSS 3" },
      { label: "Video Memory", value: "8GB GDDR6 (128-bit · 17 Gbps)" },
      { label: "Thermal Design", value: "Dual Axial-Tech Fans with 0dB Silent Mode" },
      { label: "Warranty", value: "3-Year Global Brand PLC Official Warranty" },
    ],
    deliveryNote: "Requires 550W+ PSU (1× 8-pin power) · Insured courier across BD",
    reviews: [
      {
        id: "rev-30",
        author: "Zahin Chowdhury",
        city: "Banani, Dhaka",
        rating: 5,
        date: "2026-12-08",
        comment: "Runs ultra-quiet even in 1440p Cyberpunk and Blender rendering. Dual silver-black shroud looks awesome.",
      },
    ],
  },
  {
    id: "gb-asus-tuf-monitor-30",
    name: "ASUS TUF Gaming VG27AQ1A 27\" 170Hz QHD IPS Monitor",
    nameBn: "আসুস টাফ ২৭ ইঞ্চি ১৭০হার্জ কিউএইচডি আইপিএস গেমিং মনিটর",
    atelier: "ASUS Display · Global Brand PLC Official",
    category: "electronics",
    priceBdt: 39500,
    compareAtBdt: 43500,
    rating: 4.9,
    reviewCount: 41,
    stock: 6,
    tag: "Limited Run",
    image: "/src/assets/images/product_27inch_4k_monitor_1796801208553.jpg",
    description:
      "27-inch WQHD (2560×1440) Fast IPS gaming monitor delivering overclockable 170Hz refresh rate, 1ms MPRT with ASUS Extreme Low Motion Blur Sync (ELMB Sync), G-Sync Compatible, and 130% sRGB / 95% DCI-P3.",
    descriptionBn:
      "২৭ ইঞ্চি ২কে কিউএইচডি (২৫৬০×১৪৪০) ১৭০হার্জ ১এমএস ফাস্ট আইপিএস প্যানেল ও জি-সিংক কম্প্যাটিবল আসুস টাফ মনিটর।",
    variants: [
      { id: "tuf-27-170hz", label: "27\" QHD 170Hz IPS", swatchHex: "#18181B", image: "/src/assets/images/product_27inch_4k_monitor_1796801208553.jpg", priceDelta: 0 },
      { id: "vy249hge-144hz", label: "24\" FHD 144Hz Eye Care", swatchHex: "#52525B", image: "/src/assets/images/product_27inch_4k_monitor_1796801208553.jpg", priceDelta: -19500 },
      { id: "proart-pa278qv", label: "ProArt PA278QV Creator", swatchHex: "#D4D4D8", image: "/src/assets/images/product_27inch_4k_monitor_1796801208553.jpg", priceDelta: 6500 },
      { id: "tuf-27-curved", label: "27\" QHD Curved 180Hz", swatchHex: "#C9AD7E", image: "/src/assets/images/product_27inch_4k_monitor_1796801208553.jpg", priceDelta: -2500 },
      { id: "rog-strix-240hz", label: "ROG Strix 27\" 240Hz OLED", swatchHex: "#C2255C", image: "/src/assets/images/product_27inch_4k_monitor_1796801208553.jpg", priceDelta: 48500 },
    ],
    specs: [
      { label: "Resolution & Speed", value: "27\" WQHD (2560 × 1440) · 170Hz · 1ms MPRT" },
      { label: "Color Space", value: "130% sRGB · 95% DCI-P3 · HDR10" },
      { label: "Adaptive Sync", value: "G-SYNC Compatible & FreeSync Premium + ELMB" },
      { label: "Warranty", value: "3-Year Global Brand Official Panel Warranty" },
    ],
    deliveryNote: "Pre-dispatch dead-pixel verification · 3-Year Global Brand Warranty",
    reviews: [
      {
        id: "rev-31",
        author: "Imran Kabir",
        city: "Zindabazar, Sylhet",
        rating: 5,
        date: "2026-12-08",
        comment: "1440p at 170Hz is the sweet spot for my RTX 4060 build. Zero dead pixels out of the box.",
      },
    ],
  },
  {
    id: "gb-brother-printer-31",
    name: "Brother DCP-T520W Wireless Ink Tank All-in-One Printer",
    nameBn: "ব্রাদার ডিসিপি-টি৫২০ডব্লিউ ওয়্যারলেস ইনক ট্যাংক প্রিন্টার",
    atelier: "Brother · Global Brand PLC Official",
    category: "electronics",
    priceBdt: 22800,
    compareAtBdt: 24900,
    rating: 4.9,
    reviewCount: 74,
    stock: 16,
    tag: "In Stock",
    image: "/src/assets/images/gb_brother_printer_1796803034623.jpg",
    description:
      "Best-selling Brother DCP-T520W wireless color ink tank multifunction printer (Print, Scan, Copy) officially distributed by Global Brand PLC, capable of up to 7,500 black and 5,000 color pages per refill set with ultra-low cost per print.",
    descriptionBn:
      "প্রিন্ট, স্ক্যান ও কপি সুবিধাসহ ব্রাদার ওয়াই-ফাই ইনক ট্যাংক প্রিন্টার—এক সেট কালিতে সর্বোচ্চ ৭,৫০০ পৃষ্ঠা প্রিন্ট ও গ্লোবাল ব্র্যান্ড ওয়ারেন্টি।",
    variants: [
      { id: "dcp-t520w-wifi", label: "DCP-T520W (Wi-Fi AIO)", swatchHex: "#18181B", image: "/src/assets/images/gb_brother_printer_1796803034623.jpg", priceDelta: 0 },
      { id: "dcp-t420w-eco", label: "DCP-T420W (Compact Wi-Fi)", swatchHex: "#3F3F46", image: "/src/assets/images/gb_brother_printer_1796803034623.jpg", priceDelta: -2600 },
      { id: "dcp-t720dw-duplex", label: "DCP-T720DW (Auto Duplex + ADF)", swatchHex: "#52525B", image: "/src/assets/images/gb_brother_printer_1796803034623.jpg", priceDelta: 6200 },
      { id: "hl-l2320d-laser", label: "HL-L2320D Mono Laser", swatchHex: "#71717A", image: "/src/assets/images/gb_brother_printer_1796803034623.jpg", priceDelta: -6800 },
      { id: "t520w-extra-ink", label: "DCP-T520W + Extra CMYK Ink", swatchHex: "#06B6D4", image: "/src/assets/images/product_printer_ink_cmyk_1796801205465.jpg", priceDelta: 2400 },
    ],
    specs: [
      { label: "Functions", value: "Print · Color Flatbed Scan · Copy · Mobile Wi-Fi" },
      { label: "Print Yield", value: "7,500 Black / 5,000 Color Pages Included Bottles" },
      { label: "Speed", value: "Up to 17 ipm Mono / 9.5 ipm Color (ISO)" },
      { label: "Warranty", value: "1-Year Global Brand PLC Official Warranty" },
    ],
    deliveryNote: "Includes full CMYK + 2× Black Brother ink bottles in box",
    reviews: [
      {
        id: "rev-32",
        author: "Farhanul Haque",
        city: "Motijheel, Dhaka",
        rating: 5,
        date: "2026-12-08",
        comment: "Our office prints 400+ invoices a week and the ink barely goes down. AirPrint works straight from iPhone.",
      },
    ],
  },
  {
    id: "gb-coolermaster-psu-32",
    name: "Cooler Master MWE 650W V2 Bronze PSU & Chassis",
    nameBn: "কুলার মাস্টার এমডব্লিউই ৬৫০ ওয়াট ব্রোঞ্জ পাওয়ার সাপ্লাই ও কেসিং",
    atelier: "Cooler Master · Global Brand PLC",
    category: "electronics",
    priceBdt: 6500,
    compareAtBdt: 7200,
    rating: 4.8,
    reviewCount: 62,
    stock: 22,
    tag: "In Stock",
    image: "/src/assets/images/gb_coolermaster_psu_1796803035233.jpg",
    description:
      "80 PLUS Bronze certified Cooler Master MWE 650W V2 power supply with DC-to-DC circuit design, quiet 120mm HDB fan, and flat black stealth cables—available standalone or paired with Cooler Master tempered glass airflow ATX cases and Hyper 212 coolers.",
    descriptionBn:
      "৮০+ ব্রোঞ্জ সার্টিফায়েড কুলার মাস্টার ৬৫০ ওয়াট পাওয়ার সাপ্লাই—ডিপ কুলিং ও ৫ বছরের গ্লোবাল ব্র্যান্ড অফিসিয়াল ওয়ারেন্টিসহ।",
    variants: [
      { id: "mwe-650-bronze", label: "MWE 650W V2 80+ Bronze", swatchHex: "#18181B", image: "/src/assets/images/gb_coolermaster_psu_1796803035233.jpg", priceDelta: 0 },
      { id: "mwe-750-gold", label: "MWE 750W V2 Full Modular Gold", swatchHex: "#C9AD7E", image: "/src/assets/images/gb_coolermaster_psu_1796803035233.jpg", priceDelta: 4500 },
      { id: "cmp520-argb-case", label: "CMP 520 Tempered Glass Case", swatchHex: "#3F3F46", image: "/src/assets/images/gb_coolermaster_psu_1796803035233.jpg", priceDelta: 400 },
      { id: "hyper-212-argb", label: "Hyper 212 Halo ARGB Cooler", swatchHex: "#C2255C", image: "/src/assets/images/gb_coolermaster_psu_1796803035233.jpg", priceDelta: -2100 },
      { id: "psu-case-combo", label: "MWE 650W + CMP 520 Bundle", swatchHex: "#52525B", image: "/src/assets/images/gb_coolermaster_psu_1796803035233.jpg", priceDelta: 6500 },
    ],
    specs: [
      { label: "Efficiency", value: "80 PLUS Bronze (Up to 88% Typical Load)" },
      { label: "Circuit Design", value: "Single +12V Rail · DC-to-DC + LLC Topology" },
      { label: "Cooling Fan", value: "120mm Hydro Dynamic Bearing (HDB) Low-Noise" },
      { label: "Warranty", value: "5-Year Global Brand PLC Official Warranty" },
    ],
    deliveryNote: "Official Global Brand holographic serial tag · Sealed retail box",
    reviews: [
      {
        id: "rev-33",
        author: "Shadman Sakib",
        city: "Khulshi, Chattogram",
        rating: 5,
        date: "2026-12-08",
        comment: "Clean flat black cables made cable management effortless. Zero coil whine with my RTX 4060.",
      },
    ],
  },
  {
    id: "gb-rapoo-combo-33",
    name: "Rapoo 8200M Multi-Mode Wireless Keyboard & Mouse",
    nameBn: "র‌্যাপু ৮২০০এম মাল্টি-মোড ওয়্যারলেস কীবোর্ড ও মাউস কম্বো",
    atelier: "Rapoo · Global Brand PLC Official",
    category: "electronics",
    priceBdt: 2150,
    compareAtBdt: 2500,
    rating: 4.7,
    reviewCount: 95,
    stock: 34,
    tag: "In Stock",
    image: "/src/assets/images/gb_peripherals_storage_1796803036158.jpg",
    description:
      "Multi-device Rapoo 8200M spill-resistant wireless keyboard and 1600 DPI silent mouse combo supporting seamless switching across up to 4 devices via Bluetooth 4.0/3.0 and lag-free 2.4GHz USB receiver.",
    descriptionBn:
      "ব্লুটুথ ও ২.৪ গিগাহার্জ মাল্টি-ডিভাইস সুইচিংসহ স্লিম র‌্যাপু ৮২০০এম ওয়্যারলেস কীবোর্ড ও মাউস কম্বো—২ বছরের গ্লোবাল ব্র্যান্ড ওয়ারেন্টি।",
    variants: [
      { id: "matte-black-8200m", label: "Matte Graphite · 8200M", swatchHex: "#27272A", image: "/src/assets/images/gb_peripherals_storage_1796803036158.jpg", priceDelta: 0 },
      { id: "pure-white-8200m", label: "Silk White · 8200M", swatchHex: "#F4F4F5", image: "/src/assets/images/gb_peripherals_storage_1796803036158.jpg", priceDelta: 100 },
      { id: "mechanical-v500", label: "Rapoo V500 Pro Mechanical", swatchHex: "#18181B", image: "/src/assets/images/gb_peripherals_storage_1796803036158.jpg", priceDelta: 1450 },
      { id: "mt750s-ergo", label: "Rapoo MT760 Multi-Host Mouse", swatchHex: "#3F3F46", image: "/src/assets/images/product_ergonomic_mouse_ssd_1796800340657.jpg", priceDelta: 1750 },
      { id: "combo-x1800s", label: "Rapoo X1800S Essential Combo", swatchHex: "#52525B", image: "/src/assets/images/gb_peripherals_storage_1796803036158.jpg", priceDelta: -850 },
    ],
    specs: [
      { label: "Wireless Modes", value: "Bluetooth 3.0 / 4.0 + 2.4GHz USB Nano Receiver" },
      { label: "Device Switching", value: "Connect up to 4 Devices Simultaneously" },
      { label: "Optical Sensor", value: "Adjustable 600–1600 DPI Silent Click Mouse" },
      { label: "Warranty", value: "2-Year Global Brand PLC Official Replacement" },
    ],
    deliveryNote: "Includes AA batteries & USB receiver · Ready for Windows, macOS & iPadOS",
    reviews: [
      {
        id: "rev-34",
        author: "Sajibur Rahman",
        city: "Bashundhara, Dhaka",
        rating: 5,
        date: "2026-12-08",
        comment: "I switch between my work MacBook and desktop PC with one button. Silent mouse clicks are great at night.",
      },
    ],
  },
  {
    id: "gb-adata-hd710-34",
    name: "ADATA HD710 Pro IP68 Waterproof Rugged External HDD",
    nameBn: "এডাটা এইচডি৭১০ প্রো ওয়াটারপ্রুফ এক্সটার্নাল হার্ড ডিস্ক",
    atelier: "ADATA · Global Brand PLC Official",
    category: "electronics",
    priceBdt: 6900,
    compareAtBdt: 7600,
    rating: 4.9,
    reviewCount: 66,
    stock: 18,
    tag: "In Stock",
    image: "/src/assets/images/gb_peripherals_storage_1796803036158.jpg",
    description:
      "Military-grade MIL-STD-810G 516.6 shockproof and IP68 dust/waterproof external USB 3.2 Gen 1 hard drive featuring triple-layer silicone armor, shock vibration sensors, and wrap-around cable groove backed by Global Brand 3-Year Warranty.",
    descriptionBn:
      "মিলিটারি-গ্রেড শকপ্রুফ ও আইপি৬৮ ওয়াটারপ্রুফ এডাটা এইচডি৭১০ প্রো এক্সটার্নাল হার্ড ড্রাইভ—৩ বছরের গ্লোবাল ব্র্যান্ড অফিসিয়াল ওয়ারেন্টিসহ।",
    variants: [
      { id: "1tb-amber-black", label: "1TB · Rugged Amber & Black", swatchHex: "#F59E0B", image: "/src/assets/images/gb_peripherals_storage_1796803036158.jpg", priceDelta: 0 },
      { id: "1tb-stealth-black", label: "1TB · Stealth Matte Black", swatchHex: "#18181B", image: "/src/assets/images/gb_peripherals_storage_1796803036158.jpg", priceDelta: 0 },
      { id: "2tb-amber-black", label: "2TB · Rugged Amber & Black", swatchHex: "#D97706", image: "/src/assets/images/gb_peripherals_storage_1796803036158.jpg", priceDelta: 2300 },
      { id: "2tb-cobalt-blue", label: "2TB · Cobalt Blue Armor", swatchHex: "#2563EB", image: "/src/assets/images/gb_peripherals_storage_1796803036158.jpg", priceDelta: 2400 },
      { id: "4tb-archive-pro", label: "4TB · Studio Archive Edition", swatchHex: "#C2255C", image: "/src/assets/images/gb_peripherals_storage_1796803036158.jpg", priceDelta: 6900 },
    ],
    specs: [
      { label: "Protection Rating", value: "IP68 Waterproof (60 min @ 2m) & Dustproof" },
      { label: "Shock Resistance", value: "MIL-STD-810G 516.6 + G-Shock Vibration Sensor" },
      { label: "Interface", value: "USB 3.2 Gen 1 (5 Gbps SuperSpeed)" },
      { label: "Warranty", value: "3-Year Global Brand PLC Official Warranty" },
    ],
    deliveryNote: "Includes integrated USB 3.2 cable · Sealed ADATA Global Brand package",
    reviews: [
      {
        id: "rev-35",
        author: "Tarek Aziz",
        city: "Rajshahi",
        rating: 5,
        date: "2026-12-08",
        comment: "Survived a drop from my desk during a field shoot without losing a single raw video file.",
      },
    ],
  },
  {
    id: "gb-patriot-kit-35",
    name: "Patriot Viper Venom DDR5 & P300 NVMe Storage",
    nameBn: "প্যাট্রিয়ট ভাইপার ডিডিআর৫ র‌্যাম ও পি৩০০ এনভিএমই এসএসডি",
    atelier: "Patriot Memory · Global Brand PLC",
    category: "electronics",
    priceBdt: 5800,
    compareAtBdt: 6500,
    rating: 4.8,
    reviewCount: 47,
    stock: 25,
    tag: "In Stock",
    image: "/src/assets/images/product_ddr5_rgb_ram_1796801206485.jpg",
    description:
      "Official Global Brand PLC Patriot Viper & Signature series memory and PCIe NVMe solid-state storage—featuring high-speed DDR5/DDR4 aluminum heatspreaders with XMP 3.0 / EXPO tuning and P300/P400 M.2 NVMe drives.",
    descriptionBn:
      "গ্লোবাল ব্র্যান্ড পিএলসি অফিসিয়াল ওয়ারেন্টিযুক্ত প্যাট্রিয়ট ভাইপার ডিডিআর৫ র‌্যাম ও পি৩০০/পি৪০০ এনভিএমই এম.২ এসএসডি।",
    variants: [
      { id: "viper-16gb-ddr5", label: "Viper 16GB DDR5 6000MHz", swatchHex: "#C2255C", image: "/src/assets/images/product_ddr5_rgb_ram_1796801206485.jpg", priceDelta: 0 },
      { id: "viper-32gb-ddr5-rgb", label: "Viper 32GB RGB DDR5 Kit", swatchHex: "#18181B", image: "/src/assets/images/product_ddr5_rgb_ram_1796801206485.jpg", priceDelta: 8200 },
      { id: "signature-8gb-ddr4", label: "Signature 8GB DDR4 3200MHz", swatchHex: "#3F3F46", image: "/src/assets/images/product_ddr5_rgb_ram_1796801206485.jpg", priceDelta: -3600 },
      { id: "patriot-p300-512gb", label: "Patriot P300 512GB NVMe SSD", swatchHex: "#71717A", image: "/src/assets/images/product_nvme_m2_ssd_1796801207745.jpg", priceDelta: -1500 },
      { id: "patriot-p400-1tb", label: "Patriot P400 Lite 1TB Gen4 SSD", swatchHex: "#C9AD7E", image: "/src/assets/images/product_nvme_m2_ssd_1796801207745.jpg", priceDelta: 2200 },
    ],
    specs: [
      { label: "Memory Speed", value: "Up to 6000MT/s DDR5 (XMP 3.0 & AMD EXPO Ready)" },
      { label: "SSD Interface", value: "M.2 2280 PCIe Gen3/Gen4 NVMe (Up to 3500MB/s)" },
      { label: "Error Correction", value: "On-Die ECC & Hand-Tested ICs" },
      { label: "Warranty", value: "Lifetime Limited (RAM) / 3-Year (SSD) Global Brand" },
    ],
    deliveryNote: "Official Global Brand Bangladesh lifetime RAM / 3-year SSD warranty",
    reviews: [
      {
        id: "rev-36",
        author: "Mahmudul Islam",
        city: "Elephant Road, Dhaka",
        rating: 5,
        date: "2026-12-08",
        comment: "Enabled EXPO 6000MHz on my B650 board with one click—super stable and authentic Global Brand stock.",
      },
    ],
  },
  {
    id: "gb-prolink-ups-36",
    name: "ProLink PRO1201SFC 1200VA Line-Interactive UPS",
    nameBn: "প্রোলিংক ১২০০ভিএ সুপার ফাস্ট চার্জিং ইউপিএস",
    atelier: "ProLink · Global Brand PLC Official",
    category: "electronics",
    priceBdt: 7200,
    compareAtBdt: 7900,
    rating: 4.8,
    reviewCount: 53,
    stock: 19,
    tag: "In Stock",
    image: "/src/assets/images/gb_peripherals_storage_1796803036158.jpg",
    description:
      "Heavy-duty ProLink 1200VA Super Fast Charging offline/line-interactive UPS with Boost & Buck AVR voltage stabilization, 90% battery recharge in 2–4 hours, surge protection, and reliable 20–35 minute PC + monitor backup.",
    descriptionBn:
      "এভিআর ভোল্টেজ স্ট্যাবিলাইজার ও সুপার ফাস্ট চার্জিংযুক্ত প্রোলিংক ১২০০ভিএ ইউপিএস—গ্লোবাল ব্র্যান্ড অফিসিয়াল ওয়ারেন্টিসহ।",
    variants: [
      { id: "pro1201sfc-1200va", label: "1200VA Dual Battery (PRO1201)", swatchHex: "#18181B", image: "/src/assets/images/gb_peripherals_storage_1796803036158.jpg", priceDelta: 0 },
      { id: "pro700sfc-650va", label: "650VA Single Battery (PRO700)", swatchHex: "#3F3F46", image: "/src/assets/images/gb_peripherals_storage_1796803036158.jpg", priceDelta: -3100 },
      { id: "pro1501sfc-1500va", label: "1500VA Workstation (PRO1501)", swatchHex: "#52525B", image: "/src/assets/images/gb_peripherals_storage_1796803036158.jpg", priceDelta: 3300 },
      { id: "pro2000sfc-2000va", label: "2000VA Studio Pro (PRO2000)", swatchHex: "#C9AD7E", image: "/src/assets/images/gb_peripherals_storage_1796803036158.jpg", priceDelta: 7300 },
      { id: "ups-surge-combo", label: "1200VA + Power Strip Bundle", swatchHex: "#C2255C", image: "/src/assets/images/gb_peripherals_storage_1796803036158.jpg", priceDelta: 850 },
    ],
    specs: [
      { label: "Capacity", value: "1200VA / 720W Dual 12V/8.2Ah Batteries" },
      { label: "Voltage Regulation", value: "Boost & Buck AVR (140V – 300V AC Input)" },
      { label: "Fast Recharge", value: "90% Capacity Recovered in 2–4 Hours" },
      { label: "Warranty", value: "1-Year Battery & Circuit Global Brand Warranty" },
    ],
    deliveryNote: "Universal multi-socket rear outlets · Pre-charged & tested before dispatch",
    reviews: [
      {
        id: "rev-37",
        author: "Kamrul Hasan",
        city: "Bogura",
        rating: 5,
        date: "2026-12-08",
        comment: "Holds my gaming PC + 27-inch monitor and Wi-Fi router comfortably for 25 minutes during load-shedding.",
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

export const DEFAULT_FIVE_TECH_COLORS: ProductVariant[] = [
  {
    id: "tech-obsidian-black",
    label: "Obsidian Matte",
    swatchHex: "#18181B",
    image: "/src/assets/images/product_wifi6_gigabit_router_1796801208765.jpg",
    priceDelta: 0,
  },
  {
    id: "tech-titanium-slate",
    label: "Titanium Graphite",
    swatchHex: "#3F3F46",
    image: "/src/assets/images/product_nvme_m2_ssd_1796801207745.jpg",
    priceDelta: 0,
  },
  {
    id: "tech-brushed-silver",
    label: "Brushed Silver",
    swatchHex: "#D4D4D8",
    image: "/src/assets/images/product_27inch_4k_monitor_1796801208553.jpg",
    priceDelta: 0,
  },
  {
    id: "tech-champagne-gold",
    label: "Champagne Brass",
    swatchHex: "#C9AD7E",
    image: "/src/assets/images/product_headphones_brass_1796441772658.jpg",
    priceDelta: 0,
  },
  {
    id: "tech-crimson-rgb",
    label: "Crimson Gold RGB",
    swatchHex: "#C2255C",
    image: "/src/assets/images/product_ddr5_rgb_ram_1796801206485.jpg",
    priceDelta: 0,
  },
];

const NON_TECH_DONOR_IMAGE_RE =
  /hero_slide_silk_couture|hero_elegance_blush|product_silk_evening_dress|product_jamdani_heritage_attire|product_linen_midi_dress|product_oud_fragrance|product_leather_tote|product_botanical_serum|makeup_cosmetics_collection/i;

export function ensureFiveColorVariants(product: Product): Product {
  const catalogMatch = INITIAL_PRODUCTS.find((p) => p.id === product.id);
  const isTechCategory =
    product.category === "electronics" ||
    product.category === "audio" ||
    product.category === "horology";
  const fallbackPool = isTechCategory ? DEFAULT_FIVE_TECH_COLORS : DEFAULT_FIVE_COLORS;
  const donorPool = catalogMatch?.variants ?? fallbackPool;
  const existing = Array.isArray(product.variants) ? product.variants : [];

  // Preserve custom images already uploaded/set; replace mismatched fashion donor images on tech items
  const hydratedExisting: ProductVariant[] = existing.map((v, idx) => {
    const matchedDonor =
      donorPool.find(
        (d) =>
          d.id === v.id ||
          d.label.toLowerCase() === (v.label || "").toLowerCase()
      ) ?? donorPool[idx % donorPool.length];
    const hasCustomImage =
      typeof v.image === "string" &&
      v.image.trim().length > 0 &&
      !(isTechCategory && NON_TECH_DONOR_IMAGE_RE.test(v.image));

    return {
      ...v,
      swatchHex: v.swatchHex || matchedDonor?.swatchHex || "#C2255C",
      image: hasCustomImage
        ? v.image
        : matchedDonor?.image ||
          (idx === 0 ? product.image : undefined) ||
          fallbackPool[idx % fallbackPool.length].image,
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

  for (const candidate of [...donorPool, ...fallbackPool]) {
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
    const fallback = fallbackPool[idx % fallbackPool.length];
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
