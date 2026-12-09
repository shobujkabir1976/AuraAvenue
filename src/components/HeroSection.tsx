import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Truck,
  Video,
} from "lucide-react";
import { HERO_SLIDES } from "../data/catalog";
import { Language, StoreSettings } from "../types/store";
import { TRANSLATIONS } from "../i18n/translations";

interface HeroSectionProps {
  language: Language;
  storeSettings: StoreSettings;
  onExploreCollection: () => void;
  onJumpToStudio: () => void;
}

const SLIDE_INTERVAL_MS = 4600;

export const HeroSection: React.FC<HeroSectionProps> = ({
  language,
  storeSettings,
  onExploreCollection,
  onJumpToStudio,
}) => {
  const t = TRANSLATIONS[language];
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [failedSlides, setFailedSlides] = useState<Record<string, boolean>>({});
  const touchStartX = useRef<number | null>(null);

  const slides =
    storeSettings.heroSlides && storeSettings.heroSlides.length > 0
      ? storeSettings.heroSlides
      : HERO_SLIDES;
  const slideCount = slides.length;
  const safeActiveSlide = activeSlide >= slideCount ? 0 : activeSlide;

  useEffect(() => {
    setActiveSlide((prev) => (prev >= slideCount ? 0 : prev));
  }, [slideCount]);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const goNext = useCallback(() => {
    setActiveSlide((prev) => (prev + 1) % slideCount);
  }, [slideCount]);

  const goPrev = useCallback(() => {
    setActiveSlide((prev) => (prev - 1 + slideCount) % slideCount);
  }, [slideCount]);

  useEffect(() => {
    if (isPaused || prefersReducedMotion || slideCount <= 1) return;
    const timer = window.setInterval(goNext, SLIDE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [goNext, isPaused, prefersReducedMotion, slideCount]);

  const headline =
    language === "bn"
      ? storeSettings.heroHeadlineBn
      : storeSettings.heroHeadlineEn;
  const subcopy =
    language === "bn"
      ? storeSettings.heroSubcopyBn
      : storeSettings.heroSubcopyEn;

  const currentSlide = slides[safeActiveSlide] ?? slides[0];

  const pillars =
    language === "bn"
      ? [
          { icon: ShieldCheck, title: "সুরক্ষিত ও পরিচ্ছন্ন প্যাকিং", desc: "বুটিক স্ট্যান্ডার্ড ডেলিভারি" },
          { icon: Sparkles, title: "১০০% যাচাইকৃত আসল পণ্য", desc: "সরাসরি কিউরেটেড কালেকশন" },
          { icon: Truck, title: "২৪–৪৮ ঘণ্টায় ডেলিভারি", desc: "সারাদেশে ক্যাশ অন ডেলিভারি" },
          { icon: RefreshCw, title: "৭ দিনের রিটার্ন সুবিধা", desc: "সহজ ও ঝামেলামুক্ত এক্সচেঞ্জ" },
        ]
      : [
          { icon: ShieldCheck, title: "Discreet & Secure Packing", desc: "Boutique-sealed presentation" },
          { icon: Sparkles, title: "100% Genuine Curated", desc: "Inspected before every dispatch" },
          { icon: Truck, title: "24–48h Express Courier", desc: "Cash on Delivery nationwide" },
          { icon: RefreshCw, title: "7-Day Privilege Return", desc: "Doorstep pickup guarantee" },
        ];

  return (
    <section className="bg-gradient-to-b from-[#FFCFE0] via-[#FFEAF2] to-[#FFF5F8] border-b border-[#F2BDD2]">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 pt-8 pb-12 lg:pt-14 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between py-2 lg:py-4">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#A8721A] font-semibold mb-4">
                {language === "bn"
                  ? `সিগনেচার বুটিক · ${t.proprietorCredit}`
                  : `Signature Elegance · ${t.proprietorCredit}`}
              </p>
              <h1 className="font-serif text-[clamp(2.4rem,4.2vw,3.9rem)] leading-[1.08] font-semibold text-[#5C0A2B] tracking-tight">
                {headline}
              </h1>
              <p className="mt-5 text-[15px] sm:text-base leading-relaxed text-[#522437] max-w-md">
                {subcopy}
              </p>
            </div>

            <div className="mt-8 lg:mt-10 space-y-5">
              <div className="flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={onExploreCollection}
                  className="btn-luxury-primary px-7 py-3 text-sm whitespace-nowrap shrink-0 min-h-[46px]"
                >
                  <span>{t.heroPrimaryCta}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={onJumpToStudio}
                  className="btn-luxury-secondary px-5 py-3 text-sm whitespace-nowrap shrink-0 min-h-[46px]"
                >
                  <Video className="w-4 h-4 text-[#C2255C]" />
                  <span>{language === "bn" ? "প্রোডাক্ট ভিডিও" : "Watch Product Video"}</span>
                </button>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#7D4B60] pt-4 border-t border-[#F2BDD2]">
                <span>{t.heroTrustLine}</span>
                <span className="font-semibold text-[#5C0A2B]">
                  Prop: Nishat Tasnim
                </span>
              </div>
            </div>
          </div>

          {/* Right Editorial Slideshow Carousel */}
          <div className="lg:col-span-7">
            <div
              className="relative w-full aspect-[4/3] lg:aspect-auto lg:h-full min-h-[290px] lg:min-h-[450px] rounded-xl overflow-hidden bg-gradient-to-br from-[#FFD6E5] via-[#FFEBF2] to-[#F7C5D8] border border-[#E8A9C3] shadow-sm select-none group"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              onTouchStart={(e) => {
                touchStartX.current = e.touches[0]?.clientX ?? null;
                setIsPaused(true);
              }}
              onTouchEnd={(e) => {
                const startX = touchStartX.current;
                const endX = e.changedTouches[0]?.clientX ?? null;
                if (startX !== null && endX !== null) {
                  const delta = endX - startX;
                  if (delta > 40) goPrev();
                  else if (delta < -40) goNext();
                }
                touchStartX.current = null;
                setIsPaused(false);
              }}
              role="region"
              aria-roledescription="carousel"
              aria-label={
                language === "bn"
                  ? "বুটিক কালেকশন স্লাইডশো"
                  : "Boutique Collection Slideshow"
              }
            >
              {slides.map((slide, idx) => {
                const isActive = idx === safeActiveSlide;
                const hasFailed = Boolean(failedSlides[slide.id]);

                return (
                  <div
                    key={slide.id}
                    aria-hidden={!isActive}
                    role="group"
                    aria-roledescription="slide"
                    aria-label={`${idx + 1} of ${slideCount}: ${slide.captionEn}`}
                    className={`absolute inset-0 ${
                      prefersReducedMotion
                        ? ""
                        : "transition-opacity duration-700 ease-in-out"
                    } ${
                      isActive
                        ? "opacity-100 z-10"
                        : "opacity-0 z-0 pointer-events-none"
                    }`}
                  >
                    {!hasFailed ? (
                      <img
                        src={slide.src}
                        alt={slide.alt || slide.captionEn}
                        referrerPolicy="no-referrer"
                        loading={idx === 0 ? "eager" : "lazy"}
                        onError={() =>
                          setFailedSlides((prev) => ({
                            ...prev,
                            [slide.id]: true,
                          }))
                        }
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#FDF1F4] to-[#FCE4EC]">
                        <span className="font-serif text-2xl font-semibold text-[#6E1E3F]">
                          {storeSettings.storeName}
                        </span>
                        <span className="text-xs text-[#C2255C] mt-1">
                          {language === "bn" ? slide.captionBn : slide.captionEn}
                        </span>
                      </div>
                    )}
                  </div>
                );
              })}

              {/* Previous & Next Arrow Controls */}
              {slideCount > 1 && (
                <>
                  <button
                    type="button"
                    onClick={goPrev}
                    onFocus={() => setIsPaused(true)}
                    onBlur={() => setIsPaused(false)}
                    aria-label={language === "bn" ? "আগের ছবি" : "Previous slide"}
                    className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/85 backdrop-blur-sm border border-[#F3C6D6] text-[#6E1E3F] hover:bg-white hover:text-[#C2255C] hover:border-[#C2255C] flex items-center justify-center shadow-sm transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    onFocus={() => setIsPaused(true)}
                    onBlur={() => setIsPaused(false)}
                    aria-label={language === "bn" ? "পরের ছবি" : "Next slide"}
                    className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/85 backdrop-blur-sm border border-[#F3C6D6] text-[#6E1E3F] hover:bg-white hover:text-[#C2255C] hover:border-[#C2255C] flex items-center justify-center shadow-sm transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}

              {/* Bottom Contrast Scrim + Slide Caption + Indicator Dots */}
              <div className="absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-[#38061B]/85 via-[#38061B]/35 to-transparent px-5 pt-10 pb-4 flex items-end justify-between gap-4">
                <div className="min-w-0 text-white">
                  <div className="text-[11px] font-mono tabular-nums text-[#E8C06A] tracking-wider">
                    0{safeActiveSlide + 1} / 0{slideCount}
                  </div>
                  <p className="font-serif text-sm sm:text-base font-medium text-white truncate">
                    {language === "bn"
                      ? currentSlide.captionBn || currentSlide.captionEn
                      : currentSlide.captionEn}
                  </p>
                </div>

                {slideCount > 1 && (
                  <div
                    role="tablist"
                    aria-label={
                      language === "bn" ? "স্লাইড বাছাই করুন" : "Select slide"
                    }
                    className="flex items-center gap-2 shrink-0 pb-1"
                  >
                    {slides.map((slide, idx) => {
                      const selected = idx === safeActiveSlide;
                      return (
                        <button
                          key={slide.id}
                          type="button"
                          role="tab"
                          aria-selected={selected}
                          aria-label={`Slide ${idx + 1}`}
                          onClick={() => setActiveSlide(idx)}
                          className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                            selected
                              ? "w-6 bg-[#DFB256] ring-1 ring-white/85"
                              : "w-2 bg-white/65 hover:bg-white"
                          }`}
                        />
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* 4-Pillar Trust Strip */}
        <div className="mt-10 pt-8 border-t border-[#F2BDD2] grid grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div key={pillar.title} className="flex items-start gap-3">
                <Icon className="w-4 h-4 text-[#C8922E] shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs sm:text-sm font-semibold text-[#5C0A2B]">
                    {pillar.title}
                  </div>
                  <div className="text-xs text-[#7D4B60] mt-0.5">
                    {pillar.desc}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
