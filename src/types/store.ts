export type Language = "en" | "bn";

export type LogoPreset = "crest" | "arch" | "seal";

export interface HeroSlide {
  id: string;
  src: string;
  alt: string;
  captionEn: string;
  captionBn: string;
}

export interface StoreSettings {
  storeName: string;
  logoPreset: LogoPreset;
  customLogoUrl?: string;
  announcementEn: string;
  announcementBn: string;
  heroHeadlineEn: string;
  heroHeadlineBn: string;
  heroSubcopyEn: string;
  heroSubcopyBn: string;
  heroSlides?: HeroSlide[];
  aboutTitleEn?: string;
  aboutTitleBn?: string;
  aboutStoryEn?: string;
  aboutStoryBn?: string;
  aboutLocation?: string;
  aboutPhone?: string;
  whatsappNumber?: string;
  aboutImageUrl?: string;
  restrictEditToAdmins?: boolean;
}

export interface AuthorizedEditor {
  uid: string;
  email: string;
  createdAt: string;
}

export interface AuthorizedEmail {
  email: string;
  name?: string;
  note?: string;
  addedBy: string;
  createdAt: string;
}

export type StoreFileCategory =
  | "brand-asset"
  | "product-media"
  | "document"
  | "backup";

export interface StoreFileRecord {
  id: string;
  name: string;
  mimeType: string;
  sizeBytes: number;
  category: StoreFileCategory;
  dataUrl: string;
  uploadedBy: string;
  uploadedByEmail: string;
  createdAt: string;
}

export interface EditAccessRequest {
  uid: string;
  email: string;
  displayName: string;
  note: string;
  status: "pending" | "approved" | "rejected";
  createdAt: string;
}

export interface CustomAdminSession {
  token: string;
  admin: {
    id: string;
    name: string;
    username: string;
    role: "owner" | "master" | "staff";
  };
}

export interface AdminAuthStatus {
  envConfigured: boolean;
  claimed: boolean;
  staffCount: number;
}

export interface StaffAdminSummary {
  id: string;
  name: string;
  username: string;
  note: string;
  createdBy: string;
  createdAt: string;
}

export type CategoryId =
  | "all"
  | "apparel"
  | "makeup"
  | "skincare"
  | "fragrance"
  | "electronics"
  | "leather"
  | "horology"
  | "audio"
  | "living";

export type SvgIllustrationKind =
  | "eyewear"
  | "carafe"
  | "cashmere"
  | "deskclock";

export interface ProductVariant {
  id: string;
  label: string;
  swatchHex?: string;
  image?: string;
  priceDelta: number;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductReview {
  id: string;
  author: string;
  city: string;
  rating: number;
  date: string;
  comment: string;
}

export interface Product {
  id: string;
  name: string;
  nameBn: string;
  atelier: string;
  category: Exclude<CategoryId, "all">;
  priceBdt: number;
  compareAtBdt?: number;
  rating: number;
  reviewCount: number;
  stock: number;
  tag?: string;
  image?: string;
  svgKind?: SvgIllustrationKind;
  description: string;
  descriptionBn: string;
  variants: ProductVariant[];
  specs: ProductSpec[];
  deliveryNote: string;
  reviews: ProductReview[];
}

export interface CartItem {
  productId: string;
  variantId: string;
  quantity: number;
}

export interface OrderRecord {
  id: string;
  createdAt: string;
  status: "Confirmed" | "Quality Inspected" | "Dispatched" | "Delivered";
  customerName: string;
  phone: string;
  city: string;
  address: string;
  postalCode: string;
  paymentMethod: "COD" | "bKash / Nagad" | "Card";
  subtotalBdt: number;
  shippingBdt: number;
  discountBdt: number;
  totalBdt: number;
  items: Array<{
    productId: string;
    name: string;
    variantLabel: string;
    quantity: number;
    unitPriceBdt: number;
  }>;
}

export interface VideoAnalysisResult {
  title: string;
  category: string;
  summary: string;
  keyMoments: Array<{
    timestamp: string;
    observation: string;
    significance: string;
  }>;
  specificationsDetected: Array<{
    label: string;
    detail: string;
  }>;
  qualityAndAuthenticity: {
    craftsmanshipNotes: string;
    conditionAssessment: string;
  };
  pros: string[];
  considerations: string[];
  buyerVerdict: string;
}
