import React, { useRef, useState } from "react";
import {
  Upload,
  Film,
  Play,
  AlertCircle,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Loader2,
  Download,
} from "lucide-react";
import { Language, Product, VideoAnalysisResult } from "../types/store";
import { TRANSLATIONS } from "../i18n/translations";
import {
  HERO_IMAGE,
  PRODUCT_SHOWCASE_VIDEO_URL,
  formatBdt,
} from "../data/catalog";

interface VideoAnalyzerSectionProps {
  language: Language;
  featuredProduct: Product | null;
}

const SHOWCASE_CHAPTERS = [
  { ts: "0:00", labelEn: "Signature Intro", labelBn: "সূচনা" },
  { ts: "0:03", labelEn: "Silk Gown", labelBn: "সিল্ক গাউন" },
  { ts: "0:05", labelEn: "Zari Jamdani", labelBn: "জরি জামদানি" },
  { ts: "0:08", labelEn: "Smoked Oud", labelBn: "স্মোকড উদ" },
  { ts: "0:11", labelEn: "Calfskin Tote", labelBn: "লেদার টোট" },
];

function parseTimestampToSeconds(ts: string): number {
  const match = ts.match(/(\d{1,2}):(\d{2})/);
  if (!match) return 0;
  return parseInt(match[1], 10) * 60 + parseInt(match[2], 10);
}

async function createSampleProductVideo(product: Product): Promise<File> {
  const canvas = document.createElement("canvas");
  canvas.width = 640;
  canvas.height = 360;
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    throw new Error("Canvas 2D context is unavailable in this browser.");
  }

  let loadedImg: HTMLImageElement | null = null;
  if (product.image) {
    loadedImg = await new Promise<HTMLImageElement | null>((resolve) => {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () => resolve(img);
      img.onerror = () => resolve(null);
      img.src = product.image!;
    });
  }

  const stream = canvas.captureStream(24);
  const mimeType = MediaRecorder.isTypeSupported("video/webm;codecs=vp9")
    ? "video/webm;codecs=vp9"
    : MediaRecorder.isTypeSupported("video/webm")
    ? "video/webm"
    : "";

  if (!mimeType) {
    throw new Error("This browser does not support WebM video recording. Please upload an MP4 or WebM file instead.");
  }

  const recorder = new MediaRecorder(stream, { mimeType });
  const chunks: BlobPart[] = [];
  recorder.ondataavailable = (e) => {
    if (e.data.size > 0) chunks.push(e.data);
  };

  const recordingDone = new Promise<Blob>((resolve) => {
    recorder.onstop = () => resolve(new Blob(chunks, { type: "video/webm" }));
  });

  recorder.start(200);

  const totalFrames = 96; // 4 seconds at 24fps
  for (let frame = 0; frame < totalFrames; frame++) {
    const progress = frame / totalFrames;

    // Soft blush backdrop
    ctx.fillStyle = "#FDF1F4";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Subtle rose-hairline frame
    ctx.strokeStyle = "#F3C6D6";
    ctx.lineWidth = 2;
    ctx.strokeRect(16, 16, canvas.width - 32, canvas.height - 32);

    // Left product visual pane with slow studio pan
    if (loadedImg) {
      const scale = 1 + progress * 0.08;
      const drawW = 280 * scale;
      const drawH = 210 * scale;
      ctx.save();
      ctx.beginPath();
      ctx.rect(32, 68, 280, 220);
      ctx.clip();
      ctx.drawImage(
        loadedImg,
        32 - (drawW - 280) / 2,
        68 - (drawH - 220) / 2,
        drawW,
        drawH
      );
      ctx.restore();
    } else {
      ctx.fillStyle = "#FCE4EC";
      ctx.fillRect(32, 68, 280, 220);
    }

    // Right studio specification slate animating across frames
    ctx.fillStyle = "#6E1E3F";
    ctx.font = "600 11px sans-serif";
    ctx.fillText("ÁURA AVENUE · STUDIO INSPECTION", 336, 78);

    ctx.font = "600 20px Georgia, serif";
    ctx.fillText(product.name.slice(0, 28), 336, 112);

    ctx.fillStyle = "#C2255C";
    ctx.font = "500 13px monospace";
    ctx.fillText(`${formatBdt(product.priceBdt)} · ${product.atelier}`, 336, 140);

    // Reveal specs progressively across the 4-second clip
    const specsToShow = Math.min(
      product.specs.length,
      Math.floor(progress * (product.specs.length + 1))
    );
    for (let i = 0; i < specsToShow; i++) {
      const spec = product.specs[i];
      const y = 178 + i * 32;
      ctx.fillStyle = "#7A5C69";
      ctx.font = "600 10px sans-serif";
      ctx.fillText(spec.label.toUpperCase(), 336, y);
      ctx.fillStyle = "#2A1821";
      ctx.font = "500 12px sans-serif";
      ctx.fillText(spec.value.slice(0, 32), 336, y + 14);
    }

    // Progress bar at bottom
    ctx.fillStyle = "#F3C6D6";
    ctx.fillRect(32, 318, 576, 3);
    ctx.fillStyle = "#C2255C";
    ctx.fillRect(32, 318, 576 * progress, 3);

    await new Promise((r) => setTimeout(r, 38));
  }

  recorder.stop();
  const blob = await recordingDone;
  return new File([blob], `${product.id}-studio-clip.webm`, {
    type: "video/webm",
  });
}

