import React from "react";
import { MessageCircle, PhoneCall, ShieldCheck, Star } from "lucide-react";
import { Language, StoreSettings } from "../types/store";
import { TRANSLATIONS } from "../i18n/translations";
import { BrandLogo, BrandWordmark } from "./BrandLogo";
import { buildTelUrl, buildWhatsAppUrl, getDisplayWhatsAppNumber } from "../utils/contactLinks";

interface AtelierFooterProps {
  language: Language;
  storeSettings: StoreSettings;
  onOpenTrackOrder: () => void;
  onOpenBag: () => void;
  onOpenEditStore: () => void;
}

export const AtelierFooter: React.FC<AtelierFooterProps> = ({
  language,
  storeSettings,
  onOpenTrackOrder,
  onOpenBag,
  onOpenEditStore,
}) => {
  const t = TRANSLATIONS[language];

  const voices =
    language === "bn"
      ? [
          {
            quote:
              "প্যাকেজিং ও প্রোডাক্টের মান একদম বুটিক পর্যায়ের। ঢাকার ভেতর ১৮ ঘণ্টায় ক্যাশ অন ডেলিভারিতে হাতে পেয়েছি।",
            author: "তাসনিম জামান",
            city: "গুলশান ১, ঢাকা",
          },
          {
            quote:
              "জরি মসলিন ও পারফিউমের কোয়ালিটি সত্যিই অসাধারণ। উপহার হিসেবে দেওয়ার জন্য নিশ্চিন্তে অর্ডার করা যায়।",
            author: "মালিহা হোসেন",
            city: "নাসিরাবাদ, চট্টগ্রাম",
          },
          {
            quote:
              "ডেলিভারির আগে কোয়ালিটি যাচাই এবং খুব দ্রুত রেসপন্স—Nishat Tasnim-এর কিউরেশন দারুণ নির্ভরযোগ্য।",
            author: "সাবিহা রহমান",
            city: "ধানমন্ডি, ঢাকা",
          },
        ]
      : [
          {
            quote:
              "The silk drape and signature boutique packaging felt effortlessly luxurious. Delivered inside Dhaka within 18 hours.",
            author: "Tasnim Zaman",
            city: "Gulshan 1, Dhaka",
          },
          {
            quote:
              "Every detail—from the extrait flacon to the handloom weave—arrived sealed, authentic, and thoughtfully presented.",
            author: "Maliha Hossain",
            city: "Nasirabad, Chattogram",
          },
          {
            quote:
              "Seamless Cash on Delivery inspection and dependable curation. Truly sets a refined standard for luxury shopping.",
            author: "Sabiha Rahman",
            city: "Dhanmondi, Dhaka",
          },
        ];

  return (
    <>
      <section
        id="atelier"
        className="bg-[#FFF8FB] border-t border-[#F2BDD2]"
      >
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 py-14 lg:py-20 space-y-14">
          {/* Voices of Trust */}
          <div>
            <div className="max-w-2xl mb-8">
              <p className="text-xs uppercase tracking-[0.2em] text-[#A8721A] font-semibold mb-2">
                {t.voicesEyebrow}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#5C0A2B]">
                {t.voicesTitle}
              </h2>
              <p className="mt-2 text-sm sm:text-[15px] text-[#7D4B60]">
                {t.voicesSubtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {voices.map((item) => (
                <blockquote
                  key={item.author}
                  className="bg-[#FFEAF2]/75 border border-[#F2BDD2] rounded-xl p-6 flex flex-col justify-between gap-5"
                >
                  <div className="space-y-3">
                    <div className="flex items-center gap-1" aria-label="5 out of 5 stars">
                      {[1, 2, 3, 4, 5].map((n) => (
                        <Star
                          key={n}
                          className="w-3.5 h-3.5 fill-[#C8922E] text-[#C8922E]"
                        />
                      ))}
                    </div>
                    <p className="text-sm leading-relaxed text-[#2D0A18]">
                      “{item.quote}”
                    </p>
                  </div>
                  <footer className="pt-3 border-t border-[#F2BDD2] text-xs">
                    <div className="font-semibold text-[#5C0A2B]">{item.author}</div>
                    <div className="text-[#7D4B60]">{item.city}</div>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>

          {/* Standard Pillars */}
          <div className="border-t border-[#F2BDD2] pt-12">
            <div className="max-w-2xl mb-8">
              <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#5C0A2B]">
                {t.atelierTitle}
              </h3>
              <p className="mt-2 text-sm text-[#7D4B60]">{t.atelierSubtitle}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="space-y-2">
                <h4 className="text-sm font-semibold text-[#5C0A2B]">
                  01. Verified Atelier Provenance
                </h4>
                <p className="text-sm leading-relaxed text-[#4F1029]">
                  Every dress, timepiece, flacon, and leather carryall passes physical finish inspection at our Dhaka curation hub before dispatch.
                </p>
              </div>
              <div className="space-y-2">
                <h4 className="text-sm font-semibold text-[#5C0A2B]">
                  02. Nationwide Express & COD
                </h4>
                <p className="text-sm leading-relaxed text-[#4F1029]">
                  24-hour doorstep delivery across Dhaka Metro (complimentary over ৳5,000) and 48–72 hour insured courier to Chattogram, Sylhet, and beyond.
                </p>
              </div>
              <div className="space-y-2">
                <h4 className="text-sm font-semibold text-[#5C0A2B]">
                  03. 7-Day Privilege Return
                </h4>
                <p className="text-sm leading-relaxed text-[#4F1029]">
                  Inspect your order upon arrival with Cash on Delivery. Unopened or unworn pieces qualify for seamless doorstep pickup within 7 days.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-gradient-to-b from-[#FFD4E4] via-[#FFC5DA] to-[#FFBCD4] text-[#4F1029] border-t-2 border-[#DFB256]/70">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-[#DFB256]/45">
            <div className="md:col-span-6 space-y-3">
              <div className="inline-flex items-center gap-3">
                <BrandLogo
                  preset={storeSettings.logoPreset}
                  customLogoUrl={storeSettings.customLogoUrl}
                  storeName={storeSettings.storeName}
                  size={60}
                  surface="light"
                />
                <BrandWordmark
                  storeName={storeSettings.storeName}
                  surface="light"
                  size="lg"
                />
              </div>
              <p className="text-sm font-semibold text-[#5C0A2B]">
                Prop: Nishat Tasnim
              </p>
              <p className="text-xs text-[#4F1029] max-w-md leading-relaxed">
                {storeSettings.aboutLocation?.trim() || "Gulshan Avenue, Dhaka 1212"} · Curated luxury boutique & nationwide Cash on Delivery across Bangladesh.
              </p>
            </div>

            <div className="md:col-span-3 space-y-2.5 text-xs">
              <div className="uppercase tracking-[0.18em] text-[#A8721A] font-semibold">
                {language === "bn" ? "শপিং" : "Boutique"}
              </div>
              <div className="flex flex-col gap-2 text-[#5C0A2B] font-medium">
                <a href="#collections" className="hover:text-[#C81D5E] transition-colors">
                  {t.navCollections}
                </a>
                <a href="#about" className="hover:text-[#C81D5E] transition-colors">
                  {t.navAbout}
                </a>
                <a href="#video-studio" className="hover:text-[#C81D5E] transition-colors">
                  {t.navVideoStudio}
                </a>
                <button
                  type="button"
                  onClick={onOpenBag}
                  className="text-left hover:text-[#C81D5E] transition-colors cursor-pointer"
                >
                  {t.bag}
                </button>
              </div>
            </div>

            <div className="md:col-span-3 space-y-2.5 text-xs">
              <div className="uppercase tracking-[0.18em] text-[#A8721A] font-semibold">
                {language === "bn" ? "কাস্টমার সার্ভিস ও অ্যাডমিন" : "Service & Admin"}
              </div>
              <div className="flex flex-col gap-2 text-[#5C0A2B] font-medium">
                <a
                  href={buildWhatsAppUrl(
                    storeSettings.whatsappNumber,
                    storeSettings.aboutPhone,
                    `Hello ${storeSettings.storeName}, I have an order inquiry.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#0E7468] hover:text-[#128C7E] font-semibold transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>
                    {language === "bn" ? "WhatsApp কল ও চ্যাট" : "WhatsApp Call & Chat"}
                  </span>
                </a>
                <a
                  href={buildTelUrl(
                    storeSettings.whatsappNumber,
                    storeSettings.aboutPhone
                  )}
                  className="inline-flex items-center gap-1.5 hover:text-[#C81D5E] transition-colors"
                >
                  <PhoneCall className="w-3.5 h-3.5 text-[#C2255C]" />
                  <span>
                    {getDisplayWhatsAppNumber(
                      storeSettings.whatsappNumber,
                      storeSettings.aboutPhone
                    )}
                  </span>
                </a>
                <button
                  type="button"
                  onClick={onOpenTrackOrder}
                  className="text-left hover:text-[#C81D5E] transition-colors cursor-pointer"
                >
                  {t.navTrackOrder}
                </button>
                <button
                  type="button"
                  onClick={onOpenEditStore}
                  className="inline-flex items-center gap-1.5 text-left text-[#5C0A2B] hover:text-[#C81D5E] transition-colors cursor-pointer"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-[#A8721A]" />
                  <span>{t.navEditStore}</span>
                </button>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-[#5C0A2B]">
            <span>© 2026 {storeSettings.storeName}. All rights reserved.</span>
            <span className="font-semibold text-[#A8721A]">Prop: Nishat Tasnim</span>
          </div>
        </div>
      </footer>
    </>
  );
};
