import crypto from "crypto";
import express, { type Request, type Response, type NextFunction } from "express";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, "..");
const DATA_DIR = path.join(ROOT_DIR, ".aura-data");
const STORE_PATH = path.join(DATA_DIR, "store.json");
const FIREBASE_CONFIG_PATH = path.join(ROOT_DIR, "firebase-applet-config.json");

const OWNER_EMAIL = "shobujkabir1976@gmail.com";
const SESSION_TTL_MS = 24 * 60 * 60 * 1000;
const SESSION_SECRET =
  process.env.ADMIN_SESSION_SECRET || crypto.randomBytes(32).toString("hex");

const ALLOWED_ORDER_STATUSES = [
  "Confirmed",
  "Quality Inspected",
  "Dispatched",
  "Delivered",
] as const;

const ALLOWED_CATEGORIES = [
  "apparel",
  "makeup",
  "skincare",
  "fragrance",
  "electronics",
  "leather",
  "horology",
  "audio",
  "living",
] as const;

const ALLOWED_LOGO_PRESETS = ["crest", "arch", "seal"] as const;
const ALLOWED_FILE_CATEGORIES = [
  "brand-asset",
  "product-media",
  "document",
  "backup",
] as const;

export interface AuthenticatedAdmin {
  id: string;
  name: string;
  username: string;
  role: "owner" | "master" | "staff";
}

interface StaffAdminRecord {
  id: string;
  name: string;
  username: string;
  note: string;
  salt: string;
  hash: string;
  createdBy: string;
  createdAt: string;
}

interface ServerStoreData {
  masterPasscodeHash: {
    salt: string;
    hash: string;
    claimedByName: string;
    claimedAt: string;
  } | null;
  staffAdmins: StaffAdminRecord[];
  storeSettings: Record<string, unknown> | null;
  productsById: Record<string, Record<string, unknown>>;
  deletedProductIds: string[];
  orders: Array<Record<string, unknown>>;
  files: Array<Record<string, unknown>>;
}

const DEFAULT_SERVER_STORE: ServerStoreData = {
  masterPasscodeHash: null,
  staffAdmins: [],
  storeSettings: null,
  productsById: {},
  deletedProductIds: [],
  orders: [],
  files: [],
};

function readFirebaseProjectId(): string {
  try {
    const raw = fs.readFileSync(FIREBASE_CONFIG_PATH, "utf8");
    const parsed = JSON.parse(raw) as { projectId?: string };
    return typeof parsed.projectId === "string" ? parsed.projectId : "";
  } catch {
    return "";
  }
}

const FIREBASE_PROJECT_ID = readFirebaseProjectId();

function ensureStoreFile(): ServerStoreData {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (!fs.existsSync(STORE_PATH)) {
      fs.writeFileSync(STORE_PATH, JSON.stringify(DEFAULT_SERVER_STORE, null, 2));
      return { ...DEFAULT_SERVER_STORE };
    }
    const raw = fs.readFileSync(STORE_PATH, "utf8");
    const parsed = JSON.parse(raw) as Partial<ServerStoreData>;
    return {
      masterPasscodeHash: parsed.masterPasscodeHash ?? null,
      staffAdmins: Array.isArray(parsed.staffAdmins) ? parsed.staffAdmins : [],
      storeSettings:
        parsed.storeSettings && typeof parsed.storeSettings === "object"
          ? parsed.storeSettings
          : null,
      productsById:
        parsed.productsById && typeof parsed.productsById === "object"
          ? parsed.productsById
          : {},
      deletedProductIds: Array.isArray(parsed.deletedProductIds)
        ? parsed.deletedProductIds
        : [],
      orders: Array.isArray(parsed.orders) ? parsed.orders : [],
      files: Array.isArray(parsed.files) ? parsed.files : [],
    };
  } catch {
    return { ...DEFAULT_SERVER_STORE };
  }
}

function writeServerStore(data: ServerStoreData): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  const tmpPath = path.join(DATA_DIR, `store.${process.pid}.tmp`);
  fs.writeFileSync(tmpPath, JSON.stringify(data, null, 2));
  fs.renameSync(tmpPath, STORE_PATH);
}

