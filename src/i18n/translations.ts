import { Language } from "../types/store";

export const TRANSLATIONS: Record<
  Language,
  {
    announcement: string;
    navCollections: string;
    navVideoStudio: string;
    navTrackOrder: string;
    navAbout: string;
    navEditStore: string;
    navAtelier: string;
    editItem: string;
    bag: string;
    heroHeadline: string;
    heroSubcopy: string;
    heroPrimaryCta: string;
    heroSecondaryCta: string;
    heroTrustLine: string;
    catalogTitle: string;
    catalogSubtitle: string;
    searchPlaceholder: string;
    sortFeatured: string;
    sortPriceAsc: string;
    sortPriceDesc: string;
    sortRating: string;
    categories: Record<string, string>;
    quickAdd: string;
    buyNow: string;
    inStock: string;
    limitedRun: string;
    noProductsFound: string;
    resetFilters: string;
    addToBag: string;
    buyNowCod: string;
    selectVariant: string;
    quantity: string;
    freeDeliveryNote: string;
    specsTab: string;
    reviewsTab: string;
    deliveryTab: string;
    writeReview: string;
    submitReview: string;
    studioTitle: string;
    studioSubtitle: string;
    uploadVideo: string;
    generateSampleVideo: string;
    analyzeVideoCta: string;
    analyzingVideo: string;
    focusLabel: string;
    focusComprehensive: string;
    focusAuthenticity: string;
    focusSpecs: string;
    questionPlaceholder: string;
    cartTitle: string;
    cartEmpty: string;
    continueShopping: string;
    promoPlaceholder: string;
    applyPromo: string;
    subtotal: string;
    shipping: string;
    discount: string;
    total: string;
    free: string;
    checkoutHeading: string;
    placeOrder: string;
    orderConfirmed: string;
    trackOrderTitle: string;
    trackOrderPlaceholder: string;
    trackOrderBtn: string;
    atelierTitle: string;
    atelierSubtitle: string;
    proprietorCredit: string;
    voicesEyebrow: string;
    voicesTitle: string;
    voicesSubtitle: string;
  }
