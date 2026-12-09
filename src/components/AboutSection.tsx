import React from "react";
import { ArrowRight, MapPin, MessageCircle, Pencil, Phone, PhoneCall, ShieldCheck } from "lucide-react";
import { Language, StoreSettings } from "../types/store";
import { SIGNATURE_LOGO_URL } from "./BrandLogo";
import { buildTelUrl, buildWhatsAppUrl, getDisplayWhatsAppNumber } from "../utils/contactLinks";

interface AboutSectionProps {
  language: Language;
  storeSettings: StoreSettings;
  canEditStore?: boolean;
  onExploreCollection: () => void;
  onEditAbout: () => void;
}

const DEFAULT_ABOUT = {
  en: {
    eyebrow: "About Our House",
    title: "Curated Craft, Handpicked for Discerning Taste.",
    story:
      "Founded by Nishat Tasnim, ÁURA AVENUE brings together heirloom handloom weaves, 22-momme mulberry silk eveningwear, Grasse extrait fragrances, and architectural leather and horology under one trusted Dhaka boutique. Every piece is individually inspected before dispatch and delivered nationwide with doorstep Cash on Delivery inspection.",
    location: "Gulshan Avenue, Dhaka 1212, Bangladesh",
    phone: "Concierge · Sat–Thu, 10:00 AM – 8:00 PM",
  },
  bn: {
    eyebrow: "আমাদের সম্পর্কে",
    title: "ঐতিহ্যবাহী কারুকাজ ও আধুনিক রুচির নির্ভরযোগ্য বুটিক।",
    story:
      "Nishat Tasnim-এর তত্ত্বাবধানে পরিচালিত ÁURA AVENUE-তে এক ছাদের নিচে পাচ্ছেন আসল জামদানি মসলিন, প্রিমিয়াম মালবেরি সিল্ক ড্রেস, এক্সট্রাইট পারফিউম, ঘড়ি ও লেদার কালেকশন। প্রতিটি পণ্য পাঠানোর আগে নিজস্ব টিমের মাধ্যমে কোয়ালিটি যাচাই করা হয় এবং সারাদেশে ক্যাশ অন ডেলিভারি সুবিধায় পৌঁছে দেওয়া হয়।",
    location: "গুলশান এভিনিউ, ঢাকা ১২১২, বাংলাদেশ",
    phone: "কাস্টমার সার্ভিস · শনি–বৃহঃ, সকাল ১০টা – রাত ৮টা",
  },
};