function clampString(val: unknown, maxLen: number): string {
  return typeof val === "string" ? val.trim().slice(0, maxLen) : "";
}

function sanitizeSafeId(val: unknown, prefix = "item"): string {
  const cleaned =
    typeof val === "string"
      ? val.replace(/[^a-zA-Z0-9_-]/g, "-").slice(0, 128)
      : "";
  return cleaned || `${prefix}-${Date.now()}`;
}

function hashSecret(secret: string): { salt: string; hash: string } {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto.scryptSync(secret, salt, 64).toString("hex");
  return { salt, hash };
}

function verifyScryptSecret(secret: string, salt: string, expectedHex: string): boolean {
  try {
    const derived = crypto.scryptSync(secret, salt, 64);
    const expected = Buffer.from(expectedHex, "hex");
    if (derived.length !== expected.length) return false;
    return crypto.timingSafeEqual(derived, expected);
  } catch {
    return false;
  }
}

function verifyEnvSecret(provided: string, envPasscode: string): boolean {
  const a = crypto.createHash("sha256").update(provided).digest();
  const b = crypto.createHash("sha256").update(envPasscode).digest();
  return crypto.timingSafeEqual(a, b);
}

function signAdminToken(admin: AuthenticatedAdmin): string {
  const now = Date.now();
  const payload = {
    sub: admin.id,
    name: admin.name,
    username: admin.username,
    role: admin.role,
    iat: now,
    exp: now + SESSION_TTL_MS,
  };
  const encoded = Buffer.from(JSON.stringify(payload), "utf8").toString("base64url");
  const sig = crypto
    .createHmac("sha256", SESSION_SECRET)
    .update(encoded)
    .digest("base64url");
  return `${encoded}.${sig}`;
}

function verifyAdminToken(token: string): AuthenticatedAdmin | null {
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [encoded, sig] = parts;
  if (!encoded || !sig) return null;

  const expectedSig = crypto
    .createHmac("sha256", SESSION_SECRET)
    .update(encoded)
    .digest("base64url");

  const sigBuf = Buffer.from(sig, "utf8");
  const expectedBuf = Buffer.from(expectedSig, "utf8");
  if (sigBuf.length !== expectedBuf.length) return null;
  if (!crypto.timingSafeEqual(sigBuf, expectedBuf)) return null;

  try {
    const payload = JSON.parse(
      Buffer.from(encoded, "base64url").toString("utf8")
    ) as {
      sub?: string;
      name?: string;
      username?: string;
      role?: "owner" | "master" | "staff";
      exp?: number;
    };
    if (!payload.sub || !payload.exp || payload.exp < Date.now()) {
      return null;
    }
    if (!payload.role || !["owner", "master", "staff"].includes(payload.role)) {
      return null;
    }
    return {
      id: payload.sub,
      name: payload.name || "Admin",
      username: payload.username || "admin",
      role: payload.role,
    };
  } catch {
    return null;
  }
}

let cachedGoogleCerts: { certs: Record<string, string>; expiresAt: number } = {
  certs: {},
  expiresAt: 0,
};

async function getGooglePublicCerts(): Promise<Record<string, string>> {
  if (Date.now() < cachedGoogleCerts.expiresAt && Object.keys(cachedGoogleCerts.certs).length > 0) {
    return cachedGoogleCerts.certs;
  }
  const resp = await fetch(
    "https://www.googleapis.com/robot/v1/metadata/x509/securetoken@system.gserviceaccount.com"
  );
  if (!resp.ok) {
    throw new Error("Failed to fetch Google certificates");
  }
  const certs = (await resp.json()) as Record<string, string>;
  const cacheControl = resp.headers.get("cache-control") || "";
  const match = cacheControl.match(/max-age=(\d+)/i);
  const maxAgeSec = match ? Number(match[1]) : 3600;
  cachedGoogleCerts = {
    certs,
    expiresAt: Date.now() + Math.max(60, maxAgeSec) * 1000,
  };
  return certs;
}

