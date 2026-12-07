import React, { useEffect, useState } from "react";
import { X, Star, Check, Truck, ShieldCheck, Video, Minus, Plus, Pencil } from "lucide-react";
import { Language, Product, ProductReview } from "../types/store";
import { formatBdt } from "../data/catalog";
import { TRANSLATIONS } from "../i18n/translations";
import { ProductMedia } from "./ProductMedia";
import { fetchReviewsForProductFromCloud } from "../services/storeCloudService";

interface ProductDetailModalProps {
  product: Product;
  language: Language;
  onClose: () => void;
  onAddToBag: (productId: string, variantId: string, quantity: number) => void;
  onBuyNowCod: (productId: string, variantId: string, quantity: number) => void;
  onAddReview: (productId: string, review: Omit<ProductReview, "id" | "date">) => void;
  onInspectVideoForProduct: (product: Product) => void;
  onEditProduct: (product: Product) => void;
  canEditStore?: boolean;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  language,
  onClose,
  onAddToBag,
  onBuyNowCod,
  onAddReview,
  onInspectVideoForProduct,
  onEditProduct,
  canEditStore = true,
}) => {
  const t = TRANSLATIONS[language];
  const [selectedVariantId, setSelectedVariantId] = useState(
    product.variants[0]?.id ?? ""
  );
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<"specs" | "reviews" | "delivery">(
    "specs"
  );
  const [reviewAuthor, setReviewAuthor] = useState("");
  const [reviewCity, setReviewCity] = useState("Dhaka");
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState("");
  const [cloudReviews, setCloudReviews] = useState<ProductReview[]>([]);

  useEffect(() => {
    setSelectedVariantId(product.variants[0]?.id ?? "");
    setQuantity(1);
    let active = true;
    fetchReviewsForProductFromCloud(product.id)
      .then((revs) => {
        if (active) setCloudReviews(revs);
      })
      .catch(() => {
        // fallback cleanly to local reviews
      });
    return () => {
      active = false;
    };
  }, [product.id]);

  const mergedReviews = [
    ...cloudReviews,
    ...product.reviews.filter(
      (r) => !cloudReviews.some((cr) => cr.id === r.id)
    ),
  ];

  const activeVariant =
    product.variants.find((v) => v.id === selectedVariantId) ??
    product.variants[0];
  const finalUnitPrice = product.priceBdt + (activeVariant?.priceDelta ?? 0);
  const title = language === "bn" ? product.nameBn : product.name;
  const description =
    language === "bn" ? product.descriptionBn : product.description;

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewAuthor.trim() || !reviewComment.trim()) return;
    onAddReview(product.id, {
      author: reviewAuthor.trim(),
      city: reviewCity.trim() || "Dhaka",
      rating: reviewRating,
      comment: reviewComment.trim(),
    });
    setReviewAuthor("");
    setReviewComment("");
    setReviewRating(5);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-center justify-center p-0 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div className="bg-white w-full max-w-5xl sm:rounded-xl border border-[#F3C6D6] shadow-2xl overflow-hidden my-auto max-h-[100dvh] sm:max-h-[90vh] flex flex-col">
        <div className="px-6 py-4 bg-[#FDF1F4] border-b border-[#F3C6D6] flex items-center justify-between gap-4 shrink-0">
          <div className="text-xs uppercase tracking-[0.16em] text-[#7A5C69] truncate">
            {product.atelier}
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {canEditStore && (
              <button
                type="button"
                onClick={() => onEditProduct(product)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-[#F3C6D6] rounded-md text-xs font-medium text-[#6E1E3F] hover:border-[#C2255C] transition-colors cursor-pointer"
              >
                <Pencil className="w-3.5 h-3.5 text-[#C2255C]" />
                <span>{t.editItem}</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close product detail"
              className="p-2 text-[#7A5C69] hover:text-[#6E1E3F] rounded-md hover:bg-[#FCE4EC] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="overflow-y-auto p-6 sm:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Media Column */}
            <div className="lg:col-span-6 lg:sticky lg:top-0">
              <div className="aspect-[4/3] w-full rounded-xl overflow-hidden bg-[#FDF1F4] border border-[#F3C6D6]">
                <ProductMedia
                  image={activeVariant?.image || product.image}
                  svgKind={product.svgKind}
                  alt={`${title}${activeVariant ? ` — ${activeVariant.label}` : ""}`}
                />
              </div>

              <button
                type="button"
                onClick={() => onInspectVideoForProduct(product)}
                className="mt-4 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#FDF1F4] border border-[#F3C6D6] rounded-md text-xs font-medium text-[#6E1E3F] hover:border-[#C2255C] hover:bg-[#FCE4EC] transition-colors cursor-pointer min-h-[40px]"
              >
                <Video className="w-4 h-4 text-[#C2255C]" />
                <span>Open in Video Inspection Studio</span>
              </button>
            </div>

            {/* Right Contiguous Purchase Module */}
            <div className="lg:col-span-6 space-y-6">
              <div>
                <div className="flex items-center gap-2 text-xs text-[#7A5C69] tabular-nums">
                  <span className="inline-flex items-center gap-1 text-[#6E1E3F] font-medium">
                    <Star className="w-3.5 h-3.5 fill-[#C2255C] text-[#C2255C]" />
                    {product.rating.toFixed(1)}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{product.reviewCount} verified reviews</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#C2255C] font-medium">
                    {product.stock} left
                  </span>
                </div>

                <h2 className="mt-2 font-serif text-2xl sm:text-3xl font-semibold text-[#6E1E3F] leading-tight">
                  {title}
                </h2>

                <div className="mt-3 flex items-baseline gap-3">
                  <span className="text-2xl font-semibold tabular-nums text-[#6E1E3F]">
                    {formatBdt(finalUnitPrice)}
                  </span>
                  {product.compareAtBdt && (
                    <span className="text-sm tabular-nums text-[#9E7D8B] line-through">
                      {formatBdt(product.compareAtBdt)}
                    </span>
                  )}
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#4A4A4A]">
                  {description}
                </p>
              </div>

              {/* Variants (5 Color Variant Photos) */}
              <div>
                <div className="flex items-center justify-between gap-2 text-xs font-medium text-[#6E1E3F] mb-2.5">
                  <div>
                    {t.selectVariant}:{" "}
                    <span className="text-[#7A5C69] font-normal">
                      {activeVariant?.label}
                    </span>
                  </div>
                  <span className="font-mono text-[11px] text-[#9E7D8B]">
                    {product.variants.length}{" "}
                    {language === "bn" ? "টি কালার ছবি" : "Color Photos"}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {product.variants.map((variant) => {
                    const isSelected = variant.id === activeVariant?.id;
                    const thumbImage = variant.image || product.image;
                    return (
                      <button
                        key={variant.id}
                        type="button"
                        onClick={() => setSelectedVariantId(variant.id)}
                        className={`inline-flex items-center gap-2 pr-3 pl-1.5 py-1.5 rounded-lg text-xs font-medium border transition-all cursor-pointer min-h-[48px] ${
                          isSelected
                            ? "border-[#C2255C] bg-[#FDF1F4] text-[#6E1E3F] shadow-xs ring-1 ring-[#C2255C]"
                            : "border-[#F3C6D6] bg-white text-[#4A4A4A] hover:border-[#E6A9BE]"
                        }`}
                      >
                        <span className="w-9 h-9 rounded-md overflow-hidden border border-[#F3C6D6] bg-[#FDF1F4] shrink-0 block">
                          <ProductMedia
                            image={thumbImage}
                            svgKind={product.svgKind}
                            alt={variant.label}
                          />
                        </span>
                        <span>{variant.label}</span>
                        {isSelected && <Check className="w-3.5 h-3.5 text-[#C2255C]" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Quantity & Primary Actions */}
              <div className="space-y-3 pt-2">
                <div className="flex items-center gap-4">
                  <span className="text-xs font-medium text-[#6E1E3F]">
                    {t.quantity}
                  </span>
                  <div className="inline-flex items-center border border-[#F3C6D6] bg-[#FDF1F4] rounded-md">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      aria-label="Decrease quantity"
                      className="p-2.5 text-[#7A5C69] hover:text-[#6E1E3F] cursor-pointer"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="px-3 text-sm font-medium tabular-nums text-[#2A1821]">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setQuantity((q) => Math.min(product.stock, q + 1))
                      }
                      aria-label="Increase quantity"
                      className="p-2.5 text-[#7A5C69] hover:text-[#6E1E3F] cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() =>
                      onAddToBag(product.id, activeVariant.id, quantity)
                    }
                    className="btn-luxury-secondary px-5 py-3 text-sm min-h-[46px]"
                  >
                    {t.addToBag}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onBuyNowCod(product.id, activeVariant.id, quantity)
                    }
                    className="btn-luxury-primary px-5 py-3 text-sm min-h-[46px]"
                  >
                    {t.buyNowCod}
                  </button>
                </div>

                <div className="flex items-center gap-2 text-xs text-[#7A5C69] pt-1">
                  <Truck className="w-4 h-4 text-[#C2255C] shrink-0" />
                  <span>{t.freeDeliveryNote}</span>
                </div>
              </div>

              {/* Detail Tabs */}
              <div className="pt-4 border-t border-[#F3C6D6]">
                <div className="flex items-center gap-1 p-1 bg-[#FCE4EC] rounded-md mb-4">
                  <button
                    type="button"
                    onClick={() => setActiveTab("specs")}
                    className={`flex-1 py-2 text-xs font-medium rounded transition-colors cursor-pointer ${
                      activeTab === "specs"
                        ? "bg-white text-[#6E1E3F] shadow-xs"
                        : "text-[#7A5C69] hover:text-[#6E1E3F]"
                    }`}
                  >
                    {t.specsTab}
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab("reviews")}
                    className={`flex-1 py-2 text-xs font-medium rounded transition-colors cursor-pointer ${
                      activeTab === "reviews"
                        ? "bg-white text-[#6E1E3F] shadow-xs"
                        : "text-[#7A5C69] hover:text-[#6E1E3F]"
                    }`}
                  >
                    {t.reviewsTab} ({mergedReviews.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab("delivery")}
                    className={`flex-1 py-2 text-xs font-medium rounded transition-colors cursor-pointer ${
                      activeTab === "delivery"
                        ? "bg-white text-[#6E1E3F] shadow-xs"
                        : "text-[#7A5C69] hover:text-[#6E1E3F]"
                    }`}
                  >
                    {t.deliveryTab}
                  </button>
                </div>

                {activeTab === "specs" && (
                  <dl className="divide-y divide-[#FDF1F4] text-sm bg-[#FDF1F4]/60 border border-[#F3C6D6] rounded-md px-4">
                    {product.specs.map((spec) => (
                      <div
                        key={spec.label}
                        className="py-2.5 flex items-center justify-between gap-4"
                      >
                        <dt className="text-[#7A5C69] text-xs uppercase tracking-wider">
                          {spec.label}
                        </dt>
                        <dd className="text-[#2A1821] font-medium text-right">
                          {spec.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                )}

                {activeTab === "delivery" && (
                  <div className="bg-[#FDF1F4]/60 border border-[#F3C6D6] rounded-md p-4 space-y-3 text-sm text-[#4A4A4A]">
                    <div className="flex items-start gap-2.5">
                      <ShieldCheck className="w-4 h-4 text-[#C2255C] mt-0.5 shrink-0" />
                      <p>{product.deliveryNote}</p>
                    </div>
                    <p className="text-xs text-[#7A5C69]">
                      Dhaka Metro: 18–24 hours (Complimentary over ৳5,000, otherwise ৳120). Outside Dhaka: 48–72 hours via insured express courier (৳180). Cash on Delivery inspection available at doorstep.
                    </p>
                  </div>
                )}

                {activeTab === "reviews" && (
                  <div className="space-y-4">
                    <div className="space-y-3 max-h-48 overflow-y-auto pr-1">
                      {mergedReviews.map((rev) => (
                        <div
                          key={rev.id}
                          className="bg-[#FDF1F4]/60 border border-[#F3C6D6] rounded-md p-3.5"
                        >
                          <div className="flex items-center justify-between text-xs text-[#7A5C69]">
                            <span className="font-semibold text-[#6E1E3F]">
                              {rev.author} · {rev.city}
                            </span>
                            <span className="tabular-nums">{rev.date}</span>
                          </div>
                          <p className="mt-1.5 text-sm text-[#2A1821]">
                            {rev.comment}
                          </p>
                        </div>
                      ))}
                    </div>

                    <form
                      onSubmit={handleSubmitReview}
                      className="bg-[#FDF1F4] border border-[#F3C6D6] rounded-md p-3.5 space-y-2.5"
                    >
                      <div className="text-xs font-medium text-[#6E1E3F]">
                        {t.writeReview}
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <input
                          type="text"
                          value={reviewAuthor}
                          onChange={(e) => setReviewAuthor(e.target.value)}
                          placeholder="Your name"
                          required
                          className="px-3 py-1.5 text-xs bg-white border border-[#F3C6D6] rounded focus:border-[#C2255C] focus:outline-none"
                        />
                        <input
                          type="text"
                          value={reviewCity}
                          onChange={(e) => setReviewCity(e.target.value)}
                          placeholder="City (e.g. Dhaka)"
                          className="px-3 py-1.5 text-xs bg-white border border-[#F3C6D6] rounded focus:border-[#C2255C] focus:outline-none"
                        />
                      </div>
                      <div className="flex items-center gap-2 text-xs text-[#7A5C69]">
                        <span>Rating:</span>
                        {[1, 2, 3, 4, 5].map((n) => (
                          <button
                            key={n}
                            type="button"
                            onClick={() => setReviewRating(n)}
                            className="p-0.5 cursor-pointer"
                            aria-label={`Rate ${n} stars`}
                          >
                            <Star
                              className={`w-3.5 h-3.5 ${
                                n <= reviewRating
                                  ? "fill-[#C2255C] text-[#C2255C]"
                                  : "text-[#E6A9BE]"
                              }`}
                            />
                          </button>
                        ))}
                      </div>
                      <textarea
                        rows={2}
                        value={reviewComment}
                        onChange={(e) => setReviewComment(e.target.value)}
                        placeholder="Share build quality or fit notes..."
                        required
                        className="w-full px-3 py-1.5 text-xs bg-white border border-[#F3C6D6] rounded focus:border-[#C2255C] focus:outline-none"
                      />
                      <button
                        type="submit"
                        className="px-4 py-1.5 bg-[#C2255C] text-white text-xs font-medium rounded hover:bg-[#A81D4E] transition-colors cursor-pointer"
                      >
                        {t.submitReview}
                      </button>
                    </form>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
