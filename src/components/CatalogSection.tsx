import React, { useState } from "react";
import { Search, Star, Plus, Globe, Pencil } from "lucide-react";
import { CategoryId, Language, Product } from "../types/store";
import { formatBdt } from "../data/catalog";
import { TRANSLATIONS } from "../i18n/translations";
import { ProductMedia } from "./ProductMedia";

interface CatalogSectionProps {
  products: Product[];
  language: Language;
  onChangeLanguage: (lang: Language) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  selectedCategory: CategoryId;
  onCategoryChange: (cat: CategoryId) => void;
  sortBy: "featured" | "price_asc" | "price_desc" | "rating";
  onSortChange: (sort: "featured" | "price_asc" | "price_desc" | "rating") => void;
  onSelectProduct: (product: Product) => void;
  onQuickAdd: (product: Product, variantId?: string) => void;
  onBuyNow: (product: Product, variantId?: string) => void;
  onEditProduct: (product: Product) => void;
  onOpenEditStore: () => void;
  onResetFilters: () => void;
  canEditStore?: boolean;
}

const CATEGORY_ITEMS: Array<{ id: CategoryId; image: string }> = [
  {
    id: "all",
    image: "/src/assets/images/hero_elegance_blush_1796455913114.jpg",
  },
  {
    id: "apparel",
    image: "/src/assets/images/product_silk_evening_dress_1796442793678.jpg",
  },
  {
    id: "horology",
    image: "/src/assets/images/product_chronograph_watch_1796441771349.jpg",
  },
  {
    id: "fragrance",
    image: "/src/assets/images/product_oud_fragrance_1796441773490.jpg",
  },
  {
    id: "audio",
    image: "/src/assets/images/product_studio_headphones_1796441771544.jpg",
  },
  {
    id: "leather",
    image: "/src/assets/images/product_leather_tote_1796441772285.jpg",
  },
  {
    id: "living",
    image: "/src/assets/images/hero_aura_flagship_1796441771206.jpg",
  },
];