async function verifyFirebaseOwnerToken(idToken: string): Promise<AuthenticatedAdmin | null> {
  if (!FIREBASE_PROJECT_ID) return null;
  const parts = idToken.split(".");
  if (parts.length !== 3) return null;
  const [headerB64, payloadB64, sigB64] = parts;

  try {
    const header = JSON.parse(
      Buffer.from(headerB64, "base64url").toString("utf8")
    ) as { alg?: string; kid?: string };
    if (header.alg !== "RS256" || !header.kid) return null;

    const certs = await getGooglePublicCerts();
    const cert = certs[header.kid];
    if (!cert) return null;

    const verifier = crypto.createVerify("RSA-SHA256");
    verifier.update(`${headerB64}.${payloadB64}`);
    const sigBuf = Buffer.from(sigB64, "base64url");
    if (!verifier.verify(cert, sigBuf)) return null;

    const payload = JSON.parse(
      Buffer.from(payloadB64, "base64url").toString("utf8")
    ) as {
      aud?: string;
      iss?: string;
      sub?: string;
      exp?: number;
      iat?: number;
      email?: string;
      email_verified?: boolean;
      name?: string;
    };

    const nowSec = Math.floor(Date.now() / 1000);
    if (
      payload.aud !== FIREBASE_PROJECT_ID ||
      payload.iss !== `https://securetoken.google.com/${FIREBASE_PROJECT_ID}` ||
      !payload.sub ||
      !payload.exp ||
      payload.exp < nowSec ||
      !payload.iat ||
      payload.iat > nowSec + 300 ||
      payload.email_verified !== true ||
      !payload.email ||
      payload.email.toLowerCase() !== OWNER_EMAIL
    ) {
      return null;
    }

    return {
      id: payload.sub,
      name: payload.name || "Store Owner",
      username: payload.email,
      role: "owner",
    };
  } catch {
    return null;
  }
}

async function resolveAdminFromRequest(req: Request): Promise<AuthenticatedAdmin | null> {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return null;
  }
  const token = authHeader.slice(7).trim();
  if (!token) return null;

  const customAdmin = verifyAdminToken(token);
  if (customAdmin) return customAdmin;

  return verifyFirebaseOwnerToken(token);
}

interface RequestWithAdmin extends Request {
  admin?: AuthenticatedAdmin;
}

async function requireAdminAuth(
  req: RequestWithAdmin,
  res: Response,
  next: NextFunction
): Promise<void> {
  const admin = await resolveAdminFromRequest(req);
  if (!admin) {
    res.status(401).json({ error: "Admin authentication required." });
    return;
  }
  req.admin = admin;
  next();
}

const loginFailuresByIp = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = loginFailuresByIp.get(ip);
  if (!entry || entry.resetAt < now) {
    return true;
  }
  return entry.count < 12;
}

function recordLoginFailure(ip: string): void {
  const now = Date.now();
  const entry = loginFailuresByIp.get(ip);
  if (!entry || entry.resetAt < now) {
    loginFailuresByIp.set(ip, { count: 1, resetAt: now + 10 * 60 * 1000 });
  } else {
    entry.count += 1;
  }
}

function clearLoginFailures(ip: string): void {
  loginFailuresByIp.delete(ip);
}