export const AboutSection: React.FC<AboutSectionProps> = ({
  language,
  storeSettings,
  canEditStore = false,
  onExploreCollection,
  onEditAbout,
}) => {
  const isBn = language === "bn";
  const defaults = DEFAULT_ABOUT[language];

  const title = isBn
    ? storeSettings.aboutTitleBn?.trim() || defaults.title
    : storeSettings.aboutTitleEn?.trim() || defaults.title;
  const story = isBn
    ? storeSettings.aboutStoryBn?.trim() || defaults.story
    : storeSettings.aboutStoryEn?.trim() || defaults.story;
  const location = storeSettings.aboutLocation?.trim() || defaults.location;
  const phone = storeSettings.aboutPhone?.trim() || defaults.phone;
  const hasCustomAboutImage = Boolean(storeSettings.aboutImageUrl?.trim());
  const aboutLogoUrl =
    storeSettings.aboutImageUrl?.trim() ||
    storeSettings.customLogoUrl?.trim() ||
    SIGNATURE_LOGO_URL;

  return (
    <section
      id="about"
      className="bg-gradient-to-b from-[#FFC9DD] via-[#FFD8E6] to-[#FFEAF2] border-b border-[#DFB256]/45"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 py-14 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Editorial Visual (Custom About Image or Store Logo) */}
          <div className="lg:col-span-5">
            <div className="rounded-xl overflow-hidden border border-[#DFB256]/55 bg-[#FFC6DC] shadow-sm">
              <div className="aspect-[3/2] w-full bg-[#FFC6DC] overflow-hidden">
                <img
                  src={aboutLogoUrl}
                  alt={`${storeSettings.storeName} — Prop: Nishat Tasnim`}
                  loading="lazy"
                  className={`w-full h-full ${
                    hasCustomAboutImage ? "object-cover" : "object-contain"
                  }`}
                />
              </div>
              <div className="px-5 py-3.5 bg-gradient-to-r from-[#FFC4D9] via-[#FFD6E5] to-[#FFC8DC] border-t border-[#DFB256]/45 flex items-center justify-between gap-3">
                <div className="text-[11px] uppercase tracking-[0.18em] text-[#A8721A] font-semibold">
                  {storeSettings.storeName}
                </div>
                <div className="font-serif text-sm sm:text-base font-semibold text-[#5C0A2B]">
                  Prop: Nishat Tasnim
                </div>
              </div>
            </div>
          </div>

          {/* Right Story & Contact */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-4">
                <p className="text-xs uppercase tracking-[0.2em] text-[#A8721A] font-semibold">
                  {defaults.eyebrow}
                </p>
                {canEditStore && (
                  <button
                    type="button"
                    onClick={onEditAbout}
                    className="btn-luxury-secondary px-3.5 py-1.5 text-xs"
                  >
                    <Pencil className="w-3.5 h-3.5 text-[#C81D5E]" />
                    <span>{isBn ? "অ্যাবাউট এডিট" : "Edit About"}</span>
                  </button>
                )}
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#5C0A2B] leading-tight">
                {title}
              </h2>

              <p className="text-sm sm:text-[15px] leading-relaxed text-[#4F1029] max-w-2xl">
                {story}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-5 border-t border-[#F2BDD2]">
              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-[#5C0A2B]">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#C8922E] shrink-0" />
                  <span>{isBn ? "প্রোপ্রাইটর" : "Proprietor"}</span>
                </div>
                <p className="text-xs text-[#4F1029] font-medium">
                  Prop: Nishat Tasnim
                </p>
              </div>

              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-[#5C0A2B]">
                  <MapPin className="w-3.5 h-3.5 text-[#C81D5E] shrink-0" />
                  <span>{isBn ? "ঠিকানা" : "Boutique Hub"}</span>
                </div>
                <p className="text-xs text-[#4F1029]">{location}</p>
              </div>

              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-[#5C0A2B]">
                  <Phone className="w-3.5 h-3.5 text-[#C8922E] shrink-0" />
                  <span>{isBn ? "যোগাযোগ ও সময়" : "Concierge"}</span>
                </div>
                <p className="text-xs text-[#4F1029]">{phone}</p>
              </div>
            </div>

            <div className="pt-1 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onExploreCollection}
                className="btn-luxury-primary px-6 py-3 text-xs sm:text-sm min-h-[44px]"
              >
                <span>
                  {isBn ? "কালেকশন দেখুন" : "Explore Curated Editions"}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href={buildWhatsAppUrl(
                  storeSettings.whatsappNumber,
                  storeSettings.aboutPhone,
                  `Hello ${storeSettings.storeName}, I would like to speak with your concierge.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#128C7E] hover:bg-[#0E7468] text-white text-xs sm:text-sm font-semibold shadow-sm transition-colors min-h-[44px]"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>{isBn ? "WhatsApp কল করুন" : "WhatsApp Call"}</span>
              </a>

              <a
                href={buildTelUrl(storeSettings.whatsappNumber, storeSettings.aboutPhone)}
                className="btn-luxury-secondary px-4 py-3 text-xs sm:text-sm min-h-[44px]"
              >
                <PhoneCall className="w-4 h-4 text-[#C2255C] shrink-0" />
                <span>
                  {getDisplayWhatsAppNumber(
                    storeSettings.whatsappNumber,
                    storeSettings.aboutPhone
                  )}
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
