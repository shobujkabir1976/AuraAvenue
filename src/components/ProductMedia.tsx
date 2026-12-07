import React, { useEffect, useState } from "react";
import { SvgIllustrationKind } from "../types/store";

interface ProductMediaProps {
  image?: string;
  svgKind?: SvgIllustrationKind;
  alt: string;
  className?: string;
}

function ArchitecturalIllustration({ kind }: { kind: SvgIllustrationKind }) {
  if (kind === "eyewear") {
    return (
      <svg
        viewBox="0 0 400 300"
        className="w-full h-full"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="bg-stone" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F4F1EA" />
            <stop offset="100%" stopColor="#E9E3D5" />
          </linearGradient>
          <linearGradient id="brass-rim" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#B89658" />
            <stop offset="50%" stopColor="#8E6C34" />
            <stop offset="100%" stopColor="#C8A96E" />
          </linearGradient>
        </defs>
        <rect width="400" height="300" fill="url(#bg-stone)" />
        <rect x="44" y="210" width="312" height="34" rx="2" fill="#DDD5C5" />
        <ellipse cx="200" cy="210" rx="115" ry="9" fill="#18181B" fillOpacity="0.08" />
        {/* Temples */}
        <path d="M98 134 L62 118 L54 126" fill="none" stroke="url(#brass-rim)" strokeWidth="2.6" strokeLinecap="round" />
        <path d="M302 134 L338 118 L346 126" fill="none" stroke="url(#brass-rim)" strokeWidth="2.6" strokeLinecap="round" />
        {/* Left & Right Lenses */}
        <circle cx="144" cy="144" r="46" fill="#FFFFFF" fillOpacity="0.45" stroke="url(#brass-rim)" strokeWidth="3.5" />
        <circle cx="256" cy="144" r="46" fill="#FFFFFF" fillOpacity="0.45" stroke="url(#brass-rim)" strokeWidth="3.5" />
        {/* Bridge */}
        <path d="M190 136 Q200 128 210 136" fill="none" stroke="url(#brass-rim)" strokeWidth="3.2" strokeLinecap="round" />
        {/* Lens Reflections */}
        <path d="M118 124 L138 164" stroke="#FFFFFF" strokeOpacity="0.7" strokeWidth="4" strokeLinecap="round" />
        <path d="M230 124 L250 164" stroke="#FFFFFF" strokeOpacity="0.7" strokeWidth="4" strokeLinecap="round" />
        <text x="200" y="268" textAnchor="middle" fill="#6B665E" fontSize="9.5" letterSpacing="3" fontFamily="Plus Jakarta Sans, sans-serif">
          SABAE BETA-TITANIUM · 11G
        </text>
      </svg>
    );
  }

  if (kind === "carafe") {
    return (
      <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
        <defs>
          <linearGradient id="bg-carafe" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F4F1EA" />
            <stop offset="100%" stopColor="#E6E0D2" />
          </linearGradient>
          <linearGradient id="amber-glass" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#A97442" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#6D4422" stopOpacity="0.78" />
          </linearGradient>
        </defs>
        <rect width="400" height="300" fill="url(#bg-carafe)" />
        <rect x="70" y="226" width="260" height="24" rx="2" fill="#D9D1C0" />
        <ellipse cx="200" cy="226" rx="58" ry="8" fill="#18181B" fillOpacity="0.1" />
        {/* Glass Carafe Body */}
        <path
          d="M168 120 L146 210 Q145 224 162 224 L238 224 Q255 224 254 210 L232 120 Z"
          fill="url(#amber-glass)"
          stroke="#5A391E"
          strokeWidth="1.8"
        />
        {/* Handle */}
        <path
          d="M236 136 C268 136 270 198 248 206"
          fill="none"
          stroke="#7C512D"
          strokeWidth="4"
          strokeLinecap="round"
        />
        {/* Travertine Collar */}
        <rect x="163" y="106" width="74" height="20" rx="2" fill="#CFC5B2" stroke="#9D927E" strokeWidth="1.2" />
        {/* Dripper Cone */}
        <path d="M150 62 L250 62 L226 106 L174 106 Z" fill="#FFFFFF" fillOpacity="0.55" stroke="#5A391E" strokeWidth="1.6" />
        <line x1="168" y1="144" x2="156" y2="204" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="3" strokeLinecap="round" />
        <text x="200" y="272" textAnchor="middle" fill="#6B665E" fontSize="9.5" letterSpacing="3" fontFamily="Plus Jakarta Sans, sans-serif">
          BOROSILICATE & TRAVERTINE · 600ML
        </text>
      </svg>
    );
  }

  if (kind === "cashmere") {
    return (
      <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
        <defs>
          <linearGradient id="bg-cashmere" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F5F2EB" />
            <stop offset="100%" stopColor="#EAE4D7" />
          </linearGradient>
          <linearGradient id="weave-fold" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#DED6C6" />
            <stop offset="50%" stopColor="#CFC5B2" />
            <stop offset="100%" stopColor="#E5DFD2" />
          </linearGradient>
        </defs>
        <rect width="400" height="300" fill="url(#bg-cashmere)" />
        {/* Folded Cashmere Layers */}
        <rect x="92" y="88" width="216" height="44" rx="6" fill="#E3DCCE" stroke="#BFB5A2" strokeWidth="1.2" />
        <rect x="84" y="124" width="232" height="46" rx="6" fill="url(#weave-fold)" stroke="#B7AC97" strokeWidth="1.2" />
        <rect x="96" y="162" width="208" height="44" rx="6" fill="#D5CCB9" stroke="#ABA08B" strokeWidth="1.2" />
        {/* Drape Tail */}
        <path d="M126 206 L126 238 M140 206 L140 238 M154 206 L154 238 M168 206 L168 238 M182 206 L182 238" stroke="#ABA08B" strokeWidth="1.5" strokeLinecap="round" />
        <rect x="234" y="136" width="54" height="22" fill="#FAF9F6" stroke="#9A7B3E" strokeWidth="0.9" />
        <text x="261" y="150" textAnchor="middle" fill="#18181B" fontSize="7" letterSpacing="1.6" fontFamily="Plus Jakarta Sans, sans-serif">
          COMO 2-PLY
        </text>
        <text x="200" y="272" textAnchor="middle" fill="#6B665E" fontSize="9.5" letterSpacing="3" fontFamily="Plus Jakarta Sans, sans-serif">
          100% GRADE-A CASHMERE
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
      <defs>
        <linearGradient id="bg-clock" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F4F1EA" />
          <stop offset="100%" stopColor="#E6E0D4" />
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill="url(#bg-clock)" />
      <rect x="78" y="220" width="244" height="24" rx="2" fill="#D7CFC0" />
      <ellipse cx="200" cy="220" rx="68" ry="8" fill="#18181B" fillOpacity="0.12" />
      {/* Solid Monolith Block */}
      <rect x="136" y="76" width="128" height="142" rx="6" fill="#232327" />
      <rect x="142" y="82" width="116" height="130" rx="4" fill="#18181B" stroke="#3F3F46" strokeWidth="1" />
      {/* Dial */}
      <circle cx="200" cy="146" r="44" fill="#18181B" stroke="#9A7B3E" strokeWidth="1.4" />
      <line x1="200" y1="108" x2="200" y2="115" stroke="#D4B475" strokeWidth="2" />
      <line x1="200" y1="177" x2="200" y2="184" stroke="#D4B475" strokeWidth="2" />
      <line x1="162" y1="146" x2="169" y2="146" stroke="#D4B475" strokeWidth="2" />
      <line x1="231" y1="146" x2="238" y2="146" stroke="#D4B475" strokeWidth="2" />
      {/* Hands */}
      <line x1="200" y1="146" x2="200" y2="120" stroke="#FAF9F6" strokeWidth="2.4" strokeLinecap="round" />
      <line x1="200" y1="146" x2="222" y2="156" stroke="#FAF9F6" strokeWidth="2" strokeLinecap="round" />
      <line x1="200" y1="146" x2="184" y2="168" stroke="#9A7B3E" strokeWidth="1.2" strokeLinecap="round" />
      <circle cx="200" cy="146" r="3" fill="#D4B475" />
      <text x="200" y="270" textAnchor="middle" fill="#6B665E" fontSize="9.5" letterSpacing="3" fontFamily="Plus Jakarta Sans, sans-serif">
        ANODIZED ALUMINUM · SWEEP
      </text>
    </svg>
  );
}

export const ProductMedia: React.FC<ProductMediaProps> = ({
  image,
  svgKind,
  alt,
  className = "",
}) => {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [image]);

  if (image && !imgError) {
    return (
      <img
        src={image}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className={`w-full h-full object-cover ${className}`}
      />
    );
  }

  if (svgKind) {
    return <ArchitecturalIllustration kind={svgKind} />;
  }

  return (
    <div className="w-full h-full bg-[#FDF1F4] flex flex-col items-center justify-center p-6 text-center">
      <span className="font-serif text-lg text-[#6E1E3F]">{alt}</span>
      <span className="text-xs uppercase tracking-[0.18em] text-[#C2255C] mt-1">
        ÁURA AVENUE
      </span>
    </div>
  );
};