function sanitizeProductBody(raw: Record<string, unknown>): Record<string, unknown> {
  const safeId = sanitizeSafeId(raw.id, "aura-custom");
  const category =
    typeof raw.category === "string" &&
    (ALLOWED_CATEGORIES as readonly string[]).includes(raw.category)
      ? raw.category
      : "apparel";

  const rawVariants = Array.isArray(raw.variants) ? raw.variants.slice(0, 10) : [];
  const variants =
    rawVariants.length > 0
      ? rawVariants.map((v, idx) => {
          const item = (v && typeof v === "object" ? v : {}) as Record<string, unknown>;
          const cleanedVariant: Record<string, unknown> = {
            id: clampString(item.id, 80) || `var-${idx}`,
            label: clampString(item.label, 80) || "Standard",
            swatchHex: clampString(item.swatchHex, 20) || "#C2255C",
            priceDelta: Number(item.priceDelta) || 0,
          };
          if (typeof item.image === "string" && item.image.trim().length > 0) {
            cleanedVariant.image = item.image.trim().slice(0, 450000);
          }
          return cleanedVariant;
        })
      : [
          {
            id: "standard-edition",
            label: "Standard Edition",
            swatchHex: "#C2255C",
            priceDelta: 0,
          },
        ];

  const rawSpecs = Array.isArray(raw.specs) ? raw.specs.slice(0, 12) : [];
  const specs = rawSpecs.map((s) => {
    const item = (s && typeof s === "object" ? s : {}) as Record<string, unknown>;
    return {
      label: clampString(item.label, 80) || "Detail",
      value: clampString(item.value, 160) || "-",
    };
  });

  const clean: Record<string, unknown> = {
    id: safeId,
    name: clampString(raw.name, 140) || "Untitled Edition",
    nameBn:
      clampString(raw.nameBn, 160) ||
      clampString(raw.name, 160) ||
      "নতুন পণ্য",
    atelier: clampString(raw.atelier, 120) || "ÁURA Atelier",
    category,
    priceBdt: Math.max(0, Number(raw.priceBdt) || 0),
    rating: Math.min(5, Math.max(0, Number(raw.rating) || 5)),
    reviewCount: Math.max(0, Math.round(Number(raw.reviewCount) || 0)),
    stock: Math.max(0, Math.round(Number(raw.stock) || 0)),
    description: clampString(raw.description, 1200) || "Curated luxury piece.",
    descriptionBn:
      clampString(raw.descriptionBn, 1200) ||
      clampString(raw.description, 1200) ||
      "প্রিমিয়াম কালেকশন।",
    variants,
    specs,
    deliveryNote:
      clampString(raw.deliveryNote, 240) ||
      "Express courier · Cash on Delivery available",
    reviews: Array.isArray(raw.reviews) ? raw.reviews.slice(0, 30) : [],
  };

  if (raw.compareAtBdt !== undefined && Number(raw.compareAtBdt) > 0) {
    clean.compareAtBdt = Number(raw.compareAtBdt);
  }
  if (typeof raw.tag === "string" && raw.tag.trim()) {
    clean.tag = clampString(raw.tag, 40);
  }
  if (typeof raw.image === "string" && raw.image.trim()) {
    clean.image = raw.image.trim().slice(0, 450000);
  }
  if (
    typeof raw.svgKind === "string" &&
    ["eyewear", "carafe", "cashmere", "deskclock"].includes(raw.svgKind)
  ) {
    clean.svgKind = raw.svgKind;
  }

  return clean;
}

function sanitizeSettingsBody(raw: Record<string, unknown>): Record<string, unknown> {
  const logoPreset =
    typeof raw.logoPreset === "string" &&
    (ALLOWED_LOGO_PRESETS as readonly string[]).includes(raw.logoPreset)
      ? raw.logoPreset
      : "crest";

  const clean: Record<string, unknown> = {
    storeName: clampString(raw.storeName, 80) || "ÁURA AVENUE",
    logoPreset,
    announcementEn: clampString(raw.announcementEn, 240),
    announcementBn: clampString(raw.announcementBn, 240),
    heroHeadlineEn: clampString(raw.heroHeadlineEn, 160),
    heroHeadlineBn: clampString(raw.heroHeadlineBn, 160),
    heroSubcopyEn: clampString(raw.heroSubcopyEn, 500),
    heroSubcopyBn: clampString(raw.heroSubcopyBn, 500),
    restrictEditToAdmins:
      raw.restrictEditToAdmins === undefined ? true : Boolean(raw.restrictEditToAdmins),
  };

  if (typeof raw.customLogoUrl === "string" && raw.customLogoUrl.trim()) {
    clean.customLogoUrl = raw.customLogoUrl.trim().slice(0, 450000);
  }
  if (Array.isArray(raw.heroSlides) && raw.heroSlides.length > 0) {
    const safeSlides = raw.heroSlides
      .filter(
        (s): s is Record<string, unknown> =>
          Boolean(s && typeof s === "object" && typeof (s as Record<string, unknown>).src === "string")
      )
      .slice(0, 8)
      .map((s, idx) => ({
        id: clampString(s.id, 80) || `slide-${idx + 1}`,
        src: String(s.src).trim().slice(0, 450000),
        alt: clampString(s.alt || s.captionEn || "ÁURA AVENUE slide", 240),
        captionEn: clampString(s.captionEn || `Editorial Slide ${idx + 1}`, 140),
        captionBn: clampString(s.captionBn || s.captionEn || `স্লাইড ${idx + 1}`, 140),
      }))
      .filter((s) => s.src.length > 0);
    if (safeSlides.length > 0) {
      clean.heroSlides = safeSlides;
    }
  }
  if (typeof raw.aboutTitleEn === "string") {
    clean.aboutTitleEn = clampString(raw.aboutTitleEn, 160);
  }
  if (typeof raw.aboutTitleBn === "string") {
    clean.aboutTitleBn = clampString(raw.aboutTitleBn, 160);
  }
  if (typeof raw.aboutStoryEn === "string") {
    clean.aboutStoryEn = clampString(raw.aboutStoryEn, 1500);
  }
  if (typeof raw.aboutStoryBn === "string") {
    clean.aboutStoryBn = clampString(raw.aboutStoryBn, 1500);
  }
  if (typeof raw.aboutLocation === "string") {
    clean.aboutLocation = clampString(raw.aboutLocation, 200);
  }
  if (typeof raw.aboutPhone === "string") {
    clean.aboutPhone = clampString(raw.aboutPhone, 120);
  }
  if (typeof raw.whatsappNumber === "string") {
    clean.whatsappNumber = clampString(raw.whatsappNumber, 30);
  }
  if (typeof raw.aboutImageUrl === "string" && raw.aboutImageUrl.trim()) {
    clean.aboutImageUrl = raw.aboutImageUrl.trim().slice(0, 450000);
  }
  return clean;
}