export const VideoAnalyzerSection: React.FC<VideoAnalyzerSectionProps> = ({
  language,
  featuredProduct,
}) => {
  const t = TRANSLATIONS[language];
  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [videoUrl, setVideoUrl] = useState<string>(PRODUCT_SHOWCASE_VIDEO_URL);
  const [isUsingShowcase, setIsUsingShowcase] = useState<boolean>(true);
  const [focusArea, setFocusArea] = useState<
    "comprehensive" | "authenticity" | "specs"
  >("comprehensive");
  const [question, setQuestion] = useState("");
  const [isGeneratingClip, setIsGeneratingClip] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [errorMsg, setErrorMsg] = useState<{ error: string; hint?: string } | null>(
    null
  );
  const [result, setResult] = useState<VideoAnalysisResult | null>(null);

  const attachFile = (file: File) => {
    if (videoUrl && videoUrl.startsWith("blob:")) {
      URL.revokeObjectURL(videoUrl);
    }
    setVideoFile(file);
    setVideoUrl(URL.createObjectURL(file));
    setIsUsingShowcase(false);
    setErrorMsg(null);
    setResult(null);
  };

  const handleUseBuiltInShowcase = () => {
    if (videoUrl && videoUrl.startsWith("blob:")) {
      URL.revokeObjectURL(videoUrl);
    }
    setVideoFile(null);
    setVideoUrl(PRODUCT_SHOWCASE_VIDEO_URL);
    setIsUsingShowcase(true);
    setErrorMsg(null);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) attachFile(file);
  };

  const handleCreateSampleClip = async () => {
    if (!featuredProduct) return;
    setIsGeneratingClip(true);
    setErrorMsg(null);
    try {
      const sampleFile = await createSampleProductVideo(featuredProduct);
      attachFile(sampleFile);
    } catch (err) {
      setErrorMsg({
        error:
          err instanceof Error
            ? err.message
            : "Could not create sample video clip.",
      });
    } finally {
      setIsGeneratingClip(false);
    }
  };

  const handleAnalyze = async () => {
    setIsAnalyzing(true);
    setErrorMsg(null);

    try {
      let targetFile = videoFile;
      if (!targetFile && isUsingShowcase) {
        const vidResp = await fetch(PRODUCT_SHOWCASE_VIDEO_URL);
        if (!vidResp.ok) {
          throw new Error("Could not load curated product showcase video.");
        }
        const blob = await vidResp.blob();
        targetFile = new File([blob], "aura-avenue-showcase.mp4", {
          type: blob.type || "video/mp4",
        });
      }
      if (!targetFile) return;

      const formData = new FormData();
      formData.append("video", targetFile);
      formData.append("focusArea", focusArea);
      formData.append("prompt", question);
      formData.append("language", language);

      const response = await fetch("/api/analyze-video", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();
      if (!response.ok) {
        setErrorMsg({
          error: data.error || "Video analysis failed.",
          hint: data.hint,
        });
        return;
      }

      setResult(data.analysis);
    } catch (err) {
      setErrorMsg({
        error:
          err instanceof Error
            ? err.message
            : "Network error while analyzing video.",
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  const seekToTimestamp = (ts: string) => {
    if (!videoRef.current) return;
    const seconds = parseTimestampToSeconds(ts);
    videoRef.current.currentTime = seconds;
    videoRef.current.play().catch(() => {});
  };

  return (
    <section
      id="video-studio"
      className="bg-[#FFF1F6] border-b border-[#F2BDD2]"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 py-14 lg:py-20">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#A8721A] font-semibold mb-2">
              Buyer & Seller Intelligence
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#5C0A2B]">
              {t.studioTitle}
            </h2>
            <p className="mt-2 text-sm sm:text-[15px] text-[#7A5163] max-w-2xl">
              {t.studioSubtitle}
            </p>
          </div>

          {featuredProduct && (
            <button
              type="button"
              onClick={handleCreateSampleClip}
              disabled={isGeneratingClip || isAnalyzing}
              className="btn-luxury-secondary px-4 py-2.5 text-xs whitespace-nowrap shrink-0 min-h-[42px]"
            >
              {isGeneratingClip ? (
                <Loader2 className="w-4 h-4 animate-spin text-[#C81D5E]" />
              ) : (
                <Film className="w-4 h-4 text-[#C8922E]" />
              )}
              <span>
                {t.generateSampleVideo}: {featuredProduct.name.split(" ").slice(0, 2).join(" ")}
              </span>
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Video Uploader, Preview & Controls */}
          <div className="lg:col-span-5 bg-white border border-[#E8A9C3] rounded-xl p-6 space-y-5 shadow-xs">
            <input
              ref={fileInputRef}
              type="file"
              accept="video/mp4,video/webm,video/quicktime,video/*"
              onChange={handleFileChange}
              className="hidden"
            />

            <div className="space-y-3">
              <div className="aspect-video w-full bg-[#2A0614] rounded-md overflow-hidden border border-[#E8A9C3]">
                <video
                  ref={videoRef}
                  src={videoUrl}
                  poster={isUsingShowcase ? HERO_IMAGE : undefined}
                  controls
                  playsInline
                  preload="metadata"
                  className="w-full h-full object-contain"
                />
              </div>

              {isUsingShowcase && (
                <div className="flex flex-wrap items-center gap-1.5">
                  {SHOWCASE_CHAPTERS.map((chap) => (
                    <button
                      key={chap.ts}
                      type="button"
                      onClick={() => seekToTimestamp(chap.ts)}
                      className="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-medium bg-[#FFF5F8] border border-[#E8B1C7] text-[#5C0A2B] rounded hover:border-[#C8922E] hover:bg-[#FFEAF2] transition-colors cursor-pointer"
                    >
                      <span className="font-mono text-[#C81D5E]">{chap.ts}</span>
                      <span>{language === "bn" ? chap.labelBn : chap.labelEn}</span>
                    </button>
                  ))}
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#7A5163]">
                <span className="truncate font-medium text-[#2D0A18]">
                  {isUsingShowcase
                    ? language === "bn"
                      ? "ÁURA AVENUE প্রোডাক্ট শোকেস ভিডিও (HD)"
                      : "ÁURA AVENUE Product Showcase Video (HD)"
                    : videoFile?.name}
                </span>
                <div className="flex items-center gap-3 shrink-0">
                  {isUsingShowcase ? (
                    <a
                      href={PRODUCT_SHOWCASE_VIDEO_URL}
                      download="aura-avenue-product-showcase.mp4"
                      className="inline-flex items-center gap-1 text-[#5C0A2B] hover:text-[#C81D5E] font-medium"
                    >
                      <Download className="w-3.5 h-3.5 text-[#C8922E]" />
                      <span>{language === "bn" ? "ডাউনলোড" : "Download MP4"}</span>
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={handleUseBuiltInShowcase}
                      className="underline text-[#5C0A2B] hover:text-[#C81D5E] cursor-pointer"
                    >
                      {language === "bn" ? "শোকেস ভিডিও" : "Showcase video"}
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex items-center gap-1 underline text-[#C81D5E] hover:text-[#5C0A2B] cursor-pointer"
                  >
                    <Upload className="w-3 h-3" />
                    <span>{language === "bn" ? "নিজের ভিডিও আপলোড" : "Upload video"}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Focus Segmented Selector */}
            <div>
              <label className="block text-xs font-medium text-[#5C0A2B] mb-2">
                {t.focusLabel}
              </label>
              <div className="grid grid-cols-3 gap-1 p-1 bg-[#FFEAF2] border border-[#F2BDD2] rounded-md">
                {(
                  [
                    { id: "comprehensive", label: t.focusComprehensive },
                    { id: "authenticity", label: t.focusAuthenticity },
                    { id: "specs", label: t.focusSpecs },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setFocusArea(opt.id)}
                    className={`py-2 px-2 text-[11px] sm:text-xs font-medium rounded transition-colors cursor-pointer truncate ${
                      focusArea === opt.id
                        ? "bg-white text-[#5C0A2B] shadow-xs"
                        : "text-[#7A5163] hover:text-[#5C0A2B]"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Optional Prompt */}
            <div>
              <textarea
                rows={2}
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder={t.questionPlaceholder}
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E8A9C3] rounded-md text-[#2D0A18] placeholder:text-[#9E7D8B] focus:border-[#C81D5E] focus:outline-none"
              />
            </div>

            <button
              type="button"
              onClick={handleAnalyze}
              disabled={(!videoFile && !isUsingShowcase) || isAnalyzing}
              className="w-full btn-luxury-primary px-5 py-3 text-sm min-h-[46px]"
            >
              {isAnalyzing ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>{t.analyzingVideo}</span>
                </>
              ) : (
                <>
                  <Play className="w-4 h-4" />
                  <span>{t.analyzeVideoCta}</span>
                </>
              )}
            </button>

            {errorMsg && (
              <div
                role="alert"
                className="p-3.5 bg-[#FEF2F2] border border-[#FECACA] rounded-md text-xs text-[#991B1B] space-y-1"
              >
                <div className="flex items-start gap-2 font-medium">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{errorMsg.error}</span>
                </div>
                {errorMsg.hint && (
                  <p className="pl-6 text-[#7F1D1D]">{errorMsg.hint}</p>
                )}
              </div>
            )}
          </div>

          {/* Right: Structured Video Analysis Report */}
          <div className="lg:col-span-7 bg-white border border-[#E8A9C3] rounded-xl p-6 sm:p-8 min-h-[400px] shadow-xs">
            {isAnalyzing ? (
              <div className="space-y-5 animate-pulse">
                <div className="h-4 w-32 bg-[#FFEAF2] rounded" />
                <div className="h-7 w-2/3 bg-[#FFEAF2] rounded" />
                <div className="h-16 w-full bg-[#FFF5F8] rounded" />
                <div className="grid grid-cols-2 gap-4">
                  <div className="h-24 bg-[#FFF5F8] rounded" />
                  <div className="h-24 bg-[#FFF5F8] rounded" />
                </div>
                <div className="h-28 bg-[#FFF5F8] rounded" />
              </div>
            ) : result ? (
              <div className="space-y-6">
                <div className="pb-4 border-b border-[#F2BDD2]">
                  <div className="text-xs uppercase tracking-[0.16em] text-[#A8721A] font-semibold">
                    {result.category}
                  </div>
                  <h3 className="mt-1 font-serif text-2xl font-semibold text-[#5C0A2B]">
                    {result.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#4A2535]">
                    {result.summary}
                  </p>
                </div>

                {/* Key Moments */}
                {result.keyMoments.length > 0 && (
                  <div>
                    <h4 className="text-xs uppercase tracking-[0.14em] text-[#7A5163] font-semibold mb-3">
                      Key Timestamps Observed
                    </h4>
                    <div className="divide-y divide-[#FFF5F8] border border-[#E8B1C7] rounded-md">
                      {result.keyMoments.map((moment, idx) => (
                        <div
                          key={idx}
                          className="p-3.5 flex flex-col sm:flex-row sm:items-start gap-3"
                        >
                          <button
                            type="button"
                            onClick={() => seekToTimestamp(moment.timestamp)}
                            className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#FFF5F8] hover:bg-[#C81D5E] hover:text-white text-[#5C0A2B] border border-[#E8B1C7] font-mono text-xs rounded transition-colors shrink-0 self-start cursor-pointer"
                          >
                            <Clock className="w-3 h-3" />
                            <span>{moment.timestamp}</span>
                          </button>
                          <div className="text-sm">
                            <p className="font-medium text-[#2D0A18]">
                              {moment.observation}
                            </p>
                            <p className="text-xs text-[#7A5163] mt-0.5">
                              {moment.significance}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Craftsmanship & Specifications */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 bg-[#FFF5F8] border border-[#E8B1C7] rounded-md space-y-2">
                    <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#5C0A2B]">
                      <ShieldCheck className="w-4 h-4 text-[#C8922E]" />
                      <span>Craft & Condition</span>
                    </div>
                    <p className="text-xs leading-relaxed text-[#4A2535]">
                      {result.qualityAndAuthenticity.craftsmanshipNotes}
                    </p>
                    <p className="text-xs leading-relaxed text-[#7A5163]">
                      {result.qualityAndAuthenticity.conditionAssessment}
                    </p>
                  </div>

                  <div className="p-4 bg-[#FFF5F8] border border-[#E8B1C7] rounded-md">
                    <div className="text-xs font-semibold uppercase tracking-wider text-[#5C0A2B] mb-2">
                      Specifications Detected
                    </div>
                    <dl className="space-y-1.5 text-xs">
                      {result.specificationsDetected.map((spec, idx) => (
                        <div key={idx} className="flex justify-between gap-2">
                          <dt className="text-[#7A5163]">{spec.label}</dt>
                          <dd className="text-[#2D0A18] font-medium text-right">
                            {spec.detail}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </div>

                {/* Pros & Considerations */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div className="space-y-1.5">
                    <div className="font-semibold text-[#5C0A2B] uppercase tracking-wider">
                      Highlights
                    </div>
                    <ul className="space-y-1 text-[#4A2535]">
                      {result.pros.map((pro, idx) => (
                        <li key={idx} className="flex items-start gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#C81D5E] shrink-0 mt-0.5" />
                          <span>{pro}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-1.5">
                    <div className="font-semibold text-[#5C0A2B] uppercase tracking-wider">
                      Things to Verify
                    </div>
                    <ul className="space-y-1 text-[#4A2535]">
                      {result.considerations.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-1.5">
                          <span className="text-[#C8922E] font-bold">·</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="p-4 bg-gradient-to-br from-[#5C0A2B] to-[#7A103B] border border-[#DFB256]/45 text-white rounded-md">
                  <div className="text-[11px] uppercase tracking-[0.16em] text-[#E8C06A] mb-1">
                    Curator Verdict
                  </div>
                  <p className="text-sm leading-relaxed">{result.buyerVerdict}</p>
                </div>
              </div>
            ) : (
              <div className="h-full min-h-[340px] flex flex-col items-center justify-center text-center px-4">
                <Film className="w-9 h-9 text-[#C8922E] mb-3" />
                <h3 className="font-serif text-xl font-semibold text-[#5C0A2B]">
                  Ready for Video Inspection
                </h3>
                <p className="mt-2 text-sm text-[#7A5163] max-w-md">
                  Attach a product video on the left—or click “Create Sample Studio Clip”—then run analysis to extract frame-by-frame timestamps, material specs, and buyer takeaways.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