> = {
  en: {
    announcement:
      "Complimentary express courier across Dhaka on orders over ৳5,000 · Cash on Delivery nationwide",
    navCollections: "Collections",
    navVideoStudio: "Video Studio",
    navTrackOrder: "Track Order",
    navAbout: "About",
    navEditStore: "Admin",
    navAtelier: "Atelier",
    editItem: "Edit",
    bag: "Bag",
    heroHeadline: "Curated objects of enduring craft.",
    heroSubcopy:
      "ÁURA AVENUE brings authenticated horology, fine fragrance, acoustic engineering, and architectural leather directly to your doorstep across Bangladesh.",
    heroPrimaryCta: "Explore Collection",
    heroSecondaryCta: "Inspect Video Studio",
    heroTrustLine: "Cash on Delivery · Verified Flagships · 24h Dhaka Dispatch",
    catalogTitle: "The Curated Marketplace",
    catalogSubtitle:
      "Every piece is inspected before dispatch and backed by a 7-day privilege return.",
    searchPlaceholder: "Search Global Brand, ASUS, Lenovo, Dell, GPU, Brother, UPS...",
    sortFeatured: "Featured",
    sortPriceAsc: "Price: Low to High",
    sortPriceDesc: "Price: High to Low",
    sortRating: "Highest Rated",
    categories: {
      all: "All Editions",
      apparel: "Fashion & Dresses",
      makeup: "Makeup & Cosmetics",
      skincare: "Skin Care",
      fragrance: "Perfumes & Fragrances",
      electronics: "Electronics & Computer Accessories",
      leather: "Leather & Eyewear",
      horology: "Electronics & Computer Accessories",
      audio: "Electronics & Computer Accessories",
      living: "Fashion & Dresses",
    },
    quickAdd: "Quick Add",
    buyNow: "Buy Now",
    inStock: "In Stock",
    limitedRun: "Limited Run",
    noProductsFound: "No pieces match your current filter.",
    resetFilters: "Reset Filters",
    addToBag: "Add to Bag",
    buyNowCod: "Buy Now · Checkout",
    selectVariant: "Select Edition",
    quantity: "Quantity",
    freeDeliveryNote: "Free express delivery on orders ৳5,000+ · COD available nationwide",
    specsTab: "Specifications",
    reviewsTab: "Reviews",
    deliveryTab: "Delivery & Warranty",
    writeReview: "Share your experience",
    submitReview: "Publish Review",
    studioTitle: "Product Video Inspection Studio",
    studioSubtitle:
      "Upload any unboxing, seller showcase, or review video—or generate a studio preview clip—to extract timestamps, material specs, and buyer insights.",
    uploadVideo: "Upload Video (MP4 / WebM)",
    generateSampleVideo: "Create Sample Studio Clip",
    analyzeVideoCta: "Analyze Video",
    analyzingVideo: "Inspecting frames & audio...",
    focusLabel: "Inspection Focus",
    focusComprehensive: "Full Buyer Brief",
    focusAuthenticity: "Craft & Authenticity",
    focusSpecs: "Materials & Specs",
    questionPlaceholder:
      "Optional question (e.g., Check stitching finish, clasp hardware, or bottle labeling)...",
    cartTitle: "Shopping Bag",
    cartEmpty: "Your ÁURA AVENUE bag is currently empty.",
    continueShopping: "Browse Collection",
    promoPlaceholder: "Privilege code (try AURA10)",
    applyPromo: "Apply",
    subtotal: "Subtotal",
    shipping: "Express Courier",
    discount: "Privilege Discount",
    total: "Total Payable",
    free: "Complimentary",
    checkoutHeading: "Delivery & Payment Details",
    placeOrder: "Confirm Order",
    orderConfirmed: "Order Confirmed",
    trackOrderTitle: "Track Your Shipment",
    trackOrderPlaceholder: "Enter Order ID (e.g. #AA-1041)",
    trackOrderBtn: "Check Status",
    atelierTitle: "The ÁURA AVENUE Standard",
    atelierSubtitle:
      "Designed for discerning shoppers across Dhaka, Chattogram, and Sylhet—combining marketplace breadth with boutique inspection.",
    proprietorCredit: "Prop: Nishat Tasnim",
    voicesEyebrow: "Clientele Voices",
    voicesTitle: "Voices of Trust",
    voicesSubtitle:
      "Verified reflections from patrons across Dhaka, Chattogram, and Sylhet.",
  },
  bn: {
    announcement:
      "৳৫,০০০+ অর্ডারে ঢাকায় ফ্রি এক্সপ্রেস ডেলিভারি · সারাদেশে ক্যাশ অন ডেলিভারি সুবিধা",
    navCollections: "কালেকশন",
    navVideoStudio: "ভিডিও স্টুডিও",
    navTrackOrder: "অর্ডার ট্র্যাক",
    navAbout: "আমাদের সম্পর্কে",
    navEditStore: "অ্যাডমিন",
    navAtelier: "স্ট্যান্ডার্ড",
    editItem: "এডিট",
    bag: "ব্যাগ",
    heroHeadline: "নিখুঁত কারুকাজের প্রিমিয়াম কালেকশন।",
    heroSubcopy:
      "ÁURA AVENUE-তে পাচ্ছেন যাচাইকৃত ঘড়ি, লাক্সারি পারফিউম, অডিও গিয়ার এবং হাতে তৈরি লেদার—বাংলাদেশের যেকোনো প্রান্তে নির্ভরযোগ্য ডেলিভারি।",
    heroPrimaryCta: "কালেকশন দেখুন",
    heroSecondaryCta: "ভিডিও বিশ্লেষণ",
    heroTrustLine: "ক্যাশ অন ডেলিভারি · যাচাইকৃত ব্র্যান্ড · ২৪ ঘণ্টায় ঢাকা ডিসপ্যাচ",
    catalogTitle: "কিউরেটেড মার্কেটপ্লেস",
    catalogSubtitle:
      "প্রতিটি পণ্য ডেলিভারির আগে কোয়ালিটি যাচাই করা হয় এবং ৭ দিনের রিটার্ন সুবিধা রয়েছে।",
    searchPlaceholder: "গ্লোবাল ব্র্যান্ড, আসুস, লেনোভো, ডেল, ব্রাদার প্রিন্টার বা ড্রেস খুঁজুন...",
    sortFeatured: "সাজানো (ফিচার্ড)",
    sortPriceAsc: "দাম: কম থেকে বেশি",
    sortPriceDesc: "দাম: বেশি থেকে কম",
    sortRating: "সর্বোচ্চ রেটিং",
    categories: {
      all: "সব কালেকশন",
      apparel: "ফ্যাশন ও ড্রেস",
      makeup: "মেকআপ ও কসমেটিকস",
      skincare: "স্কিন কেয়ার",
      fragrance: "পারফিউম ও ফ্র্যাগ্র্যান্স",
      electronics: "ইলেকট্রনিক্স ও কম্পিউটার",
      leather: "লেদার ও আইওয়্যার",
      horology: "ইলেকট্রনিক্স ও কম্পিউটার",
      audio: "ইলেকট্রনিক্স ও কম্পিউটার",
      living: "ফ্যাশন ও ড্রেস",
    },
    quickAdd: "ব্যাগে নিন",
    buyNow: "এখনই কিনুন",
    inStock: "স্টকে আছে",
    limitedRun: "সীমিত সংস্করণ",
    noProductsFound: "আপনার খোঁজা অনুযায়ী কোনো পণ্য পাওয়া যায়নি।",
    resetFilters: "ফিল্টার রিসেট করুন",
    addToBag: "ব্যাগে যোগ করুন",
    buyNowCod: "এখনই কিনুন · অর্ডার করুন",
    selectVariant: "রঙ বা সংস্করণ বাছাই করুন",
    quantity: "পরিমাণ",
    freeDeliveryNote: "৳৫,০০০+ অর্ডারে ফ্রি ডেলিভারি · সারাদেশে ক্যাশ অন ডেলিভারি",
    specsTab: "বৈশিষ্ট্য",
    reviewsTab: "রিভিউ",
    deliveryTab: "ডেলিভারি ও ওয়ারেন্টি",
    writeReview: "আপনার মতামত লিখুন",
    submitReview: "রিভিউ প্রকাশ করুন",
    studioTitle: "প্রোডাক্ট ভিডিও ইনস্পেকশন স্টুডিও",
    studioSubtitle:
      "যেকোনো আনবক্সিং বা প্রোডাক্ট ভিডিও আপলোড করুন—অথবা স্যাম্পল স্টুডিও ক্লিপ তৈরি করুন—এবং মুহূর্তেই টাইমস্ট্যাম্প, উপাদান ও মানের বিশ্লেষণ দেখুন।",
    uploadVideo: "ভিডিও আপলোড (MP4 / WebM)",
    generateSampleVideo: "স্যাম্পল স্টুডিও ক্লিপ তৈরি",
    analyzeVideoCta: "ভিডিও বিশ্লেষণ করুন",
    analyzingVideo: "ভিডিও ফ্রেম বিশ্লেষণ চলছে...",
    focusLabel: "বিশ্লেষণের ধরন",
    focusComprehensive: "সম্পূর্ণ বায়ার ব্রিফ",
    focusAuthenticity: "কারুকাজ ও আসল-নকল যাচাই",
    focusSpecs: "উপাদান ও স্পেসিফিকেশন",
    questionPlaceholder:
      "আপনার নির্দিষ্ট কোনো প্রশ্ন থাকলে লিখুন (যেমন: সেলাই বা প্যাকেজিং কেমন)...",
    cartTitle: "শপিং ব্যাগ",
    cartEmpty: "আপনার ÁURA AVENUE ব্যাগটি বর্তমানে খালি।",
    continueShopping: "কেনাকাটা চালিয়ে যান",
    promoPlaceholder: "প্রিভিলেজ কোড (AURA10 ব্যবহার করুন)",
    applyPromo: "প্রয়োগ",
    subtotal: "সাবটোটাল",
    shipping: "এক্সপ্রেস কুরিয়ার",
    discount: "ডিসকাউন্ট",
    total: "সর্বমোট",
    free: "ফ্রি",
    checkoutHeading: "ডেলিভারি ও পেমেন্টের তথ্য",
    placeOrder: "অর্ডার নিশ্চিত করুন",
    orderConfirmed: "অর্ডার নিশ্চিত হয়েছে",
    trackOrderTitle: "অর্ডার ট্র্যাক করুন",
    trackOrderPlaceholder: "অর্ডার আইডি লিখুন (যেমন #AA-1041)",
    trackOrderBtn: "স্ট্যাটাস দেখুন",
    atelierTitle: "ÁURA AVENUE স্ট্যান্ডার্ড",
    atelierSubtitle:
      "ঢাকা, চট্টগ্রাম ও সিলেটের রুচিশীল ক্রেতাদের জন্য মার্কেটপ্লেস বৈচিত্র্য ও বুটিক কোয়ালিটির সমন্বয়।",
    proprietorCredit: "Prop: Nishat Tasnim",
    voicesEyebrow: "গ্রাহকদের অভিজ্ঞতা",
    voicesTitle: "বিশ্বস্ততার প্রতিচ্ছবি",
    voicesSubtitle:
      "ঢাকা, চট্টগ্রাম ও সিলেটের রুচিশীল ক্রেতাদের যাচাইকৃত মতামত।",
  },
};
