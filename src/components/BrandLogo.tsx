import React from "react";
import { LogoPreset } from "../types/store";

export const SIGNATURE_LOGO_URL =
  "/assets/aistudio/WhatsApp_Image_2026-12-06_at_12.33.21_PM_48e7d550.jpeg";

interface BrandLogoProps {
  preset: LogoPreset;
  customLogoUrl?: string;
  storeName: string;
  size?: number;
  surface?: "light" | "dark";
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  preset,
  customLogoUrl,
  storeName,
  size = 34,
  surface = "light",
}) => {
  if (customLogoUrl) {
    const isDark = surface === "dark";
    return (
      <div
        style={{ width: size, height: size }}
        className={`rounded-full overflow-hidden bg-[#FFC6DC] shrink-0 flex items-center justify-center shadow-xs ${
          isDark
            ? "ring-1 ring-[#DFB256]/70"
            : "ring-1 ring-[#DFB256]/55"
        }`}
      >
        <img
          src={customLogoUrl}
          alt={`${storeName} logo`}
          referrerPolicy="no-referrer"
          className="w-full h-full object-contain scale-[1.08]"
        />
      </div>
    );
  }

  const isDark = surface === "dark";
  const frameStroke = isDark ? "#F9A8C6" : "#5C0A2B";
  const innerStroke = isDark ? "#FFE4EE" : "#C8922E";
  const roseAccent = isDark ? "#F9A8C6" : "#C81D5E";
  const emblemFill = isDark ? "#4A0A24" : "#FFEAF2";
  const glyphStroke = isDark ? "#FFFFFF" : "#5C0A2B";

  if (preset === "arch") {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 40 40"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="2"
          y="2"
          width="36"
          height="36"
          rx="18"
          fill={emblemFill}
          stroke={frameStroke}
          strokeWidth="1.25"
        />
        <path
          d="M12.5 28V17.5C12.5 13.36 15.86 10 20 10C24.14 10 27.5 13.36 27.5 17.5V28"
          stroke={roseAccent}
          strokeWidth="1.35"
          strokeLinecap="round"
        />
        <path
          d="M15.8 27L20 14.5L24.2 27"
          stroke={glyphStroke}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <line
          x1="17"
          y1="22.8"
          x2="23"
          y2="22.8"
          stroke={innerStroke}
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <circle cx="20" cy="7.2" r="1.25" fill={roseAccent} />
      </svg>
    );
  }

  if (preset === "seal") {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 40 40"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <circle cx="20" cy="20" r="18" fill={emblemFill} stroke={frameStroke} strokeWidth="1.3" />
        <circle
          cx="20"
          cy="20"
          r="14.8"
          stroke={innerStroke}
          strokeWidth="0.85"
          strokeDasharray="2 1.8"
        />
        <path
          d="M14 27L20 11.5L26 27"
          stroke={glyphStroke}
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M16.2 21.8C17.4 22.4 18.7 22.6 20 22.6C21.3 22.6 22.6 22.4 23.8 21.8"
          stroke={roseAccent}
          strokeWidth="1.35"
          strokeLinecap="round"
        />
        <path
          d="M18.2 8.8L20 7.2L21.8 8.8"
          stroke={roseAccent}
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  // Default: Araizi-Style Botanical Rose & Crescent Luxury Crest
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      {/* Soft Blush / Maroon Medallion Base */}
      <circle cx="20" cy="20" r="18" fill={emblemFill} stroke={frameStroke} strokeWidth="1.35" />
      <circle
        cx="20"
        cy="20"
        r="15.2"
        stroke={innerStroke}
        strokeWidth="0.8"
        strokeOpacity="0.85"
      />
      {/* Delicate 3-Petal Botanical Crown */}
      <path
        d="M20 7.4C20 7.4 18.2 9.8 18.2 11.3C18.2 12.2 19 12.8 20 12.8C21 12.8 21.8 12.2 21.8 11.3C21.8 9.8 20 7.4 20 7.4Z"
        fill={roseAccent}
      />
      <path
        d="M17.6 11.8C16.2 10.6 14.5 10.9 14.2 11.8C14.7 12.7 16.4 13.1 17.8 12.6"
        stroke={roseAccent}
        strokeWidth="1.15"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M22.4 11.8C23.8 10.6 25.5 10.9 25.8 11.8C25.3 12.7 23.6 13.1 22.2 12.6"
        stroke={roseAccent}
        strokeWidth="1.15"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Serif Architectural Monogram 'A' */}
      <path
        d="M13.8 28.2L20 14.4L26.2 28.2"
        stroke={glyphStroke}
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Graceful Curved Rose Crossbar & Serif Feet */}
      <path
        d="M16.2 23.4C17.4 24.1 18.7 24.4 20 24.4C21.3 24.4 22.6 24.1 23.8 23.4"
        stroke={roseAccent}
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <line x1="12.2" y1="28.2" x2="15.4" y2="28.2" stroke={frameStroke} strokeWidth="1.2" strokeLinecap="round" />
      <line x1="24.6" y1="28.2" x2="27.8" y2="28.2" stroke={frameStroke} strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
};

interface BrandWordmarkProps {
  storeName: string;
  surface?: "light" | "dark";
  size?: "sm" | "md" | "lg";
}

export const BrandWordmark: React.FC<BrandWordmarkProps> = ({
  storeName,
  surface = "light",
  size = "md",
}) => {
  const cleanName = (storeName || "ÁURA AVENUE").trim();
  const parts = cleanName.split(/\s+/);
  const firstWord = parts[0] || "ÁURA";
  const restWords = parts.slice(1).join(" ");
  const isDark = surface === "dark";

  const sizeClass =
    size === "lg"
      ? "text-xl sm:text-2xl tracking-[0.16em]"
      : size === "sm"
      ? "text-base tracking-[0.13em]"
      : "text-lg sm:text-[22px] tracking-[0.15em]";

  return (
    <span className={`inline-flex flex-col leading-none select-none ${sizeClass}`}>
      <span className="font-serif font-semibold uppercase whitespace-nowrap">
        <span className={isDark ? "text-white" : "text-[#5C0A2B]"}>{firstWord}</span>
        {restWords && (
          <>
            {" "}
            <span className={isDark ? "text-[#FFD1E2]" : "text-[#C81D5E]"}>
              {restWords}
            </span>
          </>
        )}
      </span>
      <span
        aria-hidden="true"
        className={`mt-1 h-[1.5px] w-full rounded-full ${
          isDark
            ? "bg-gradient-to-r from-[#DFB256] via-[#FFD1E2] to-transparent"
            : "bg-gradient-to-r from-[#5C0A2B] via-[#C81D5E] to-[#C8922E]"
        }`}
      />
    </span>
  );
};
