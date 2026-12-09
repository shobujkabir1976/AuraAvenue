import React, { useState } from "react";
import { MessageCircle, ShieldCheck, ShoppingBag, X } from "lucide-react";
import { Language, StoreSettings } from "../types/store";
import { TRANSLATIONS } from "../i18n/translations";
import { BrandLogo, BrandWordmark } from "./BrandLogo";
import { buildWhatsAppUrl } from "../utils/contactLinks";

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
    <div id="top" className="sticky top-0 z-40 bg-gradient-to-r from-[#FFC4D9]/98 via-[#FFD6E5]/98 to-[#FFC8DC]/98 backdrop-blur-md border-b border-[#DFB256]/55">
      {showBanner && (
        <div className="bg-gradient-to-r from-[#5C0A2B] via-[#7A103B] to-[#5C0A2B] border-b border-[#DFB256]/45 text-[#FFF2F7] px-4 py-1.5 text-[11px] sm:text-xs font-medium tracking-wide flex items-center justify-center relative">
          <p className="truncate pr-6 text-center">{announcementText}</p>
          <button
            type="button"
            onClick={() => setShowBanner(false)}
            aria-label="Dismiss announcement"
            className="absolute right-3 p-1 text-[#DFB256] hover:text-white transition-colors cursor-pointer"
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
            size={48}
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
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#4F1029]"
        >
          <a
            href="#collections"
            className="hover:text-[#C81D5E] hover:underline underline-offset-4 decoration-[#C8922E] transition-colors whitespace-nowrap shrink-0"
          >
            {t.navCollections}
          </a>
          <a
            href="#about"
            className="hover:text-[#C81D5E] hover:underline underline-offset-4 decoration-[#C8922E] transition-colors whitespace-nowrap shrink-0"
          >
            {t.navAbout}
          </a>
          <a
            href="#video-studio"
            className="hover:text-[#C81D5E] hover:underline underline-offset-4 decoration-[#C8922E] transition-colors whitespace-nowrap shrink-0"
          >
            {t.navVideoStudio}
          </a>
          <button
            type="button"
            onClick={onOpenTrackOrder}
            className="hover:text-[#C81D5E] hover:underline underline-offset-4 decoration-[#C8922E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {t.navTrackOrder}
          </button>
        </nav>

        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <a
            href={buildWhatsAppUrl(
              storeSettings.whatsappNumber,
              storeSettings.aboutPhone,
              `Hello ${storeSettings.storeName}, I would like concierge assistance.`
            )}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={language === "bn" ? "WhatsApp কল" : "WhatsApp Call"}
            title={language === "bn" ? "WhatsApp কল" : "WhatsApp Call"}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#128C7E] hover:bg-[#0E7468] text-white text-xs font-semibold shadow-xs transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
          >
            <MessageCircle className="w-4 h-4 shrink-0" />
            <span className="hidden sm:inline">
              {language === "bn" ? "WhatsApp কল" : "WhatsApp"}
            </span>
          </a>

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
