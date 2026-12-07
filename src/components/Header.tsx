import React, { useState } from "react";
import { ShieldCheck, ShoppingBag, X } from "lucide-react";
import { Language, StoreSettings } from "../types/store";
import { TRANSLATIONS } from "../i18n/translations";
import { BrandLogo, BrandWordmark } from "./BrandLogo";

interface HeaderProps {
  language: Language;
  storeSettings: StoreSettings;
  bagCount: number;
  isAdmin?: boolean;
  onOpenBag: () => void;
  onOpenTrackOrder: () => void;
  onOpenEditStore: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  language,
  storeSettings,
  bagCount,
  isAdmin = false,
  onOpenBag,
  onOpenTrackOrder,
  onOpenEditStore,
}) => {
  const [showBanner, setShowBanner] = useState(true);
  const t = TRANSLATIONS[language];
  const announcementText =
    language === "bn"
      ? storeSettings.announcementBn
      : storeSettings.announcementEn;

  return (
    <div id="top" className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#F3C6D6]">
      {showBanner && (
        <div className="bg-[#6E1E3F] text-white px-4 py-1.5 text-[11px] sm:text-xs font-medium tracking-wide flex items-center justify-center relative">
          <p className="truncate pr-6 text-center">{announcementText}</p>
          <button
            type="button"
            onClick={() => setShowBanner(false)}
            aria-label="Dismiss announcement"
            className="absolute right-3 p-1 text-[#F9A8C6] hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      <header className="max-w-[1320px] mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-4 sm:gap-8">
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0"
        >
          <BrandLogo
            preset={storeSettings.logoPreset}
            customLogoUrl={storeSettings.customLogoUrl}
            storeName={storeSettings.storeName}
            size={44}
            surface="light"
          />
          <BrandWordmark
            storeName={storeSettings.storeName}
            surface="light"
            size="md"
          />
        </a>

        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#4A4A4A]"
        >
          <a
            href="#collections"
            className="hover:text-[#C2255C] hover:underline underline-offset-4 decoration-[#C2255C] transition-colors whitespace-nowrap shrink-0"
          >
            {t.navCollections}
          </a>
          <a
            href="#about"
            className="hover:text-[#C2255C] hover:underline underline-offset-4 decoration-[#C2255C] transition-colors whitespace-nowrap shrink-0"
          >
            {t.navAbout}
          </a>
          <a
            href="#video-studio"
            className="hover:text-[#C2255C] hover:underline underline-offset-4 decoration-[#C2255C] transition-colors whitespace-nowrap shrink-0"
          >
            {t.navVideoStudio}
          </a>
          <button
            type="button"
            onClick={onOpenTrackOrder}
            className="hover:text-[#C2255C] hover:underline underline-offset-4 decoration-[#C2255C] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {t.navTrackOrder}
          </button>
        </nav>

        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenEditStore}
            className={`btn-luxury-secondary px-3.5 sm:px-4 py-2 text-xs sm:text-sm whitespace-nowrap shrink-0 min-h-[40px] ${
              isAdmin ? "border-[#C2255C] bg-[#FDF1F4]" : ""
            }`}
          >
            <ShieldCheck className="w-4 h-4 text-[#C2255C]" />
            <span>{t.navEditStore}</span>
          </button>

          <button
            type="button"
            onClick={onOpenBag}
            className="btn-luxury-primary px-4 sm:px-5 py-2 text-xs sm:text-sm whitespace-nowrap shrink-0 min-h-[40px]"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>{t.bag}</span>
            <span className="tabular-nums text-[#FCE4EC]">({bagCount})</span>
          </button>
        </div>
      </header>
    </div>
  );
};