export const CatalogSection: React.FC<CatalogSectionProps> = ({
  products,
  language,
  onChangeLanguage,
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  sortBy,
  onSortChange,
  onSelectProduct,
  onQuickAdd,
  onBuyNow,
  onEditProduct,
  onOpenEditStore,
  onResetFilters,
  canEditStore = true,
}) => {
  const t = TRANSLATIONS[language];
  const [selectedVariants, setSelectedVariants] = useState<Record<string, string>>({});

  return (
    <section
      id="collections"
      className="bg-white border-b border-[#F3C6D6]"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 py-14 lg:py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#C2255C] font-semibold mb-2">
              {language === "bn" ? "সিগনেচার কালেকশন" : "Curated Selections"}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#6E1E3F]">
              {t.catalogTitle}
            </h2>
            <p className="mt-2 text-sm sm:text-[15px] text-[#7A5C69] max-w-xl">
              {t.catalogSubtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {canEditStore && (
              <button
                type="button"
                onClick={onOpenEditStore}
                className="btn-luxury-secondary px-3.5 py-2 text-xs whitespace-nowrap shrink-0 min-h-[38px]"
              >
                <Pencil className="w-3.5 h-3.5 text-[#C2255C]" />
                <span>{t.navEditStore}</span>
              </button>
            )}

            <div className="inline-flex items-center p-1 bg-[#FDF1F4] rounded-md border border-[#F3C6D6]">
              <Globe className="w-3.5 h-3.5 text-[#C2255C] ml-2 mr-1" />
              <button
                type="button"
                onClick={() => onChangeLanguage("en")}
                className={`px-2.5 py-1 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  language === "en"
                    ? "bg-white text-[#6E1E3F] shadow-xs"
                    : "text-[#7A5C69] hover:text-[#6E1E3F]"
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => onChangeLanguage("bn")}
                className={`px-2.5 py-1 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  language === "bn"
                    ? "bg-white text-[#6E1E3F] shadow-xs"
                    : "text-[#7A5C69] hover:text-[#6E1E3F]"
                }`}
              >
                বাংলা
              </button>
            </div>
          </div>
        </div>

        {/* Visual Photo Category Selector + Search & Sort Toolbar */}
        <div className="space-y-5 pb-8 mb-8 border-b border-[#F3C6D6]">
          <div
            role="tablist"
            aria-label={language === "bn" ? "ক্যাটাগরি নির্বাচন" : "Category selection"}
            className="flex md:grid md:grid-cols-7 gap-2.5 sm:gap-3 overflow-x-auto pb-1.5 md:pb-0"
          >
            {CATEGORY_ITEMS.map(({ id: cat, image }) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onCategoryChange(cat)}
                  className={`group flex flex-col items-center gap-2 p-2.5 sm:p-3 rounded-xl border transition-all duration-200 cursor-pointer min-w-[104px] md:min-w-0 shrink-0 ${
                    active
                      ? "bg-gradient-to-b from-[#CC2962] via-[#B41E52] to-[#7D183D] border-[#E5B88B]/70 text-white shadow-[inset_0_1px_0_rgba(255,240,245,0.3),0_6px_16px_-3px_rgba(110,30,63,0.34)]"
                      : "bg-gradient-to-b from-white to-[#FDF1F4] border-[#E6B3C5] text-[#6E1E3F] shadow-[0_2px_6px_-2px_rgba(110,30,63,0.08)] hover:border-[#C2255C]/70 hover:-translate-y-0.5 hover:shadow-[0_6px_14px_-3px_rgba(194,37,92,0.16)]"
                  }`}
                >
                  <div
                    className={`w-12 h-12 sm:w-14 sm:h-14 rounded-full overflow-hidden border-2 shrink-0 transition-transform duration-200 group-hover:scale-105 ${
                      active ? "border-white/90" : "border-[#F3C6D6] bg-white"
                    }`}
                  >
                    <img
                      src={image}
                      alt={t.categories[cat]}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <span className="text-[11px] sm:text-xs font-semibold leading-tight text-center line-clamp-2">
                    {t.categories[cat]}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            <div className="relative flex-1 sm:max-w-xs">
              <Search className="w-4 h-4 text-[#7A5C69] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder={t.searchPlaceholder}
                aria-label={t.searchPlaceholder}
                className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-[#F3C6D6] rounded-md text-[#2A1821] placeholder:text-[#9E7D8B] focus:border-[#C2255C] focus:outline-none min-h-[40px]"
              />
            </div>

            <div className="flex items-center justify-between sm:justify-end gap-3">
              <span className="text-xs text-[#7A5C69] tabular-nums">
                {language === "bn"
                  ? `${products.length}টি পণ্য`
                  : `${products.length} ${products.length === 1 ? "item" : "items"}`}
              </span>
              <select
                value={sortBy}
                onChange={(e) =>
                  onSortChange(
                    e.target.value as "featured" | "price_asc" | "price_desc" | "rating"
                  )
                }
                aria-label="Sort products"
                className="px-3 py-2 text-sm bg-white border border-[#F3C6D6] rounded-md text-[#2A1821] focus:border-[#C2255C] focus:outline-none min-h-[40px] cursor-pointer"
              >
                <option value="featured">{t.sortFeatured}</option>
                <option value="price_asc">{t.sortPriceAsc}</option>
                <option value="price_desc">{t.sortPriceDesc}</option>
                <option value="rating">{t.sortRating}</option>
              </select>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        {products.length === 0 ? (
          <div className="py-16 text-center bg-[#FDF1F4] border border-[#F3C6D6] rounded-xl">
            <p className="text-base text-[#6E1E3F]">{t.noProductsFound}</p>
            <button
              type="button"
              onClick={onResetFilters}
              className="mt-4 btn-luxury-primary px-6 py-2.5 text-xs"
            >
              {t.resetFilters}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {products.map((product) => {
              const title = language === "bn" ? product.nameBn : product.name;
              const statusLabel =
                product.tag === "Limited Run" ? t.limitedRun : t.inStock;
              const chosenId =
                selectedVariants[product.id] ?? product.variants[0]?.id ?? "";
              const activeVariant =
                product.variants.find((v) => v.id === chosenId) ??
                product.variants[0];
              const displayPrice =
                product.priceBdt + (activeVariant?.priceDelta ?? 0);

              return (
                <article
                  key={product.id}
                  className="group bg-white border border-[#F3C6D6] rounded-xl overflow-hidden flex flex-col transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-[#E6A9BE] hover:shadow-md"
                >
                  <button
                    type="button"
                    onClick={() => onSelectProduct(product)}
                    className="relative aspect-[4/3] w-full bg-[#FDF1F4] overflow-hidden text-left cursor-pointer"
                  >
                    <ProductMedia
                      image={activeVariant?.image || product.image}
                      svgKind={product.svgKind}
                      alt={`${title}${activeVariant ? ` — ${activeVariant.label}` : ""}`}
                      className="transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                    />
                  </button>

                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <div className="flex items-center justify-between gap-2 text-[11px] uppercase tracking-[0.14em] text-[#7A5C69]">
                        <span className="truncate">{product.atelier}</span>
                        <span className="shrink-0 text-[#C2255C] font-semibold">
                          {statusLabel}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => onSelectProduct(product)}
                        className="mt-1.5 text-left block w-full cursor-pointer"
                      >
                        <h3 className="text-base font-semibold text-[#2A1821] group-hover:text-[#C2255C] transition-colors leading-snug">
                          {title}
                        </h3>
                      </button>

                      {/* 5 Interactive Color Variant Photos */}
                      {product.variants.length > 0 && (
                        <div className="mt-3 pt-2.5 border-t border-[#FDF1F4]">
                          <div className="flex items-center justify-between gap-2 text-[11px] text-[#7A5C69] mb-2">
                            <span className="truncate font-medium text-[#6E1E3F]">
                              {activeVariant?.label}
                            </span>
                            <span className="shrink-0 font-mono text-[10px] text-[#9E7D8B]">
                              {product.variants.length}{" "}
                              {language === "bn" ? "কালার ছবি" : "Photos"}
                            </span>
                          </div>
                          <div className="flex items-center gap-2 flex-wrap">
                            {product.variants.map((variant) => {
                              const isSelected = variant.id === activeVariant?.id;
                              const thumbImage = variant.image || product.image;
                              return (
                                <button
                                  key={variant.id}
                                  type="button"
                                  title={variant.label}
                                  aria-label={`${title} — ${variant.label}`}
                                  aria-pressed={isSelected}
                                  onClick={() =>
                                    setSelectedVariants((prev) => ({
                                      ...prev,
                                      [product.id]: variant.id,
                                    }))
                                  }
                                  className={`w-11 h-9 rounded-md overflow-hidden border transition-all cursor-pointer bg-[#FDF1F4] shrink-0 ${
                                    isSelected
                                      ? "ring-2 ring-[#C2255C] ring-offset-1 border-[#6E1E3F] scale-105"
                                      : "border-[#F3C6D6] hover:border-[#C2255C] opacity-85 hover:opacity-100"
                                  }`}
                                >
                                  <ProductMedia
                                    image={thumbImage}
                                    svgKind={product.svgKind}
                                    alt={variant.label}
                                  />
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="pt-3 border-t border-[#FDF1F4] space-y-3">
                      <div className="flex items-center justify-between gap-3">
                        <div>
                          <div className="flex items-baseline gap-2">
                            <span className="text-[16px] font-semibold tabular-nums text-[#6E1E3F]">
                              {formatBdt(displayPrice)}
                            </span>
                            {product.compareAtBdt && (
                              <span className="text-xs tabular-nums text-[#9E7D8B] line-through">
                                {formatBdt(product.compareAtBdt)}
                              </span>
                            )}
                          </div>
                          <div className="mt-0.5 flex items-center gap-1 text-xs text-[#7A5C69] tabular-nums">
                            <Star className="w-3.5 h-3.5 fill-[#C2255C] text-[#C2255C]" />
                            <span>{product.rating.toFixed(1)}</span>
                            <span aria-hidden="true">·</span>
                            <span>({product.reviewCount})</span>
                          </div>
                        </div>

                        {canEditStore && (
                          <button
                            type="button"
                            onClick={() => onEditProduct(product)}
                            aria-label={`${t.editItem} ${title}`}
                            title={t.editItem}
                            className="btn-luxury-icon p-2 min-h-[38px] min-w-[38px]"
                          >
                            <Pencil className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>

                      <div className="grid grid-cols-2 gap-2.5">
                        <button
                          type="button"
                          onClick={() => onQuickAdd(product, activeVariant?.id)}
                          className="btn-luxury-secondary px-3 py-2 text-xs whitespace-nowrap min-h-[42px]"
                        >
                          <Plus className="w-3.5 h-3.5 shrink-0 text-[#C2255C]" />
                          <span>{t.quickAdd}</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => onBuyNow(product, activeVariant?.id)}
                          className="btn-luxury-primary px-3 py-2 text-xs whitespace-nowrap min-h-[42px]"
                        >
                          {t.buyNow}
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
