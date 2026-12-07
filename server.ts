import express from "express";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import multer from "multer";
import { GoogleGenAI, Type } from "@google/genai";
import { createAdminRouter } from "./server/adminRoutes.ts";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT =
  process.env.NODE_ENV === "production"
    ? Number(process.env.PORT) || 3000
    : 3000;

app.use(express.json({ limit: "10mb" }));
app.use("/api", createAdminRouter());

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 25 * 1024 * 1024, // 25 MB limit for inline video analysis
  },
});

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

const videoAnalysisSchema = {
  type: Type.OBJECT,
  properties: {
    title: {
      type: Type.STRING,
      description: "Concise identified product name or subject of the video.",
    },
    category: {
      type: Type.STRING,
      description: "Suggested marketplace category (e.g., Horology, Fragrance, Audio, Leather Goods, Botanical Skincare, Lifestyle).",
    },
    summary: {
      type: Type.STRING,
      description: "Clear 2-3 sentence summary of the product and key actions shown in the video.",
    },
    keyMoments: {
      type: Type.ARRAY,
      description: "Chronological key moments observed in the video with timestamps.",
      items: {
        type: Type.OBJECT,
        properties: {
          timestamp: {
            type: Type.STRING,
            description: "Timestamp or range in MM:SS format (e.g., 00:02 - 00:06).",
          },
          observation: {
            type: Type.STRING,
            description: "What is visually or audibly happening at this moment.",
          },
          significance: {
            type: Type.STRING,
            description: "Why this detail matters to a discerning buyer.",
          },
        },
        required: ["timestamp", "observation", "significance"],
      },
    },
    specificationsDetected: {
      type: Type.ARRAY,
      description: "Materials, finishes, dimensions, or features observed in the video.",
      items: {
        type: Type.OBJECT,
        properties: {
          label: { type: Type.STRING },
          detail: { type: Type.STRING },
        },
        required: ["label", "detail"],
      },
    },
    qualityAndAuthenticity: {
      type: Type.OBJECT,
      properties: {
        craftsmanshipNotes: {
          type: Type.STRING,
          description: "Assessment of build quality, finish, stitching, glasswork, or acoustics shown.",
        },
        conditionAssessment: {
          type: Type.STRING,
          description: "Observed physical condition and packaging presentation.",
        },
      },
      required: ["craftsmanshipNotes", "conditionAssessment"],
    },
    pros: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "Strengths or standout details visible in the footage.",
    },
    considerations: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "Things a buyer should verify or keep in mind based on the footage.",
    },
    buyerVerdict: {
      type: Type.STRING,
      description: "Concise final editorial recommendation for shoppers.",
    },
  },
  required: [
    "title",
    "category",
    "summary",
    "keyMoments",
    "specificationsDetected",
    "qualityAndAuthenticity",
    "pros",
    "considerations",
    "buyerVerdict",
  ],
};

function mapGeminiError(err: unknown): { status: number; message: string; hint?: string } {
  const rawMessage = err instanceof Error ? err.message : String(err);
  const lower = rawMessage.toLowerCase();

  if (lower.includes("resource_exhausted") || lower.includes("429") || lower.includes("quota")) {
    return {
      status: 429,
      message: "Gemini API rate limit or quota reached. Please wait a moment and try again.",
      hint: "Check your API key quota in Settings > Secrets if the limit persists.",
    };
  }
  if (lower.includes("permission_denied") || lower.includes("403") || lower.includes("api_key_invalid") || lower.includes("api key")) {
    return {
      status: 403,
      message: "Gemini API authentication failed or the API key is missing/invalid.",
      hint: "Check or update GEMINI_API_KEY in the Settings > Secrets panel.",
    };
  }
  if (lower.includes("not_found") || lower.includes("404")) {
    return {
      status: 404,
      message: "The requested Gemini model was not found or is unavailable for this key.",
      hint: "Verify your API key in Settings > Secrets.",
    };
  }
  return {
    status: 500,
    message: rawMessage || "Video analysis failed due to an unexpected server error.",
  };
}

app.post("/api/analyze-video", upload.single("video"), async (req, res) => {
  try {
    if (!process.env.GEMINI_API_KEY) {
      res.status(500).json({
        error: "GEMINI_API_KEY is not configured on the server.",
        hint: "Please configure GEMINI_API_KEY in the Settings > Secrets panel.",
      });
      return;
    }

    const file = req.file;
    if (!file) {
      res.status(400).json({ error: "No video file uploaded. Please attach an MP4, WebM, or MOV video." });
      return;
    }

    if (!file.mimetype.startsWith("video/")) {
      res.status(400).json({ error: `Unsupported file type (${file.mimetype}). Please upload a valid video file.` });
      return;
    }

    const userPrompt = typeof req.body?.prompt === "string" ? req.body.prompt.trim() : "";
    const focusArea = typeof req.body?.focusArea === "string" ? req.body.focusArea.trim() : "comprehensive";
    const language = req.body?.language === "bn" ? "Bengali (Bangla)" : "English";

    const focusInstruction =
      focusArea === "authenticity"
        ? "Prioritize inspecting craftsmanship, materials, seams, engravings, labels, and packaging authenticity markers."
        : focusArea === "specs"
        ? "Prioritize extracting technical specifications, dimensions, controls, materials, and demonstrable product features."
        : "Provide a balanced product inspection covering key timestamps, material quality, specifications, and buyer takeaways.";

    const promptText = [
      `Analyze this product video for an ÁURA AVENUE luxury marketplace shopper.`,
      focusInstruction,
      userPrompt ? `Specific shopper question to address prominently in the summary and verdict: "${userPrompt}"` : "",
      `Write all field values in natural, refined ${language}.`,
    ]
      .filter(Boolean)
      .join(" ");

    const videoPart = {
      inlineData: {
        mimeType: file.mimetype,
        data: file.buffer.toString("base64"),
      },
    };

    const response = await ai.models.generateContent({
      model: "gemini-4-hydrogen",
      contents: {
        parts: [videoPart, { text: promptText }],
      },
      config: {
        systemInstruction:
          "You are the Lead Product Curator & Inspection Specialist for ÁURA AVENUE, a luxury e-commerce marketplace. Examine every frame and audio cue in the uploaded video carefully, cite accurate timestamps, avoid inventing unseen details, and deliver concise, structured insights.",
        responseMimeType: "application/json",
        responseSchema: videoAnalysisSchema,
      },
    });

    const rawText = (response.text ?? "").trim();
    if (!rawText) {
      res.status(502).json({ error: "Gemini returned an empty response for this video." });
      return;
    }

    const parsed = JSON.parse(rawText);
    res.json({
      model: "gemini-4-hydrogen",
      fileName: file.originalname,
      fileSizeBytes: file.size,
      analysis: parsed,
    });
  } catch (err) {
    console.error("Video analysis error:", err);
    const mapped = mapGeminiError(err);
    res.status(mapped.status).json({
      error: mapped.message,
      hint: mapped.hint,
    });
  }
});

app.use((err: unknown, _req: express.Request, res: express.Response, next: express.NextFunction) => {
  if (err instanceof multer.MulterError) {
    if (err.code === "LIMIT_FILE_SIZE") {
      res.status(413).json({ error: "Video exceeds the 25 MB upload limit. Please trim or compress the clip and try again." });
      return;
    }
    res.status(400).json({ error: err.message });
    return;
  }
  next(err);
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`ÁURA AVENUE server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