export function createAdminRouter(): express.Router {
  const router = express.Router();

  router.get("/admin-auth/status", (_req, res) => {
    const store = ensureStoreFile();
    const envConfigured = Boolean(process.env.ADMIN_PASSCODE?.trim());
    res.json({
      envConfigured,
      claimed: Boolean(store.masterPasscodeHash),
      staffCount: store.staffAdmins.length,
    });
  });

  router.post("/admin-auth/claim", (req, res) => {
    const ip = req.ip || "unknown";
    if (!checkRateLimit(ip)) {
      res.status(429).json({ error: "Too many attempts. Please wait a few minutes." });
      return;
    }

    const envPass = process.env.ADMIN_PASSCODE?.trim();
    const store = ensureStoreFile();

    if (envPass || store.masterPasscodeHash) {
      res.status(409).json({
        error: "Master admin passcode is already configured. Please sign in instead.",
      });
      return;
    }

    const name = clampString(req.body?.name, 80) || "Store Admin";
    const passcode = typeof req.body?.passcode === "string" ? req.body.passcode.trim() : "";

    if (passcode.length < 6 || passcode.length > 128) {
      res.status(400).json({
        error: "Passcode must be between 6 and 128 characters.",
      });
      return;
    }

    const { salt, hash } = hashSecret(passcode);
    store.masterPasscodeHash = {
      salt,
      hash,
      claimedByName: name,
      claimedAt: new Date().toISOString(),
    };
    writeServerStore(store);
    clearLoginFailures(ip);

    const admin: AuthenticatedAdmin = {
      id: "master",
      name,
      username: "master",
      role: "master",
    };
    const token = signAdminToken(admin);
    res.json({ token, admin });
  });

  router.post("/admin-auth/login", (req, res) => {
    const ip = req.ip || "unknown";
    if (!checkRateLimit(ip)) {
      res.status(429).json({ error: "Too many failed attempts. Please wait 10 minutes." });
      return;
    }

    const rawUsername = clampString(req.body?.username, 64).toLowerCase();
    const passcode = typeof req.body?.passcode === "string" ? req.body.passcode.trim() : "";

    if (!passcode || passcode.length > 128) {
      recordLoginFailure(ip);
      res.status(400).json({ error: "Please enter your passcode." });
      return;
    }

    const store = ensureStoreFile();
    const envPass = process.env.ADMIN_PASSCODE?.trim();

    if (!rawUsername || rawUsername === "master" || rawUsername === "admin") {
      if (envPass) {
        if (verifyEnvSecret(passcode, envPass)) {
          clearLoginFailures(ip);
          const admin: AuthenticatedAdmin = {
            id: "master",
            name: store.masterPasscodeHash?.claimedByName || "Master Admin",
            username: "master",
            role: "master",
          };
          res.json({ token: signAdminToken(admin), admin });
          return;
        }
      } else if (store.masterPasscodeHash) {
        if (
          verifyScryptSecret(
            passcode,
            store.masterPasscodeHash.salt,
            store.masterPasscodeHash.hash
          )
        ) {
          clearLoginFailures(ip);
          const admin: AuthenticatedAdmin = {
            id: "master",
            name: store.masterPasscodeHash.claimedByName || "Master Admin",
            username: "master",
            role: "master",
          };
          res.json({ token: signAdminToken(admin), admin });
          return;
        }
      }
    }

    const staff = store.staffAdmins.find(
      (s) => s.username.toLowerCase() === rawUsername
    );
    if (staff && verifyScryptSecret(passcode, staff.salt, staff.hash)) {
      clearLoginFailures(ip);
      const admin: AuthenticatedAdmin = {
        id: staff.id,
        name: staff.name,
        username: staff.username,
        role: "staff",
      };
      res.json({ token: signAdminToken(admin), admin });
      return;
    }

    recordLoginFailure(ip);
    res.status(401).json({ error: "Invalid username or admin passcode." });
  });

  router.get("/admin-auth/session", requireAdminAuth, (req: RequestWithAdmin, res) => {
    res.json({ admin: req.admin });
  });

  router.post("/admin-auth/master-passcode", requireAdminAuth, (req: RequestWithAdmin, res) => {
    if (!req.admin || (req.admin.role !== "owner" && req.admin.role !== "master")) {
      res.status(403).json({ error: "Only the Store Owner or Master Admin can set the master passcode." });
      return;
    }

    if (process.env.ADMIN_PASSCODE?.trim()) {
      res.status(409).json({
        error: "ADMIN_PASSCODE environment secret is active and overrides the stored passcode.",
      });
      return;
    }

    const passcode = typeof req.body?.passcode === "string" ? req.body.passcode.trim() : "";
    if (passcode.length < 6 || passcode.length > 128) {
      res.status(400).json({ error: "Passcode must be between 6 and 128 characters." });
      return;
    }

    const store = ensureStoreFile();
    const { salt, hash } = hashSecret(passcode);
    store.masterPasscodeHash = {
      salt,
      hash,
      claimedByName: req.admin.name,
      claimedAt: new Date().toISOString(),
    };
    writeServerStore(store);
    res.json({ ok: true });
  });

  router.get("/admin-auth/staff", requireAdminAuth, (_req, res) => {
    const store = ensureStoreFile();
    res.json({
      staffAdmins: store.staffAdmins.map(
        ({ id, name, username, note, createdBy, createdAt }) => ({
          id,
          name,
          username,
          note,
          createdBy,
          createdAt,
        })
      ),
    });
  });

  router.post("/admin-auth/staff", requireAdminAuth, (req: RequestWithAdmin, res) => {
    const name = clampString(req.body?.name, 80);
    const username = clampString(req.body?.username, 32).toLowerCase();
    const note = clampString(req.body?.note, 160);
    const passcode = typeof req.body?.passcode === "string" ? req.body.passcode.trim() : "";

    if (!name) {
      res.status(400).json({ error: "Admin name is required." });
      return;
    }
    if (!/^[a-z0-9._-]{3,32}$/.test(username) || username === "master" || username === "admin") {
      res.status(400).json({
        error: "Username must be 3-32 lowercase letters, numbers, dots, underscores, or hyphens (excluding 'master' / 'admin').",
      });
      return;
    }
    if (passcode.length < 6 || passcode.length > 128) {
      res.status(400).json({ error: "Passcode must be 6-128 characters." });
      return;
    }

    const store = ensureStoreFile();
    if (store.staffAdmins.length >= 40 && !store.staffAdmins.some((s) => s.username === username)) {
      res.status(400).json({ error: "Maximum staff admin limit reached." });
      return;
    }

    const { salt, hash } = hashSecret(passcode);
    const existingIdx = store.staffAdmins.findIndex((s) => s.username === username);
    const record: StaffAdminRecord = {
      id: existingIdx >= 0 ? store.staffAdmins[existingIdx].id : sanitizeSafeId(`staff-${Date.now()}`),
      name,
      username,
      note,
      salt,
      hash,
      createdBy: req.admin?.name || "Admin",
      createdAt: new Date().toISOString(),
    };

    if (existingIdx >= 0) {
      store.staffAdmins[existingIdx] = record;
    } else {
      store.staffAdmins.unshift(record);
    }
    writeServerStore(store);

    res.json({
      staffAdmin: {
        id: record.id,
        name: record.name,
        username: record.username,
        note: record.note,
        createdBy: record.createdBy,
        createdAt: record.createdAt,
      },
    });
  });

  router.delete("/admin-auth/staff/:id", requireAdminAuth, (req, res) => {
    const targetId = sanitizeSafeId(req.params.id);
    const store = ensureStoreFile();
    store.staffAdmins = store.staffAdmins.filter((s) => s.id !== targetId);
    writeServerStore(store);
    res.json({ ok: true });
  });

  // Public storefront overlay (non-PII branding + catalog)
  router.get("/public-store", (_req, res) => {
    const store = ensureStoreFile();
    res.json({
      storeSettings: store.storeSettings,
      products: Object.values(store.productsById),
      deletedProductIds: store.deletedProductIds,
    });
  });

  // Shopper order submission (write-only public route for checkout sync)
  router.post("/orders", (req, res) => {
    const raw = req.body as Record<string, unknown>;
    const rawItems = Array.isArray(raw?.items) ? raw.items.slice(0, 25) : [];
    if (rawItems.length === 0) {
      res.status(400).json({ error: "Order must include at least one item." });
      return;
    }

    const safeOrderId = sanitizeSafeId(raw.id, "AA");
    const customerName = clampString(raw.customerName, 100);
    const phone = clampString(raw.phone, 30);
    const city = clampString(raw.city, 60) || "Dhaka Metro";
    const address = clampString(raw.address, 240);
    const postalCode = clampString(raw.postalCode, 20) || "1212";
    const paymentMethod = ["COD", "bKash / Nagad", "Card"].includes(String(raw.paymentMethod))
      ? String(raw.paymentMethod)
      : "COD";

    if (!customerName || phone.length < 6 || address.length < 3) {
      res.status(400).json({ error: "Invalid customer contact or shipping address." });
      return;
    }

    const orderRecord: Record<string, unknown> = {
      id: safeOrderId,
      createdAt:
        typeof raw.createdAt === "string"
          ? raw.createdAt.slice(0, 40)
          : new Date().toISOString(),
      status: "Confirmed",
      customerName,
      phone,
      city,
      address,
      postalCode,
      paymentMethod,
      subtotalBdt: Math.max(0, Number(raw.subtotalBdt) || 0),
      shippingBdt: Math.max(0, Number(raw.shippingBdt) || 0),
      discountBdt: Math.max(0, Number(raw.discountBdt) || 0),
      totalBdt: Math.max(0, Number(raw.totalBdt) || 0),
      items: rawItems.map((it) => {
        const item = (it && typeof it === "object" ? it : {}) as Record<string, unknown>;
        return {
          productId: sanitizeSafeId(item.productId),
          name: clampString(item.name, 160) || "Item",
          variantLabel: clampString(item.variantLabel, 80) || "Standard",
          quantity: Math.max(1, Math.round(Number(item.quantity) || 1)),
          unitPriceBdt: Math.max(0, Number(item.unitPriceBdt) || 0),
        };
      }),
    };

    const store = ensureStoreFile();
    store.orders = [
      orderRecord,
      ...store.orders.filter((o) => o.id !== safeOrderId),
    ].slice(0, 100);
    writeServerStore(store);

    res.json({ ok: true, id: safeOrderId });
  });

  // Admin orders read + status update (strictly protected)
  router.get("/admin/orders", requireAdminAuth, (_req, res) => {
    const store = ensureStoreFile();
    res.json({ orders: store.orders });
  });

  router.patch("/admin/orders/:orderId/status", requireAdminAuth, (req, res) => {
    const orderId = sanitizeSafeId(req.params.orderId);
    const nextStatus = String(req.body?.status || "");
    if (!(ALLOWED_ORDER_STATUSES as readonly string[]).includes(nextStatus)) {
      res.status(400).json({ error: "Invalid order status." });
      return;
    }

    const store = ensureStoreFile();
    const idx = store.orders.findIndex((o) => o.id === orderId);
    if (idx >= 0) {
      store.orders[idx] = {
        ...store.orders[idx],
        status: nextStatus,
        updatedAt: new Date().toISOString(),
      };
      writeServerStore(store);
    }
    res.json({ ok: true, id: orderId, status: nextStatus });
  });

  router.put("/admin/store-settings", requireAdminAuth, (req, res) => {
    const store = ensureStoreFile();
    const clean = sanitizeSettingsBody((req.body || {}) as Record<string, unknown>);
    store.storeSettings = clean;
    writeServerStore(store);
    res.json({ storeSettings: clean });
  });

  router.post("/admin/products", requireAdminAuth, (req, res) => {
    const store = ensureStoreFile();
    const clean = sanitizeProductBody((req.body || {}) as Record<string, unknown>);
    const productId = String(clean.id);
    store.productsById[productId] = clean;
    store.deletedProductIds = store.deletedProductIds.filter((id) => id !== productId);
    writeServerStore(store);
    res.json({ product: clean });
  });

  router.delete("/admin/products/:productId", requireAdminAuth, (req, res) => {
    const productId = sanitizeSafeId(req.params.productId);
    const store = ensureStoreFile();
    delete store.productsById[productId];
    if (!store.deletedProductIds.includes(productId)) {
      store.deletedProductIds.push(productId);
    }
    writeServerStore(store);
    res.json({ ok: true, id: productId });
  });

  router.post("/admin/restore-backup", requireAdminAuth, (req, res) => {
    const store = ensureStoreFile();
    const settings = sanitizeSettingsBody(
      (req.body?.storeSettings || {}) as Record<string, unknown>
    );
    const rawProducts = Array.isArray(req.body?.products)
      ? req.body.products.slice(0, 60)
      : [];
    const nextMap: Record<string, Record<string, unknown>> = {};
    for (const prod of rawProducts) {
      if (prod && typeof prod === "object") {
        const clean = sanitizeProductBody(prod as Record<string, unknown>);
        nextMap[String(clean.id)] = clean;
      }
    }
    store.storeSettings = settings;
    store.productsById = nextMap;
    store.deletedProductIds = [];
    writeServerStore(store);
    res.json({
      storeSettings: settings,
      products: Object.values(nextMap),
    });
  });

  router.get("/admin/files", requireAdminAuth, (_req, res) => {
    const store = ensureStoreFile();
    res.json({ files: store.files });
  });

  router.post("/admin/files", requireAdminAuth, (req: RequestWithAdmin, res) => {
    const raw = (req.body || {}) as Record<string, unknown>;
    const name = clampString(raw.name, 160) || "untitled-file";
    const mimeType = clampString(raw.mimeType, 100) || "application/octet-stream";
    const dataUrl = typeof raw.dataUrl === "string" ? raw.dataUrl.slice(0, 750000) : "";
    const category =
      typeof raw.category === "string" &&
      (ALLOWED_FILE_CATEGORIES as readonly string[]).includes(raw.category)
        ? raw.category
        : "document";

    if (!dataUrl || dataUrl.length < 5) {
      res.status(400).json({ error: "Invalid or empty file payload." });
      return;
    }

    const fileRecord: Record<string, unknown> = {
      id: sanitizeSafeId(`file-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`),
      name,
      mimeType,
      sizeBytes: Math.min(750000, dataUrl.length),
      category,
      dataUrl,
      uploadedBy: req.admin?.id || "admin",
      uploadedByEmail: req.admin?.username || "admin",
      createdAt: new Date().toISOString(),
    };

    const store = ensureStoreFile();
    store.files = [fileRecord, ...store.files].slice(0, 50);
    writeServerStore(store);
    res.json({ file: fileRecord });
  });

  router.delete("/admin/files/:fileId", requireAdminAuth, (req, res) => {
    const fileId = sanitizeSafeId(req.params.fileId);
    const store = ensureStoreFile();
    store.files = store.files.filter((f) => f.id !== fileId);
    writeServerStore(store);
    res.json({ ok: true, id: fileId });
  });

  return router;
}
