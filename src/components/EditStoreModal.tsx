import React, { useEffect, useRef, useState } from "react";
import { User } from "firebase/auth";
import {
  X,
  Plus,
  Trash2,
  Upload,
  RotateCcw,
  Check,
  Image as ImageIcon,
  Cloud,
  ShieldCheck,
  Lock,
  UserPlus,
  UserCheck,
  UserX,
  FolderArchive,
  Download,
  FileText,
  Mail,
  HardDriveUpload,
  LayoutDashboard,
  Package,
  TrendingUp,
  LogIn,
  KeyRound,
  UserCog,
  ArrowUp,
  ArrowDown,
  Images,
  Table2,
  List,
} from "lucide-react";
import { DateWiseOrderSheet } from "./DateWiseOrderSheet";
import {
  AdminAuthStatus,
  AuthorizedEditor,
  AuthorizedEmail,
  CategoryId,
  CustomAdminSession,
  EditAccessRequest,
  HeroSlide,
  Language,
  LogoPreset,
  OrderRecord,
  Product,
  ProductVariant,
  StaffAdminSummary,
  StoreFileCategory,
  StoreFileRecord,
  StoreSettings,
} from "../types/store";
import { BrandLogo, BrandWordmark, SIGNATURE_LOGO_URL } from "./BrandLogo";
import {
  DEFAULT_FIVE_COLORS,
  HERO_SLIDES,
  ensureFiveColorVariants,
  formatBdt,
} from "../data/catalog";
import {
  compressImageToDataUrl,
  deleteStoreFileFromCloud,
  fetchAuthorizedEditorsFromCloud,
  fetchAuthorizedEmailsFromCloud,
  fetchEditRequestsFromCloud,
  fetchMyEditRequestFromCloud,
  fetchStoreFilesFromCloud,
  grantEditorPermissionInCloud,
  grantEmailPermissionInCloud,
  isValidEmailAddress,
  prepareFileForCloudVault,
  rejectEditRequestInCloud,
  revokeEditorPermissionInCloud,
  revokeEmailPermissionInCloud,
  submitEditRequestToCloud,
  uploadStoreFileToCloud,
} from "../services/storeCloudService";
import {
  claimMasterAdminPasscode,
  createStaffAdminOnServer,
  deleteStoreFileFromServer,
  fetchAdminAuthStatus,
  fetchStaffAdminsFromServer,
  fetchStoreFilesFromServer,
  loginWithoutGoogle,
  revokeStaffAdminOnServer,
  setServerMasterPasscode,
  uploadStoreFileToServer,
} from "../services/localAdminService";

interface EditStoreModalProps {
  isOpen: boolean;
  language: Language;
  initialTab?: "orders" | "brand" | "products" | "permissions" | "files";
  initialProductId?: string | null;
  storeSettings: StoreSettings;
  products: Product[];
  orders: OrderRecord[];
  user: User | null;
  isAdmin: boolean;
  isOwner: boolean;
  customAdminSession: CustomAdminSession | null;
  onCustomAdminLogin: (session: CustomAdminSession) => void;
  onCustomAdminLogout: () => void;
  onSignInGoogle: (loginHint?: string) => Promise<User | null | void>;
  onSignOutGoogle: () => Promise<void>;
  onSyncCatalogToCloud: () => Promise<void>;
  onRestoreBackup?: (
    nextSettings: StoreSettings,
    nextProducts: Product[]
  ) => Promise<void>;
  onUpdateOrderStatus?: (
    orderId: string,
    status: OrderRecord["status"]
  ) => Promise<void>;
  onClose: () => void;
  onSaveStoreSettings: (next: StoreSettings) => Promise<void> | void;
  onResetStoreSettings: () => void;
  onSaveProduct: (product: Product, isNew: boolean) => Promise<void> | void;
  onDeleteProduct: (productId: string) => Promise<void> | void;
  onResetCatalog: () => void;
}

const EDITABLE_CATEGORIES: Array<{
  id: Exclude<CategoryId, "all">;
  labelEn: string;
  labelBn: string;
}> = [
  { id: "apparel", labelEn: "Fashion & Dresses", labelBn: "ফ্যাশন ও ড্রেস" },
  { id: "makeup", labelEn: "Makeup & Cosmetics", labelBn: "মেকআপ ও কসমেটিকস" },
  { id: "skincare", labelEn: "Skin Care", labelBn: "স্কিন কেয়ার" },
  { id: "fragrance", labelEn: "Perfumes & Fragrances", labelBn: "পারফিউম ও ফ্র্যাগ্র্যান্স" },
  {
    id: "electronics",
    labelEn: "Electronics & Computer Accessories",
    labelBn: "ইলেকট্রনিক্স ও কম্পিউটার",
  },
  { id: "leather", labelEn: "Leather & Eyewear", labelBn: "লেদার ও আইওয়্যার" },
];

function createEmptyProduct(): Product {
  return {
    id: `aura-custom-${Date.now()}`,
    name: "",
    nameBn: "",
    atelier: "ÁURA Atelier · Dhaka",
    category: "apparel",
    priceBdt: 9500,
    compareAtBdt: undefined,
    rating: 5.0,
    reviewCount: 1,
    stock: 10,
    tag: "In Stock",
    image: "/src/assets/images/product_silk_evening_dress_1796442793678.jpg",
    description: "",
    descriptionBn: "",
    variants: DEFAULT_FIVE_COLORS.map((c, idx) => ({
      ...c,
      id: `${c.id}-${idx + 1}`,
    })),
    specs: [
      { label: "Origin", value: "Curated Atelier Edition" },
      { label: "Warranty", value: "7-Day Privilege Return" },
    ],
    deliveryNote: "Express Dhaka courier · Cash on Delivery available",
    reviews: [],
  };
}

export const EditStoreModal: React.FC<EditStoreModalProps> = ({
  isOpen,
  language,
  initialTab = "orders",
  initialProductId = null,
  storeSettings,
  products,
  orders,
  user,
  isAdmin,
  isOwner,
  customAdminSession,
  onCustomAdminLogin,
  onCustomAdminLogout,
  onSignInGoogle,
  onSignOutGoogle,
  onSyncCatalogToCloud,
  onRestoreBackup,
  onUpdateOrderStatus,
  onClose,
  onSaveStoreSettings,
  onResetStoreSettings,
  onSaveProduct,
  onDeleteProduct,
  onResetCatalog,
}) => {
  const [activeTab, setActiveTab] = useState<
    "orders" | "brand" | "products" | "permissions" | "files"
  >(initialTab);
  const [brandDraft, setBrandDraft] = useState<StoreSettings>(storeSettings);

  const [selectedId, setSelectedId] = useState<string>(
    initialProductId ?? products[0]?.id ?? "new"
  );
  const [isCreatingNew, setIsCreatingNew] = useState<boolean>(false);
  const [productDraft, setProductDraft] = useState<Product>(() => {
    const found = products.find((p) => p.id === initialProductId) ?? products[0];
    return found ? ensureFiveColorVariants(found) : createEmptyProduct();
  });
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [savedFeedback, setSavedFeedback] = useState<string | null>(null);
  const [isSyncingCloud, setIsSyncingCloud] = useState(false);
  const [updatingOrderId, setUpdatingOrderId] = useState<string | null>(null);
  const [ordersViewMode, setOrdersViewMode] = useState<"sheet" | "cards">("sheet");
  const prevIsAdminRef = useRef(isAdmin);

  const [editors, setEditors] = useState<AuthorizedEditor[]>([]);
  const [allowedEmails, setAllowedEmails] = useState<AuthorizedEmail[]>([]);
  const [editRequests, setEditRequests] = useState<EditAccessRequest[]>([]);
  const [myRequest, setMyRequest] = useState<EditAccessRequest | null>(null);
  const [requestName, setRequestName] = useState("");
  const [requestGmail, setRequestGmail] = useState("");
  const [requestNote, setRequestNote] = useState("");
  const [editorNameInput, setEditorNameInput] = useState("");
  const [gmailInput, setGmailInput] = useState("");
  const [permError, setPermError] = useState<string | null>(null);
  const [permBusy, setPermBusy] = useState(false);

  const [authStatus, setAuthStatus] = useState<AdminAuthStatus | null>(null);
  const [claimNameInput, setClaimNameInput] = useState("");
  const [claimPasscodeInput, setClaimPasscodeInput] = useState("");
  const [loginUsernameInput, setLoginUsernameInput] = useState("");
  const [loginPasscodeInput, setLoginPasscodeInput] = useState("");
  const [passcodeError, setPasscodeError] = useState<string | null>(null);
  const [passcodeBusy, setPasscodeBusy] = useState(false);

  const [staffAdmins, setStaffAdmins] = useState<StaffAdminSummary[]>([]);
  const [staffNameInput, setStaffNameInput] = useState("");
  const [staffUsernameInput, setStaffUsernameInput] = useState("");
  const [staffPasscodeInput, setStaffPasscodeInput] = useState("");
  const [staffNoteInput, setStaffNoteInput] = useState("");
  const [masterPasscodeUpdateInput, setMasterPasscodeUpdateInput] = useState("");
  const [staffBusy, setStaffBusy] = useState(false);
  const [staffError, setStaffError] = useState<string | null>(null);

  const [storeFiles, setStoreFiles] = useState<StoreFileRecord[]>([]);
  const [fileUploadCategory, setFileUploadCategory] =
    useState<StoreFileCategory>("document");
  const [fileBusy, setFileBusy] = useState(false);
  const [fileError, setFileError] = useState<string | null>(null);

  const logoInputRef = useRef<HTMLInputElement>(null);
  const aboutImgInputRef = useRef<HTMLInputElement>(null);
  const productImgInputRef = useRef<HTMLInputElement>(null);
  const vaultFileInputRef = useRef<HTMLInputElement>(null);
  const restoreBackupInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setBrandDraft(storeSettings);
  }, [storeSettings]);

  useEffect(() => {
    if (user) {
      if (user.displayName && !requestName) setRequestName(user.displayName);
      if (user.email) setRequestGmail(user.email);
    }
  }, [user, requestName]);

  const productsRef = useRef(products);
  productsRef.current = products;

  useEffect(() => {
    if (!isOpen) return;
    setActiveTab(initialTab);
    if (initialProductId) {
      const found = productsRef.current.find((p) => p.id === initialProductId);
      if (found) {
        setIsCreatingNew(false);
        setSelectedId(found.id);
        setProductDraft(ensureFiveColorVariants(found));
      }
    }
  }, [isOpen, initialTab, initialProductId]);

  useEffect(() => {
    if (isOpen && !prevIsAdminRef.current && isAdmin) {
      setActiveTab("orders");
    }
    prevIsAdminRef.current = isAdmin;
  }, [isOpen, isAdmin]);

  useEffect(() => {
    if (!savedFeedback) return;
    const t = setTimeout(() => setSavedFeedback(null), 2600);
    return () => clearTimeout(t);
  }, [savedFeedback]);

  useEffect(() => {
    if (!isOpen) return;
    let active = true;
    (async () => {
      try {
        const status = await fetchAdminAuthStatus().catch(() => null);
        if (active && status) setAuthStatus(status);

        const customToken = customAdminSession?.token ?? null;
        if (isAdmin && (customToken || isOwner)) {
          const staffList = await fetchStaffAdminsFromServer(
            customToken,
            isOwner ? user : null
          ).catch(() => []);
          if (active) setStaffAdmins(staffList);
        }

        if (user && user.emailVerified) {
          if (isOwner) {
            const [edList, emailList, reqList, filesList] = await Promise.all([
              fetchAuthorizedEditorsFromCloud(),
              fetchAuthorizedEmailsFromCloud(),
              fetchEditRequestsFromCloud(),
              fetchStoreFilesFromCloud(),
            ]);
            if (!active) return;
            setEditors(edList);
            setAllowedEmails(emailList);
            setEditRequests(reqList);
            setStoreFiles(filesList);
          } else if (isAdmin) {
            const filesList = await fetchStoreFilesFromCloud();
            if (active) setStoreFiles(filesList);
          } else {
            const mine = await fetchMyEditRequestFromCloud(user);
            if (active) setMyRequest(mine);
          }
        } else if (customToken) {
          const serverFiles = await fetchStoreFilesFromServer(customToken, null).catch(
            () => []
          );
          if (active) setStoreFiles(serverFiles);
        }
      } catch {
        // handled cleanly
      }
    })();
    return () => {
      active = false;
    };
  }, [isOpen, user, isOwner, isAdmin, customAdminSession?.token]);

  if (!isOpen) return null;

  const isBn = language === "bn";

  const handleSelectProduct = (prod: Product) => {
    setIsCreatingNew(false);
    setSelectedId(prod.id);
    setProductDraft(ensureFiveColorVariants(prod));
    setConfirmDeleteId(null);
  };

  const handleStartNewProduct = () => {
    const fresh = createEmptyProduct();
    setIsCreatingNew(true);
    setSelectedId("new");
    setProductDraft(fresh);
    setConfirmDeleteId(null);
  };

  const handleLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const compressed = await compressImageToDataUrl(file, 480, 320000);
      setBrandDraft((prev) => ({ ...prev, customLogoUrl: compressed }));
      if (user && user.emailVerified && isAdmin) {
        const saved = await uploadStoreFileToCloud(
          {
            name: file.name || "store-logo.jpg",
            mimeType: "image/jpeg",
            dataUrl: compressed,
            category: "brand-asset",
          },
          user
        );
        setStoreFiles((prev) => [saved, ...prev]);
      } else if (customAdminSession?.token) {
        const saved = await uploadStoreFileToServer(
          {
            name: file.name || "store-logo.jpg",
            mimeType: "image/jpeg",
            dataUrl: compressed,
            category: "brand-asset",
          },
          customAdminSession.token,
          null
        );
        setStoreFiles((prev) => [saved, ...prev]);
      }
    } catch {
      // ignore invalid file
    }
  };

  const handleAboutImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    try {
      const compressed = await compressImageToDataUrl(file, 960, 140000);
      setBrandDraft((prev) => ({ ...prev, aboutImageUrl: compressed }));
      if (user && user.emailVerified && isAdmin) {
        const saved = await uploadStoreFileToCloud(
          {
            name: file.name || "about-banner.jpg",
            mimeType: "image/jpeg",
            dataUrl: compressed,
            category: "brand-asset",
          },
          user
        );
        setStoreFiles((prev) => [saved, ...prev]);
      } else if (customAdminSession?.token) {
        const saved = await uploadStoreFileToServer(
          {
            name: file.name || "about-banner.jpg",
            mimeType: "image/jpeg",
            dataUrl: compressed,
            category: "brand-asset",
          },
          customAdminSession.token,
          null
        );
        setStoreFiles((prev) => [saved, ...prev]);
      }
      setSavedFeedback(
        isBn
          ? "অ্যাবাউট ছবি আপলোড হয়েছে — নিচে সেভ করুন"
          : "About image updated — click Save to publish"
      );
    } catch {
      // ignore invalid file
    }
  };

  const handleProductImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const compressed = await compressImageToDataUrl(file, 760, 360000);
      setProductDraft((prev) => ({
        ...prev,
        image: compressed,
        svgKind: undefined,
      }));
      if (user && user.emailVerified && isAdmin) {
        const saved = await uploadStoreFileToCloud(
          {
            name: file.name || "product-photo.jpg",
            mimeType: "image/jpeg",
            dataUrl: compressed,
            category: "product-media",
          },
          user
        );
        setStoreFiles((prev) => [saved, ...prev]);
      } else if (customAdminSession?.token) {
        const saved = await uploadStoreFileToServer(
          {
            name: file.name || "product-photo.jpg",
            mimeType: "image/jpeg",
            dataUrl: compressed,
            category: "product-media",
          },
          customAdminSession.token,
          null
        );
        setStoreFiles((prev) => [saved, ...prev]);
      }
    } catch {
      // ignore invalid file
    }
  };

  const handleVariantPhotoUpload = async (variantIndex: number, file: File) => {
    try {
      const compressed = await compressImageToDataUrl(file, 600, 110000);
      setProductDraft((prev) => ({
        ...prev,
        variants: prev.variants.map((v, idx) =>
          idx === variantIndex ? { ...v, image: compressed } : v
        ),
      }));
      if (user && user.emailVerified && isAdmin) {
        const saved = await uploadStoreFileToCloud(
          {
            name: file.name || `color-variant-${variantIndex + 1}.jpg`,
            mimeType: "image/jpeg",
            dataUrl: compressed,
            category: "product-media",
          },
          user
        );
        setStoreFiles((prev) => [saved, ...prev]);
      } else if (customAdminSession?.token) {
        const saved = await uploadStoreFileToServer(
          {
            name: file.name || `color-variant-${variantIndex + 1}.jpg`,
            mimeType: "image/jpeg",
            dataUrl: compressed,
            category: "product-media",
          },
          customAdminSession.token,
          null
        );
        setStoreFiles((prev) => [saved, ...prev]);
      }
    } catch {
      // ignore invalid file
    }
  };

  const handleBrandSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSaveStoreSettings({
      ...brandDraft,
      storeName: (brandDraft.storeName.trim() || "ÁURA AVENUE").slice(0, 80),
    });
    setSavedFeedback(
      isAdmin
        ? isBn
          ? "ব্র্যান্ড ও লোগো গুগল ক্লাউডে সেভ হয়েছে"
          : "Brand saved to Google Cloud"
        : isBn
        ? "লোকালি সেভ হয়েছে"
        : "Saved locally"
    );
  };

  const handleProductSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned: Product = {
      ...productDraft,
      name: (productDraft.name.trim() || "Untitled Edition").slice(0, 140),
      nameBn: (
        productDraft.nameBn.trim() ||
        productDraft.name.trim() ||
        "নতুন পণ্য"
      ).slice(0, 160),
      atelier: (productDraft.atelier.trim() || "ÁURA Atelier").slice(0, 120),
      priceBdt: Math.max(0, Number(productDraft.priceBdt) || 0),
      compareAtBdt:
        productDraft.compareAtBdt && productDraft.compareAtBdt > 0
          ? Number(productDraft.compareAtBdt)
          : undefined,
      stock: Math.max(0, Math.round(Number(productDraft.stock) || 0)),
      description: (
        productDraft.description.trim() || "Curated luxury edition."
      ).slice(0, 1200),
      descriptionBn: (
        productDraft.descriptionBn.trim() ||
        productDraft.description.trim() ||
        "প্রিমিয়াম কালেকশন।"
      ).slice(0, 1200),
      specs: (productDraft.specs ?? [])
        .map((s) => ({
          label: s.label.trim().slice(0, 80),
          value: s.value.trim().slice(0, 160),
        }))
        .filter((s) => s.label.length > 0 || s.value.length > 0)
        .slice(0, 12)
        .map((s) => ({
          label: s.label || "Detail",
          value: s.value || "-",
        })),
      deliveryNote: (
        productDraft.deliveryNote?.trim() ||
        "Express Dhaka courier · Cash on Delivery available"
      ).slice(0, 240),
      variants: (productDraft.variants.length > 0
        ? productDraft.variants
        : DEFAULT_FIVE_COLORS
      )
        .slice(0, 10)
        .map((v, idx) => {
          const cleanImage = v.image?.trim()
            ? v.image.trim().slice(0, 125000)
            : undefined;
          return {
            id: (v.id || `color-${idx + 1}`).trim().slice(0, 80),
            label: (v.label.trim() || `Color ${idx + 1}`).slice(0, 80),
            swatchHex:
              v.swatchHex && /^#[0-9a-fA-F]{3,8}$/.test(v.swatchHex.trim())
                ? v.swatchHex.trim()
                : "#C2255C",
            ...(cleanImage ? { image: cleanImage } : {}),
            priceDelta: Number(v.priceDelta) || 0,
          };
        }),
    };

    await onSaveProduct(cleaned, isCreatingNew);
    setIsCreatingNew(false);
    setSelectedId(cleaned.id);
    setProductDraft(cleaned);
    setSavedFeedback(
      isAdmin
        ? isBn
          ? "প্রোডাক্ট গুগল ক্লাউডে সেভ হয়েছে"
          : "Product saved to Google Cloud"
        : isBn
        ? "প্রোডাক্ট লোকালি সেভ হয়েছে"
        : "Product saved locally"
    );
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-0 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label={isBn ? "স্টোর ও ক্যাটালগ এডিটর" : "Store & Catalog Editor"}
    >
      <div className="bg-white w-full max-w-5xl sm:rounded-xl border border-[#F3C6D6] shadow-2xl overflow-hidden my-auto max-h-[100dvh] sm:max-h-[90vh] flex flex-col">
        {/* Top Bar */}
        <div className="px-6 py-4 bg-[#6E1E3F] border-b border-[#8B2A52] flex items-center justify-between gap-4 shrink-0 text-white">
          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            <h2 className="font-serif text-lg sm:text-xl font-semibold text-white">
              {storeSettings.restrictEditToAdmins && !isAdmin
                ? isBn
                  ? "অ্যাডমিন প্যানেল প্রবেশ"
                  : "Admin Panel Access"
                : isBn
                ? "অ্যাডমিন ড্যাশবোর্ড ও স্টোর এডিটর"
                : "Admin Dashboard & Store Editor"}
            </h2>
            {(!storeSettings.restrictEditToAdmins || isAdmin) && (
              <div className="inline-flex flex-wrap p-1 bg-[#4A1229] rounded-md border border-[#8B2A52] gap-1">
                {isAdmin && (
                  <button
                    type="button"
                    onClick={() => setActiveTab("orders")}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded transition-colors cursor-pointer ${
                      activeTab === "orders"
                        ? "bg-[#C2255C] text-white font-semibold shadow-xs"
                        : "text-[#F3C6D6] hover:text-white"
                    }`}
                  >
                    <LayoutDashboard className="w-3.5 h-3.5" />
                    <span>
                      {isBn ? "ড্যাশবোর্ড ও অর্ডার" : "Dashboard & Orders"} ({orders.length})
                    </span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setActiveTab("products")}
                  className={`px-3 py-1.5 text-xs font-medium rounded transition-colors cursor-pointer ${
                    activeTab === "products"
                      ? "bg-[#C2255C] text-white font-semibold shadow-xs"
                      : "text-[#F3C6D6] hover:text-white"
                  }`}
                >
                  {isBn ? "প্রোডাক্ট" : "Products"} ({products.length})
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("brand")}
                  className={`px-3 py-1.5 text-xs font-medium rounded transition-colors cursor-pointer ${
                    activeTab === "brand"
                      ? "bg-[#C2255C] text-white font-semibold shadow-xs"
                      : "text-[#F3C6D6] hover:text-white"
                  }`}
                >
                  {isBn ? "লোগো ও ব্র্যান্ড" : "Logo & Brand"}
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("permissions")}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded transition-colors cursor-pointer ${
                    activeTab === "permissions"
                      ? "bg-[#C2255C] text-white font-semibold shadow-xs"
                      : "text-[#F3C6D6] hover:text-white"
                  }`}
                >
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>{isBn ? "অ্যাডমিন ও অনুমতি" : "Admins"}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("files")}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded transition-colors cursor-pointer ${
                    activeTab === "files"
                      ? "bg-[#C2255C] text-white font-semibold shadow-xs"
                      : "text-[#F3C6D6] hover:text-white"
                  }`}
                >
                  <FolderArchive className="w-3.5 h-3.5" />
                  <span>
                    {isBn ? "ফাইল" : "Files"}
                    {isAdmin && storeFiles.length > 0 ? ` (${storeFiles.length})` : ""}
                  </span>
                </button>
              </div>
            )}
          </div>

          <div className="flex items-center gap-3">
            {savedFeedback && (
              <span className="inline-flex items-center gap-1 text-xs font-medium text-[#FCE4EC]">
                <Check className="w-3.5 h-3.5" />
                <span>{savedFeedback}</span>
              </span>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close editor"
              className="p-2 text-[#F3C6D6] hover:text-white rounded-md hover:bg-[#8B2A52] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          {/* Google Cloud Store Sync Bar */}
          <div className="p-4 bg-[#FDF1F4] border border-[#F3C6D6] rounded-lg flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start sm:items-center gap-3">
              <Cloud className="w-5 h-5 text-[#6E1E3F] shrink-0 mt-0.5 sm:mt-0" />
              <div>
                <div className="text-xs font-semibold text-[#6E1E3F]">
                  {isAdmin
                    ? customAdminSession && !user
                      ? isBn
                        ? `অ্যাডমিন সক্রিয় (${customAdminSession.admin.name}) · গুগল ছাড়া লগইন`
                        : `Admin Active (${customAdminSession.admin.name}) · Passcode Access`
                      : isBn
                      ? "এডিট অনুমতি সক্রিয় · গুগল ক্লাউড সংযুক্ত"
                      : "Edit Access Active · Google Cloud Connected"
                    : user
                    ? isBn
                      ? `সাইন ইন: ${user.displayName || user.email} (এডিট অনুমতির অপেক্ষায়)`
                      : `Signed in as ${user.email} (Permission required to publish edits)`
                    : isBn
                    ? "অ্যাডমিন প্রবেশ — পাসকোড বা গুগল একাউন্ট দিয়ে লগইন করুন"
                    : "Admin Access — Sign in with Passcode or Google Account"}
                </div>
                <p className="text-[11px] text-[#7A5C69] mt-0.5">
                  {isAdmin
                    ? `${
                        customAdminSession && !user
                          ? `${customAdminSession.admin.name} (@${customAdminSession.admin.username})`
                          : `${user?.displayName ? `${user.displayName} · ` : ""}${user?.email}`
                      } · ${
                        isBn
                          ? "সব এডিট, অর্ডার ও ফাইল সংরক্ষণ লাইভ সেভ হবে।"
                          : "Changes sync live for all visitors."
                      }`
                    : isBn
                    ? "গুগল একাউন্ট ছাড়াও ইউজারনেম ও পাসকোড দিয়ে অথবা গুগল একাউন্ট দিয়ে অ্যাডমিন প্যানেলে প্রবেশ করতে পারবেন।"
                    : "Enter with an Admin Passcode (no Google needed) or sign in with an authorized Google Account."}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              {!user ? (
                <>
                  <button
                    type="button"
                    onClick={() => void onSignInGoogle()}
                    className="px-3.5 py-2 bg-[#C2255C] text-white text-xs font-medium rounded-md hover:bg-[#A81D4E] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {isBn ? "গুগল দিয়ে সাইন ইন" : "Sign in with Google"}
                  </button>
                  {customAdminSession && (
                    <button
                      type="button"
                      onClick={onCustomAdminLogout}
                      className="px-3 py-2 bg-white border border-[#F3C6D6] text-[#6E1E3F] text-xs font-medium rounded-md hover:border-[#C2255C] cursor-pointer whitespace-nowrap"
                    >
                      {isBn ? "অ্যাডমিন লগ-আউট" : "Log Out"}
                    </button>
                  )}
                </>
              ) : (
                <>
                  {isAdmin && (
                    <button
                      type="button"
                      disabled={isSyncingCloud}
                      onClick={async () => {
                        setIsSyncingCloud(true);
                        try {
                          await onSyncCatalogToCloud();
                          setSavedFeedback(
                            isBn ? "সম্পূর্ণ স্টোর ক্লাউডে সিঙ্ক হয়েছে" : "All items synced to Cloud"
                          );
                        } finally {
                          setIsSyncingCloud(false);
                        }
                      }}
                      className="px-3.5 py-2 bg-[#C2255C] text-white text-xs font-medium rounded-md hover:bg-[#A81D4E] transition-colors cursor-pointer whitespace-nowrap disabled:opacity-60"
                    >
                      {isSyncingCloud
                        ? "..."
                        : isBn
                        ? "ক্লাউডে সিঙ্ক করুন"
                        : "Sync Store to Cloud"}
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => void onSignOutGoogle()}
                    className="px-3 py-2 bg-white border border-[#F3C6D6] text-[#6E1E3F] text-xs font-medium rounded-md hover:border-[#C2255C] cursor-pointer whitespace-nowrap"
                  >
                    {isBn ? "সাইন আউট" : "Sign Out"}
                  </button>
                </>
              )}
            </div>
          </div>

          {activeTab === "permissions" || (storeSettings.restrictEditToAdmins && !isAdmin) ? (
            <div className="max-w-3xl mx-auto space-y-6">
              {storeSettings.restrictEditToAdmins && !isAdmin && (
                <>
                  {/* Card 1: Non-Google Admin Login / First-Run Setup */}
                  <div className="bg-white border-2 border-[#C2255C] rounded-lg p-5 sm:p-6 space-y-4">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-lg bg-[#6E1E3F] text-[#FCE4EC] flex items-center justify-center shrink-0">
                        <KeyRound className="w-5 h-5" />
                      </div>
                      <div className="space-y-1">
                        <h3 className="text-base font-serif font-semibold text-[#6E1E3F]">
                          {authStatus && !authStatus.envConfigured && !authStatus.claimed
                            ? isBn
                              ? "প্রথমবার অ্যাডমিন পাসকোড সেট করুন (গুগল ছাড়াই)"
                              : "First-Run Admin Passcode Setup (No Google Needed)"
                            : isBn
                            ? "গুগল একাউন্ট ছাড়া অ্যাডমিন লগইন (Passcode Login)"
                            : "Admin Login without Google Account"}
                        </h3>
                        <p className="text-xs text-[#7A5C69] leading-relaxed">
                          {authStatus && !authStatus.envConfigured && !authStatus.claimed
                            ? isBn
                              ? "এখনো কোনো মাস্টার পাসকোড সেট করা নেই। আপনার নাম ও একটি গোপন পাসকোড (কমপক্ষে ৬ অক্ষর) সেট করে সরাসরি অ্যাডমিন প্যানেলে প্রবেশ করুন।"
                              : "No master passcode has been claimed yet. Set your Name and an Admin Passcode (min 6 characters) to unlock Admin access without Google."
                            : isBn
                            ? "কোনো গুগল একাউন্ট ছাড়াই মাস্টার পাসকোড অথবা অ্যাডমিনের দেওয়া ইউজারনেম ও পাসকোড দিয়ে সরাসরি স্টোর ম্যানেজ করুন।"
                            : "Sign in directly with the Master Passcode or an assigned Staff Admin Username & Passcode — no Google account required."}
                        </p>
                      </div>
                    </div>

                    {authStatus && !authStatus.envConfigured && !authStatus.claimed ? (
                      <form
                        onSubmit={async (e) => {
                          e.preventDefault();
                          if (passcodeBusy) return;
                          setPasscodeError(null);
                          setPasscodeBusy(true);
                          try {
                            const session = await claimMasterAdminPasscode(
                              claimNameInput.trim() || "Store Admin",
                              claimPasscodeInput
                            );
                            setAuthStatus((prev) =>
                              prev ? { ...prev, claimed: true } : prev
                            );
                            setClaimPasscodeInput("");
                            onCustomAdminLogin(session);
                          } catch (err) {
                            setPasscodeError(
                              err instanceof Error ? err.message : "Could not set passcode"
                            );
                          } finally {
                            setPasscodeBusy(false);
                          }
                        }}
                        className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end pt-2 border-t border-[#F3C6D6]"
                      >
                        <div className="sm:col-span-4">
                          <label className="block text-[11px] font-medium text-[#2A1821] mb-1">
                            {isBn ? "আপনার নাম (Name)" : "Your Name"}
                          </label>
                          <input
                            type="text"
                            required
                            value={claimNameInput}
                            onChange={(e) => setClaimNameInput(e.target.value)}
                            placeholder={isBn ? "যেমন: সবুজ কবির" : "e.g. Store Admin"}
                            maxLength={80}
                            className="w-full px-3 py-2 text-xs bg-white border border-[#F3C6D6] rounded-md focus:border-[#C2255C] focus:outline-none"
                          />
                        </div>
                        <div className="sm:col-span-4">
                          <label className="block text-[11px] font-medium text-[#2A1821] mb-1">
                            {isBn ? "নতুন অ্যাডমিন পাসকোড" : "New Admin Passcode"}
                          </label>
                          <input
                            type="password"
                            required
                            minLength={6}
                            maxLength={128}
                            value={claimPasscodeInput}
                            onChange={(e) => setClaimPasscodeInput(e.target.value)}
                            placeholder={isBn ? "কমপক্ষে ৬ অক্ষর..." : "Min 6 characters"}
                            className="w-full px-3 py-2 text-xs bg-white border border-[#F3C6D6] rounded-md focus:border-[#C2255C] focus:outline-none"
                          />
                        </div>
                        <div className="sm:col-span-4">
                          <button
                            type="submit"
                            disabled={passcodeBusy}
                            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 bg-[#C2255C] text-white text-xs font-semibold rounded-md hover:bg-[#A81D4E] cursor-pointer disabled:opacity-60"
                          >
                            <KeyRound className="w-3.5 h-3.5 text-[#FCE4EC]" />
                            <span>
                              {passcodeBusy
                                ? "..."
                                : isBn
                                ? "পাসকোড সেট ও প্রবেশ করুন"
                                : "Set Passcode & Enter"}
                            </span>
                          </button>
                        </div>
                      </form>
                    ) : (
                      <form
                        onSubmit={async (e) => {
                          e.preventDefault();
                          if (passcodeBusy) return;
                          setPasscodeError(null);
                          setPasscodeBusy(true);
                          try {
                            const session = await loginWithoutGoogle(
                              loginUsernameInput,
                              loginPasscodeInput
                            );
                            setLoginPasscodeInput("");
                            onCustomAdminLogin(session);
                          } catch (err) {
                            setPasscodeError(
                              err instanceof Error
                                ? err.message
                                : "Invalid username or passcode"
                            );
                          } finally {
                            setPasscodeBusy(false);
                          }
                        }}
                        className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end pt-2 border-t border-[#F3C6D6]"
                      >
                        <div className="sm:col-span-4">
                          <label className="block text-[11px] font-medium text-[#2A1821] mb-1">
                            {isBn ? "ইউজারনেম (মাস্টারের জন্য খালি)" : "Username (Blank = Master)"}
                          </label>
                          <input
                            type="text"
                            value={loginUsernameInput}
                            onChange={(e) => setLoginUsernameInput(e.target.value)}
                            placeholder={isBn ? "স্টাফ আইডি বা খালি রাখুন" : "staff id or leave blank"}
                            maxLength={64}
                            className="w-full px-3 py-2 text-xs bg-white border border-[#F3C6D6] rounded-md focus:border-[#C2255C] focus:outline-none"
                          />
                        </div>
                        <div className="sm:col-span-4">
                          <label className="block text-[11px] font-medium text-[#2A1821] mb-1">
                            {isBn ? "পাসকোড / পাসওয়ার্ড" : "Admin Passcode"}
                          </label>
                          <input
                            type="password"
                            required
                            value={loginPasscodeInput}
                            onChange={(e) => setLoginPasscodeInput(e.target.value)}
                            placeholder="••••••••"
                            maxLength={128}
                            className="w-full px-3 py-2 text-xs bg-white border border-[#F3C6D6] rounded-md focus:border-[#C2255C] focus:outline-none"
                          />
                        </div>
                        <div className="sm:col-span-4">
                          <button
                            type="submit"
                            disabled={passcodeBusy}
                            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 bg-[#C2255C] text-white text-xs font-semibold rounded-md hover:bg-[#A81D4E] cursor-pointer disabled:opacity-60"
                          >
                            <LogIn className="w-3.5 h-3.5 text-[#FCE4EC]" />
                            <span>
                              {passcodeBusy
                                ? "..."
                                : isBn
                                ? "গুগল ছাড়া লগইন করুন"
                                : "Login without Google"}
                            </span>
                          </button>
                        </div>
                      </form>
                    )}

                    {passcodeError && (
                      <p className="text-xs text-[#991B1B]">{passcodeError}</p>
                    )}
                  </div>

                  {/* Card 2: Google Account Login Option */}
                  <div className="bg-[#FDF1F4] border border-[#F3C6D6] rounded-lg p-5 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-start gap-3">
                        <div className="w-9 h-9 rounded-lg bg-[#FCE4EC] text-[#6E1E3F] flex items-center justify-center shrink-0">
                          <Lock className="w-4 h-4" />
                        </div>
                        <div>
                          <h3 className="text-sm font-semibold text-[#6E1E3F]">
                            {isBn
                              ? "অথবা গুগল একাউন্ট দিয়ে লগইন (Google Account)"
                              : "Or Sign in with Google Account"}
                          </h3>
                          <p className="text-[11px] text-[#7A5C69]">
                            {user
                              ? isBn
                                ? `বর্তমান একাউন্ট: ${user.email} (অ্যাডমিন অনুমতি নেই)`
                                : `Current account: ${user.email} (not authorized yet)`
                              : isBn
                              ? "মালিক বা অনুমোদিত Gmail একাউন্ট থাকলে সরাসরি Google দিয়ে প্রবেশ করুন"
                              : "Owner and pre-approved Gmail editors can sign in directly with Google."}
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => void onSignInGoogle()}
                        className="inline-flex items-center gap-2 px-3.5 py-2 bg-white border border-[#F3C6D6] text-[#6E1E3F] text-xs font-semibold rounded-md hover:bg-[#FCE4EC] transition-colors cursor-pointer"
                      >
                        <LogIn className="w-3.5 h-3.5" />
                        <span>
                          {user
                            ? isBn
                              ? "অন্য গুগল একাউন্ট"
                              : "Switch Google"
                            : isBn
                            ? "গুগল দিয়ে লগইন"
                            : "Google Login"}
                        </span>
                      </button>
                    </div>
                  </div>
                </>
              )}

              {/* Approved Editor Quick Action Banner */}
              {isAdmin && !isOwner && (
                <div className="p-4 bg-[#FDF1F4] border border-[#F3C6D6] rounded-lg flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <div className="text-xs font-semibold text-[#6E1E3F]">
                      {isBn
                        ? "আপনার গুগল একাউন্টে এডিট করার অনুমতি সক্রিয় রয়েছে"
                        : "Your Google Account Has Store Edit Permission"}
                    </div>
                    <p className="text-[11px] text-[#7A5C69] mt-0.5">
                      {user?.displayName ? `${user.displayName} · ` : ""}
                      {user?.email}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setActiveTab("products")}
                      className="px-3 py-1.5 bg-[#C2255C] text-white text-xs font-medium rounded hover:bg-[#A81D4E] cursor-pointer"
                    >
                      {isBn ? "প্রোডাক্ট এডিট করুন" : "Edit Products"}
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTab("brand")}
                      className="px-3 py-1.5 bg-white border border-[#F3C6D6] text-[#6E1E3F] text-xs font-medium rounded hover:border-[#C2255C] cursor-pointer"
                    >
                      {isBn ? "লোগো ও ব্র্যান্ডিং" : "Logo & Branding"}
                    </button>
                  </div>
                </div>
              )}

              {/* Storefront Edit Visibility Control (Admin only) */}
              {isAdmin && (
                <div className="bg-[#FDF1F4] border border-[#F3C6D6] rounded-lg p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h3 className="text-sm font-semibold text-[#6E1E3F]">
                      {isBn ? "পাবলিক এডিট বাটন নিয়ন্ত্রণ" : "Storefront Edit Access Mode"}
                    </h3>
                    <p className="text-xs text-[#7A5C69] mt-1">
                      {isBn
                        ? "চালু রাখলে সাধারণ ক্রেতারা প্রোডাক্ট কার্ডে এডিট বাটন দেখতে পাবেন না—শুধু অনুমোদিত এডিটররা এডিট করতে পারবেন।"
                        : "When restricted, inline Edit icons are hidden from shoppers and only approved editors can edit."}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={async () => {
                      const nextSettings: StoreSettings = {
                        ...storeSettings,
                        restrictEditToAdmins: !storeSettings.restrictEditToAdmins,
                      };
                      await onSaveStoreSettings(nextSettings);
                      setSavedFeedback(
                        nextSettings.restrictEditToAdmins
                          ? isBn
                            ? "শুধু অ্যাডমিনদের জন্য লক করা হয়েছে"
                            : "Locked to Admins only"
                          : isBn
                          ? "এডিট অপশন সবার জন্য উন্মুক্ত"
                          : "Edit controls visible"
                      );
                    }}
                    className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer shrink-0 whitespace-nowrap ${
                      storeSettings.restrictEditToAdmins
                        ? "bg-[#C2255C] text-white"
                        : "bg-[#FDF1F4] border border-[#F3C6D6] text-[#2A1821]"
                    }`}
                  >
                    {storeSettings.restrictEditToAdmins
                      ? isBn
                        ? "লক চালু (শুধু অ্যাডমিন)"
                        : "Restricted (Admins Only)"
                      : isBn
                      ? "উন্মুক্ত (সবাই দেখবে)"
                      : "Open Preview Mode"}
                  </button>
                </div>
              )}

              {/* Request Edit Permission Panel (Non-Admin Users: Name + Google Account) */}
              {!isAdmin && (
                <div className="bg-[#FDF1F4] border border-[#F3C6D6] rounded-lg p-5 space-y-4">
                  <div className="flex items-center gap-2.5">
                    <UserPlus className="w-5 h-5 text-[#6E1E3F]" />
                    <div>
                      <h3 className="text-sm font-semibold text-[#6E1E3F]">
                        {isBn
                          ? "নাম ও গুগল একাউন্ট দিয়ে এডিট অনুমতির আবেদন"
                          : "Request Edit Permission (Name & Google Account)"}
                      </h3>
                      <p className="text-xs text-[#7A5C69] mt-0.5">
                        {isBn
                          ? "আপনার নাম ও গুগল একাউন্ট (Gmail) বসান—মালিক অনুমতি দিলেই আপনি স্টোরের সবকিছু এডিট করতে পারবেন।"
                          : "Enter your Name and Google Account (Gmail). Once the owner grants access, you can edit the storefront."}
                      </p>
                    </div>
                  </div>

                  {myRequest && user ? (
                    <div className="p-4 bg-white border border-[#F3C6D6] rounded-md space-y-1.5 text-xs">
                      <div className="font-semibold text-[#6E1E3F]">
                        {isBn ? "আপনার অনুরোধের অবস্থা:" : "Request Status:"}{" "}
                        <span className="uppercase tracking-wider text-[#C2255C]">
                          {myRequest.status === "pending"
                            ? isBn
                              ? "অনুমোদনের অপেক্ষায়"
                              : "Pending Approval"
                            : myRequest.status === "approved"
                            ? isBn
                              ? "অনুমোদিত — এডিট করতে পারবেন"
                              : "Approved — Ready to Edit"
                            : isBn
                            ? "বাতিল"
                            : "Declined"}
                        </span>
                      </div>
                      <p className="text-[#7A5C69]">
                        <strong>{myRequest.displayName}</strong> · {myRequest.email}
                      </p>
                      {myRequest.note && (
                        <p className="text-[#7A5C69]">{myRequest.note}</p>
                      )}
                    </div>
                  ) : (
                    <form
                      onSubmit={async (e) => {
                        e.preventDefault();
                        if (permBusy) return;
                        setPermError(null);
                        const trimmedName = requestName.trim();
                        const trimmedGmail = requestGmail.trim();

                        if (!trimmedName) {
                          setPermError(
                            isBn ? "অনুগ্রহ করে আপনার নাম লিখুন।" : "Please enter your name."
                          );
                          return;
                        }
                        if (!user && !isValidEmailAddress(trimmedGmail)) {
                          setPermError(
                            isBn
                              ? "সঠিক গুগল একাউন্ট (Gmail) লিখুন।"
                              : "Please enter a valid Google Account (Gmail)."
                          );
                          return;
                        }

                        setPermBusy(true);
                        try {
                          let activeUser = user;
                          if (!activeUser) {
                            const signed = await onSignInGoogle(trimmedGmail);
                            if (!signed) {
                              setPermBusy(false);
                              return;
                            }
                            activeUser = signed;
                          }
                          const created = await submitEditRequestToCloud(
                            activeUser,
                            requestNote || "Requesting store editor permission",
                            trimmedName
                          );
                          setMyRequest(created);
                          setSavedFeedback(
                            isBn
                              ? "নাম ও গুগল একাউন্ট সহ অনুরোধ পাঠানো হয়েছে"
                              : "Request sent with Name & Google Account"
                          );
                        } catch (err) {
                          setPermError(
                            err instanceof Error
                              ? err.message
                              : "Could not send request"
                          );
                        } finally {
                          setPermBusy(false);
                        }
                      }}
                      className="space-y-3"
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-[11px] font-medium text-[#2A1821] mb-1">
                            {isBn ? "আপনার নাম (Name)" : "Your Name"}
                          </label>
                          <input
                            type="text"
                            required
                            value={requestName}
                            onChange={(e) => setRequestName(e.target.value)}
                            placeholder={isBn ? "যেমন: রাশেদ করিম" : "e.g. Rashed Karim"}
                            maxLength={100}
                            className="w-full px-3 py-2 text-xs bg-white border border-[#F3C6D6] rounded-md focus:border-[#C2255C] focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] font-medium text-[#2A1821] mb-1">
                            {isBn ? "গুগল একাউন্ট (Gmail)" : "Google Account (Gmail)"}
                          </label>
                          {user ? (
                            <div className="flex items-center justify-between gap-2 px-3 py-2 text-xs bg-white border border-[#F3C6D6] rounded-md text-[#6E1E3F]">
                              <span className="truncate font-medium">{user.email}</span>
                              <button
                                type="button"
                                onClick={() => void onSignInGoogle()}
                                className="text-[11px] underline shrink-0 cursor-pointer"
                              >
                                {isBn ? "বদলান" : "Switch"}
                              </button>
                            </div>
                          ) : (
                            <input
                              type="email"
                              required
                              value={requestGmail}
                              onChange={(e) => setRequestGmail(e.target.value)}
                              placeholder={
                                isBn ? "example@gmail.com" : "example@gmail.com"
                              }
                              className="w-full px-3 py-2 text-xs bg-white border border-[#F3C6D6] rounded-md focus:border-[#C2255C] focus:outline-none"
                            />
                          )}
                        </div>
                      </div>

                      <input
                        type="text"
                        value={requestNote}
                        onChange={(e) => setRequestNote(e.target.value)}
                        placeholder={
                          isBn
                            ? "কী কাজে এডিট করবেন সংক্ষেপে লিখুন (ঐচ্ছিক)..."
                            : "Optional note (e.g. Product & Dress updates)..."
                        }
                        maxLength={280}
                        className="w-full px-3 py-2 text-xs bg-white border border-[#F3C6D6] rounded-md focus:border-[#C2255C] focus:outline-none"
                      />

                      {permError && (
                        <p className="text-xs text-[#991B1B]">{permError}</p>
                      )}

                      <button
                        type="submit"
                        disabled={permBusy}
                        className="px-4 py-2.5 bg-[#C2255C] text-white text-xs font-medium rounded-md hover:bg-[#A81D4E] cursor-pointer disabled:opacity-60"
                      >
                        {permBusy
                          ? "..."
                          : user
                          ? isBn
                            ? "অনুমতির আবেদন পাঠান"
                            : "Send Edit Permission Request"
                          : isBn
                          ? "গুগল একাউন্ট যাচাই ও আবেদন পাঠান"
                          : "Verify Google Account & Send Request"}
                      </button>
                    </form>
                  )}
                </div>
              )}

              {/* Non-Google Admin & Staff Access Manager (Available to Owner & Non-Google Admins) */}
              {isAdmin && (isOwner || Boolean(customAdminSession)) && (
                <div className="bg-white border-2 border-[#C2255C] rounded-lg p-5 space-y-5">
                  <div className="flex items-start gap-2.5">
                    <UserCog className="w-5 h-5 text-[#6E1E3F] shrink-0 mt-0.5" />
                    <div>
                      <h3 className="text-sm font-semibold text-[#6E1E3F]">
                        {isBn
                          ? "গুগল একাউন্ট বাদে অ্যাডমিন অ্যাক্সেস তৈরি ও পরিচালনা"
                          : "Create & Manage Non-Google Admin Access"}
                      </h3>
                      <p className="text-xs text-[#7A5C69] mt-0.5">
                        {isBn
                          ? "যেকোনো ব্যক্তির নাম, ইউজারনেম ও পাসকোড সেট করে দিন—তিনি কোনো গুগল একাউন্ট ছাড়াই সরাসরি অ্যাডমিন প্যানেলে ঢুকে অর্ডার, প্রোডাক্ট, লোগো ও ফাইল ম্যানেজ করতে পারবেন।"
                          : "Assign a Name, Username, and Passcode so anyone can access the Admin Dashboard and edit the store without a Google account."}
                      </p>
                    </div>
                  </div>

                  {/* Create Non-Google Staff Admin Form */}
                  <form
                    onSubmit={async (e) => {
                      e.preventDefault();
                      if (staffBusy) return;
                      setStaffError(null);
                      setStaffBusy(true);
                      try {
                        const created = await createStaffAdminOnServer(
                          {
                            name: staffNameInput.trim(),
                            username: staffUsernameInput.trim().toLowerCase(),
                            passcode: staffPasscodeInput,
                            note: staffNoteInput.trim(),
                          },
                          customAdminSession?.token ?? null,
                          isOwner ? user : null
                        );
                        setStaffAdmins((prev) => [
                          created,
                          ...prev.filter((s) => s.username !== created.username),
                        ]);
                        setStaffNameInput("");
                        setStaffUsernameInput("");
                        setStaffPasscodeInput("");
                        setStaffNoteInput("");
                        setSavedFeedback(
                          isBn
                            ? `${created.name} (@${created.username}) অ্যাডমিন অ্যাক্সেস তৈরি হয়েছে`
                            : `Non-Google Admin @${created.username} created`
                        );
                      } catch (err) {
                        setStaffError(
                          err instanceof Error ? err.message : "Could not create admin access"
                        );
                      } finally {
                        setStaffBusy(false);
                      }
                    }}
                    className="space-y-3 p-4 bg-[#FDF1F4] border border-[#F3C6D6] rounded-md"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      <div>
                        <label className="block text-[11px] font-medium text-[#2A1821] mb-1">
                          {isBn ? "অ্যাডমিনের নাম (Name)" : "Admin Name"}
                        </label>
                        <input
                          type="text"
                          required
                          value={staffNameInput}
                          onChange={(e) => setStaffNameInput(e.target.value)}
                          placeholder={isBn ? "যেমন: রাশেদ করিম" : "e.g. Rashed Karim"}
                          maxLength={80}
                          className="w-full px-3 py-2 text-xs bg-white border border-[#F3C6D6] rounded-md focus:border-[#C2255C] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-medium text-[#2A1821] mb-1">
                          {isBn ? "ইউজারনেম / আইডি (Username)" : "Username / ID"}
                        </label>
                        <input
                          type="text"
                          required
                          value={staffUsernameInput}
                          onChange={(e) =>
                            setStaffUsernameInput(e.target.value.toLowerCase().replace(/\s+/g, ""))
                          }
                          placeholder={isBn ? "যেমন: rashed01" : "e.g. rashed01"}
                          maxLength={32}
                          className="w-full px-3 py-2 text-xs bg-white border border-[#F3C6D6] rounded-md focus:border-[#C2255C] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-medium text-[#2A1821] mb-1">
                          {isBn ? "গোপন পাসকোড (min 6)" : "Passcode (min 6 chars)"}
                        </label>
                        <input
                          type="password"
                          required
                          minLength={6}
                          maxLength={128}
                          value={staffPasscodeInput}
                          onChange={(e) => setStaffPasscodeInput(e.target.value)}
                          placeholder="••••••"
                          className="w-full px-3 py-2 text-xs bg-white border border-[#F3C6D6] rounded-md focus:border-[#C2255C] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-2.5">
                      <input
                        type="text"
                        value={staffNoteInput}
                        onChange={(e) => setStaffNoteInput(e.target.value)}
                        placeholder={
                          isBn
                            ? "দায়িত্ব লিখুন (ঐচ্ছিক, যেমন: ড্রেস ও অর্ডার ম্যানেজার)"
                            : "Optional role note (e.g. Orders & Catalog Manager)"
                        }
                        maxLength={160}
                        className="flex-1 px-3 py-2 text-xs bg-white border border-[#F3C6D6] rounded-md focus:border-[#C2255C] focus:outline-none"
                      />
                      <button
                        type="submit"
                        disabled={staffBusy}
                        className="px-4 py-2 bg-[#C2255C] text-white text-xs font-semibold rounded-md hover:bg-[#A81D4E] cursor-pointer disabled:opacity-60 whitespace-nowrap"
                      >
                        {staffBusy
                          ? "..."
                          : isBn
                          ? "গুগল ছাড়া অ্যাডমিন যোগ করুন"
                          : "Create Non-Google Admin"}
                      </button>
                    </div>
                  </form>

                  {staffError && <p className="text-xs text-[#991B1B]">{staffError}</p>}

                  {/* List of Non-Google Staff Admins */}
                  {staffAdmins.length > 0 && (
                    <div className="space-y-2">
                      <div className="text-xs font-semibold text-[#6E1E3F]">
                        {isBn
                          ? `সক্রিয় গুগল-ছাড়া অ্যাডমিনগণ (${staffAdmins.length})`
                          : `Active Non-Google Admins (${staffAdmins.length})`}
                      </div>
                      {staffAdmins.map((st) => (
                        <div
                          key={st.id}
                          className="p-3 bg-[#FDF1F4] border border-[#F3C6D6] rounded-md flex items-center justify-between gap-3 text-xs"
                        >
                          <div className="min-w-0">
                            <div className="font-semibold text-[#2A1821] truncate flex items-center gap-2">
                              <span>{st.name}</span>
                              <span className="px-1.5 py-0.5 bg-[#FDF1F4] text-[#6E1E3F] font-mono text-[10px] rounded">
                                @{st.username}
                              </span>
                            </div>
                            <div className="text-[11px] text-[#7A5C69] truncate">
                              {st.note || (isBn ? "পূর্ণ স্টোর অ্যাডমিন অ্যাক্সেস" : "Full Admin Access")} ·{" "}
                              {isBn ? "তৈরি করেছেন:" : "Created by:"} {st.createdBy}
                            </div>
                          </div>
                          <button
                            type="button"
                            disabled={staffBusy}
                            onClick={async () => {
                              setStaffBusy(true);
                              try {
                                await revokeStaffAdminOnServer(
                                  st.id,
                                  customAdminSession?.token ?? null,
                                  isOwner ? user : null
                                );
                                setStaffAdmins((prev) => prev.filter((item) => item.id !== st.id));
                                setSavedFeedback(
                                  isBn ? `${st.name}-এর অ্যাক্সেস বাতিল হয়েছে` : `Removed @${st.username}`
                                );
                              } finally {
                                setStaffBusy(false);
                              }
                            }}
                            className="px-2.5 py-1 text-[11px] font-medium text-[#991B1B] bg-[#FCE4EC] rounded hover:bg-[#F3C6D6] cursor-pointer shrink-0"
                          >
                            {isBn ? "বাতিল" : "Revoke"}
                          </button>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Master Passcode Setup / Update for Owner & Master Admin */}
                  {(isOwner || customAdminSession?.admin.role === "master") &&
                    !authStatus?.envConfigured && (
                      <form
                        onSubmit={async (e) => {
                          e.preventDefault();
                          if (staffBusy) return;
                          setStaffError(null);
                          setStaffBusy(true);
                          try {
                            await setServerMasterPasscode(
                              masterPasscodeUpdateInput,
                              customAdminSession?.token ?? null,
                              isOwner ? user : null
                            );
                            setAuthStatus((prev) =>
                              prev ? { ...prev, claimed: true } : prev
                            );
                            setMasterPasscodeUpdateInput("");
                            setSavedFeedback(
                              isBn
                                ? "মাস্টার অ্যাডমিন পাসকোড আপডেট হয়েছে"
                                : "Master passcode updated"
                            );
                          } catch (err) {
                            setStaffError(
                              err instanceof Error
                                ? err.message
                                : "Could not update master passcode"
                            );
                          } finally {
                            setStaffBusy(false);
                          }
                        }}
                        className="pt-3 border-t border-[#F3C6D6] flex flex-col sm:flex-row sm:items-center justify-between gap-2.5"
                      >
                        <div className="text-[11px] text-[#7A5C69]">
                          <strong className="text-[#6E1E3F]">
                            {isBn ? "মাস্টার পাসকোড:" : "Master Passcode:"}
                          </strong>{" "}
                          {authStatus?.claimed
                            ? isBn
                              ? "সেট করা আছে (চাইলে পরিবর্তন করুন)"
                              : "Configured (update anytime)"
                            : isBn
                            ? "সেট করে রাখুন যাতে গুগল ছাড়াই লগইন করা যায়"
                            : "Set a master passcode for quick non-Google login"}
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <input
                            type="password"
                            required
                            minLength={6}
                            maxLength={128}
                            value={masterPasscodeUpdateInput}
                            onChange={(e) => setMasterPasscodeUpdateInput(e.target.value)}
                            placeholder={isBn ? "নতুন মাস্টার পাসকোড" : "New master passcode"}
                            className="px-3 py-1.5 text-xs bg-white border border-[#F3C6D6] rounded-md focus:border-[#C2255C] focus:outline-none"
                          />
                          <button
                            type="submit"
                            disabled={staffBusy}
                            className="px-3 py-1.5 bg-white border border-[#F3C6D6] text-[#6E1E3F] text-xs font-semibold rounded-md hover:bg-[#FCE4EC] cursor-pointer whitespace-nowrap"
                          >
                            {isBn ? "সেট/বদলান" : "Save Passcode"}
                          </button>
                        </div>
                      </form>
                    )}
                </div>
              )}

              {/* Owner Editor Management Panel */}
              {isOwner && (
                <>
                  {/* Direct Name + Google Account Permission Manager */}
                  <div className="bg-[#FDF1F4] border border-[#F3C6D6] rounded-lg p-5 space-y-4">
                    <div className="flex items-start gap-2.5">
                      <Mail className="w-5 h-5 text-[#6E1E3F] shrink-0 mt-0.5" />
                      <div>
                        <h3 className="text-sm font-semibold text-[#6E1E3F]">
                          {isBn
                            ? "গুগল একাউন্ট ও নাম বসিয়ে এডিট অনুমতি দিন"
                            : "Grant Edit Permission (Name & Google Account)"}
                        </h3>
                        <p className="text-xs text-[#7A5C69] mt-0.5">
                          {isBn
                            ? "এডিটরের নাম এবং গুগল একাউন্ট (Gmail) বসিয়ে অনুমতি দিন। তিনি এই গুগল একাউন্টে লগ-ইন করলেই প্রোডাক্ট, ড্রেস, লোগো ও ফাইল এডিটের কাজ করতে পারবেন।"
                            : "Enter the editor's Name and Google Account (Gmail). Once added, signing in with that Google Account unlocks full storefront editing."}
                        </p>
                      </div>
                    </div>

                    <form
                      onSubmit={async (e) => {
                        e.preventDefault();
                        if (!user || permBusy) return;
                        setPermError(null);
                        const cleanName = editorNameInput.trim();
                        if (!cleanName) {
                          setPermError(
                            isBn
                              ? "অনুগ্রহ করে এডিটরের নাম লিখুন।"
                              : "Please enter the editor's name."
                          );
                          return;
                        }
                        if (!isValidEmailAddress(gmailInput)) {
                          setPermError(
                            isBn
                              ? "সঠিক গুগল একাউন্ট (Gmail) লিখুন (যেমন: name@gmail.com)"
                              : "Please enter a valid Google Account (e.g. name@gmail.com)"
                          );
                          return;
                        }
                        setPermBusy(true);
                        try {
                          const created = await grantEmailPermissionInCloud(
                            gmailInput,
                            cleanName,
                            "",
                            user
                          );
                          setAllowedEmails((prev) => [
                            created,
                            ...prev.filter((item) => item.email !== created.email),
                          ]);
                          setEditorNameInput("");
                          setGmailInput("");
                          setSavedFeedback(
                            isBn
                              ? `${cleanName} (${created.email}) এডিট করার অনুমতি পেয়েছেন`
                              : `Edit access granted to ${cleanName}`
                          );
                        } catch (err) {
                          setPermError(
                            err instanceof Error
                              ? err.message
                              : "Could not add Google Account"
                          );
                        } finally {
                          setPermBusy(false);
                        }
                      }}
                      className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-end"
                    >
                      <div className="sm:col-span-4">
                        <label className="block text-[11px] font-medium text-[#2A1821] mb-1">
                          {isBn ? "নাম (Name)" : "Editor Name"}
                        </label>
                        <input
                          type="text"
                          required
                          value={editorNameInput}
                          onChange={(e) => setEditorNameInput(e.target.value)}
                          placeholder={isBn ? "এডিটরের নাম লিখুন" : "e.g. Karim Ahmed"}
                          maxLength={100}
                          className="w-full px-3 py-2 text-xs bg-white border border-[#F3C6D6] rounded-md focus:border-[#C2255C] focus:outline-none"
                        />
                      </div>
                      <div className="sm:col-span-5">
                        <label className="block text-[11px] font-medium text-[#2A1821] mb-1">
                          {isBn ? "গুগল একাউন্ট (Gmail)" : "Google Account (Gmail)"}
                        </label>
                        <input
                          type="email"
                          required
                          value={gmailInput}
                          onChange={(e) => setGmailInput(e.target.value)}
                          placeholder="example@gmail.com"
                          className="w-full px-3 py-2 text-xs bg-white border border-[#F3C6D6] rounded-md focus:border-[#C2255C] focus:outline-none"
                        />
                      </div>
                      <div className="sm:col-span-3">
                        <button
                          type="submit"
                          disabled={permBusy}
                          className="w-full px-3 py-2 bg-[#C2255C] text-white text-xs font-medium rounded-md hover:bg-[#A81D4E] cursor-pointer disabled:opacity-60 whitespace-nowrap"
                        >
                          {isBn ? "অনুমতি দিন" : "Grant Access"}
                        </button>
                      </div>
                    </form>

                    {permError && (
                      <p className="text-xs text-[#991B1B]">{permError}</p>
                    )}

                    <div className="space-y-2 pt-2">
                      <div className="p-3 bg-[#FDF1F4] border border-[#F3C6D6] rounded-md flex items-center justify-between gap-2 text-xs">
                        <div>
                          <div className="font-semibold text-[#6E1E3F]">
                            {isBn ? "মালিক (Owner)" : "Store Owner"} · shobujkabir1976@gmail.com
                          </div>
                          <div className="text-[11px] text-[#7A5C69]">
                            {isBn ? "সম্পূর্ণ এডিট ও অনুমতির অধিকার" : "Primary Owner · Full Permissions"}
                          </div>
                        </div>
                        <span className="px-2 py-1 bg-[#C2255C] text-white text-[10px] uppercase tracking-wider rounded">
                          Owner
                        </span>
                      </div>

                      {allowedEmails.map((entry) => (
                        <div
                          key={entry.email}
                          className="p-3 bg-[#FDF1F4] border border-[#F3C6D6] rounded-md flex items-center justify-between gap-3 text-xs"
                        >
                          <div className="min-w-0">
                            <div className="font-semibold text-[#2A1821] truncate flex items-center gap-2">
                              <span>{entry.name || entry.email}</span>
                              <span className="px-1.5 py-0.5 bg-[#FDF1F4] text-[#6E1E3F] text-[10px] font-medium rounded">
                                {isBn ? "এডিট করতে পারবেন" : "Can Edit"}
                              </span>
                            </div>
                            <div className="text-[11px] text-[#7A5C69] truncate">
                              {entry.email}
                              {entry.note ? ` · ${entry.note}` : ""}
                            </div>
                          </div>
                          <button
                            type="button"
                            disabled={permBusy}
                            onClick={async () => {
                              setPermBusy(true);
                              try {
                                await revokeEmailPermissionInCloud(entry.email);
                                setAllowedEmails((prev) =>
                                  prev.filter((item) => item.email !== entry.email)
                                );
                                setSavedFeedback(
                                  isBn ? "অনুমতি বাতিল করা হয়েছে" : "Access removed"
                                );
                              } finally {
                                setPermBusy(false);
                              }
                            }}
                            className="px-3 py-1.5 text-xs font-medium text-[#991B1B] bg-[#FCE4EC] rounded hover:bg-[#F3C6D6] cursor-pointer shrink-0"
                          >
                            {isBn ? "বাতিল করুন" : "Revoke"}
                          </button>
                        </div>
                      ))}

                      {editors.map((ed) => (
                        <div
                          key={ed.uid}
                          className="p-3 bg-[#FDF1F4] border border-[#F3C6D6] rounded-md flex items-center justify-between gap-3 text-xs"
                        >
                          <div className="min-w-0">
                            <div className="font-semibold text-[#2A1821] truncate">
                              {ed.email}
                            </div>
                            <div className="font-mono text-[10px] text-[#7A5C69] truncate">
                              UID: {ed.uid}
                            </div>
                          </div>
                          <button
                            type="button"
                            disabled={permBusy}
                            onClick={async () => {
                              setPermBusy(true);
                              try {
                                await revokeEditorPermissionInCloud(ed.uid);
                                setEditors((prev) =>
                                  prev.filter((item) => item.uid !== ed.uid)
                                );
                                setSavedFeedback(
                                  isBn ? "অনুমতি বাতিল করা হয়েছে" : "Editor removed"
                                );
                              } finally {
                                setPermBusy(false);
                              }
                            }}
                            className="px-3 py-1.5 text-xs font-medium text-[#991B1B] bg-[#FCE4EC] rounded hover:bg-[#F3C6D6] cursor-pointer shrink-0"
                          >
                            {isBn ? "বাতিল করুন" : "Revoke"}
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Pending Edit Requests */}
                  <div className="bg-[#FDF1F4] border border-[#F3C6D6] rounded-lg p-5 space-y-4">
                    <h3 className="text-sm font-semibold text-[#6E1E3F]">
                      {isBn
                        ? `এডিট অনুমতির আবেদনসমূহ (${editRequests.filter((r) => r.status === "pending").length})`
                        : `Pending Edit Requests (${editRequests.filter((r) => r.status === "pending").length})`}
                    </h3>
                    {editRequests.filter((r) => r.status === "pending").length === 0 ? (
                      <p className="text-xs text-[#7A5C69]">
                        {isBn
                          ? "এই মুহূর্তে কোনো অপেক্ষমাণ আবেদন নেই।"
                          : "No pending permission requests right now."}
                      </p>
                    ) : (
                      <div className="space-y-2.5">
                        {editRequests
                          .filter((r) => r.status === "pending")
                          .map((req) => (
                            <div
                              key={req.uid}
                              className="p-3 bg-[#FDF1F4] border border-[#F3C6D6] rounded-md flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                            >
                              <div className="min-w-0">
                                <div className="text-xs font-semibold text-[#2A1821] truncate">
                                  {req.displayName} · {req.email}
                                </div>
                                <div className="text-[11px] text-[#7A5C69] truncate">
                                  {req.note || "Requested editor access"}
                                </div>
                              </div>
                              <div className="flex items-center gap-2 shrink-0">
                                <button
                                  type="button"
                                  disabled={permBusy}
                                  onClick={async () => {
                                    setPermBusy(true);
                                    try {
                                      await grantEditorPermissionInCloud(
                                        req.uid,
                                        req.email,
                                        true,
                                        req.displayName,
                                        user ?? undefined
                                      );
                                      setEditRequests((prev) =>
                                        prev.map((item) =>
                                          item.uid === req.uid
                                            ? { ...item, status: "approved" }
                                            : item
                                        )
                                      );
                                      const normalizedEmail = req.email.trim().toLowerCase();
                                      setAllowedEmails((prev) => [
                                        {
                                          email: normalizedEmail,
                                          name: req.displayName,
                                          addedBy: user?.uid ?? "",
                                          createdAt: new Date().toISOString(),
                                        },
                                        ...prev.filter((e) => e.email !== normalizedEmail),
                                      ]);
                                      setSavedFeedback(
                                        isBn
                                          ? `${req.displayName} কে এডিট অনুমতি দেওয়া হয়েছে`
                                          : `${req.displayName} approved`
                                      );
                                    } finally {
                                      setPermBusy(false);
                                    }
                                  }}
                                  className="inline-flex items-center gap-1 px-3 py-1.5 bg-[#C2255C] text-white text-xs font-medium rounded hover:bg-[#A81D4E] cursor-pointer"
                                >
                                  <UserCheck className="w-3.5 h-3.5" />
                                  <span>{isBn ? "অনুমতি দিন" : "Approve"}</span>
                                </button>
                                <button
                                  type="button"
                                  disabled={permBusy}
                                  onClick={async () => {
                                    setPermBusy(true);
                                    try {
                                      await rejectEditRequestInCloud(req.uid);
                                      setEditRequests((prev) =>
                                        prev.map((item) =>
                                          item.uid === req.uid
                                            ? { ...item, status: "rejected" }
                                            : item
                                        )
                                      );
                                    } finally {
                                      setPermBusy(false);
                                    }
                                  }}
                                  className="inline-flex items-center gap-1 px-3 py-1.5 bg-[#FCE4EC] text-[#991B1B] text-xs font-medium rounded hover:bg-[#F3C6D6] cursor-pointer"
                                >
                                  <UserX className="w-3.5 h-3.5" />
                                  <span>{isBn ? "বাতিল" : "Reject"}</span>
                                </button>
                              </div>
                            </div>
                          ))}
                      </div>
                    )}
                  </div>
                </>
              )}
            </div>
          ) : activeTab === "orders" && isAdmin ? (
            <div className="max-w-5xl mx-auto space-y-6">
              {/* Summary KPIs */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-4 bg-[#FDF1F4] border border-[#F3C6D6] rounded-lg flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-md bg-[#6E1E3F] text-[#FCE4EC] flex items-center justify-center shrink-0">
                    <Package className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[11px] text-[#7A5C69]">
                      {isBn ? "মোট প্রোডাক্ট" : "Total Products"}
                    </div>
                    <div className="text-xl font-serif font-semibold text-[#6E1E3F]">
                      {products.length}
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-[#FDF1F4] border border-[#F3C6D6] rounded-lg flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-md bg-[#6E1E3F] text-[#FCE4EC] flex items-center justify-center shrink-0">
                    <LayoutDashboard className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[11px] text-[#7A5C69]">
                      {isBn ? "মোট অর্ডার" : "Total Orders"}
                    </div>
                    <div className="text-xl font-serif font-semibold text-[#6E1E3F]">
                      {orders.length}
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-[#FDF1F4] border border-[#F3C6D6] rounded-lg flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-md bg-[#6E1E3F] text-[#FCE4EC] flex items-center justify-center shrink-0">
                    <TrendingUp className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[11px] text-[#7A5C69]">
                      {isBn ? "মোট বিক্রয়" : "Total Sales"}
                    </div>
                    <div className="text-xl font-serif font-semibold text-[#6E1E3F]">
                      {formatBdt(
                        orders.reduce((sum, ord) => sum + (ord.totalBdt || 0), 0)
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Admin Shortcuts */}
              <div className="p-4 bg-[#FDF1F4] border border-[#F3C6D6] rounded-lg flex flex-wrap items-center justify-between gap-3">
                <div className="text-xs font-semibold text-[#6E1E3F]">
                  {isBn ? "দ্রুত অ্যাডমিন কাজ" : "Quick Admin Actions"}
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setActiveTab("products")}
                    className="px-3 py-1.5 bg-[#C2255C] text-white text-xs font-medium rounded hover:bg-[#A81D4E] cursor-pointer"
                  >
                    {isBn ? "প্রোডাক্ট যোগ ও এডিট" : "Add & Edit Products"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab("brand")}
                    className="px-3 py-1.5 bg-white border border-[#F3C6D6] text-[#6E1E3F] text-xs font-medium rounded hover:border-[#C2255C] cursor-pointer"
                  >
                    {isBn ? "লোগো ও স্লাইডশো" : "Logo & Slideshow"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab("permissions")}
                    className="px-3 py-1.5 bg-white border border-[#F3C6D6] text-[#6E1E3F] text-xs font-medium rounded hover:border-[#C2255C] cursor-pointer"
                  >
                    {isBn ? "এডিটর / Gmail অনুমতি" : "Manage Admins"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab("files")}
                    className="px-3 py-1.5 bg-white border border-[#F3C6D6] text-[#6E1E3F] text-xs font-medium rounded hover:border-[#C2255C] cursor-pointer"
                  >
                    {isBn ? "ক্লাউড ফাইল ভল্ট" : "Cloud File Vault"}
                  </button>
                </div>
              </div>

              {/* Orders Management List & Date-Wise Order Sheet */}
              <div className="bg-[#FDF1F4] border border-[#F3C6D6] rounded-lg p-5 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h3 className="text-sm font-semibold text-[#6E1E3F]">
                      {ordersViewMode === "sheet"
                        ? isBn
                          ? "তারিখ ওয়াইজ অর্ডার শীট (Date-Wise Order Sheet)"
                          : "Date-Wise Order Sheet"
                        : isBn
                        ? "কাস্টমার অর্ডারসমূহ (Order Management)"
                        : "Customer Orders Management"}
                    </h3>
                    <p className="text-xs text-[#7A5C69] mt-0.5">
                      {ordersViewMode === "sheet"
                        ? isBn
                          ? "তারিখ অনুযায়ী অর্ডার দেখুন, ফিল্টার করুন এবং CSV/Excel শীট ডাউনলোড করুন।"
                          : "Inspect orders grouped by date, filter date ranges, update status, or export CSV."
                        : isBn
                        ? "অর্ডারের স্ট্যাটাস পরিবর্তন করলে সাথে সাথে গুগল ক্লাউডে সেভ হবে।"
                        : "Update fulfillment status directly to Google Cloud."}
                    </p>
                  </div>

                  <div className="inline-flex items-center gap-1 p-1 bg-white border border-[#F3C6D6] rounded-md self-start sm:self-auto shrink-0">
                    <button
                      type="button"
                      onClick={() => setOrdersViewMode("sheet")}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded transition-colors cursor-pointer ${
                        ordersViewMode === "sheet"
                          ? "bg-[#6E1E3F] text-white"
                          : "text-[#6E1E3F] hover:bg-[#FDF1F4]"
                      }`}
                    >
                      <Table2 className="w-3.5 h-3.5" />
                      <span>
                        {isBn ? "তারিখ ওয়াইজ শীট" : "Date-Wise Sheet"}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setOrdersViewMode("cards")}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded transition-colors cursor-pointer ${
                        ordersViewMode === "cards"
                          ? "bg-[#6E1E3F] text-white"
                          : "text-[#6E1E3F] hover:bg-[#FDF1F4]"
                      }`}
                    >
                      <List className="w-3.5 h-3.5" />
                      <span>{isBn ? "কার্ড তালিকা" : "Order Cards"}</span>
                    </button>
                  </div>
                </div>

                {ordersViewMode === "sheet" ? (
                  <DateWiseOrderSheet
                    language={language}
                    orders={orders}
                    updatingOrderId={updatingOrderId}
                    onUpdateOrderStatus={async (orderId, nextStatus) => {
                      if (!onUpdateOrderStatus) return;
                      setUpdatingOrderId(orderId);
                      try {
                        await onUpdateOrderStatus(orderId, nextStatus);
                        setSavedFeedback(
                          isBn
                            ? `#${orderId} স্ট্যাটাস আপডেট হয়েছে`
                            : `#${orderId} updated to ${nextStatus}`
                        );
                      } finally {
                        setUpdatingOrderId(null);
                      }
                    }}
                  />
                ) : orders.length === 0 ? (
                  <p className="text-xs text-[#7A5C69] py-4 text-center">
                    {isBn ? "এখনো কোনো অর্ডার আসেনি।" : "No orders received yet."}
                  </p>
                ) : (
                  <div className="space-y-3">
                    {orders.map((order) => (
                      <div
                        key={order.id}
                        className="p-4 bg-[#FDF1F4] border border-[#F3C6D6] rounded-md flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                      >
                        <div className="space-y-1 min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-xs font-mono font-semibold text-[#6E1E3F]">
                              #{order.id}
                            </span>
                            <span className="text-[11px] px-2 py-0.5 rounded bg-white border border-[#F3C6D6] text-[#6E1E3F] font-medium">
                              {order.paymentMethod}
                            </span>
                            <span className="text-[11px] text-[#7A5C69]">
                              {order.createdAt}
                            </span>
                          </div>
                          <div className="text-xs font-semibold text-[#2A1821]">
                            {order.customerName} · {order.phone}
                          </div>
                          <div className="text-[11px] text-[#7A5C69] truncate">
                            {order.city} — {order.address}
                          </div>
                          <div className="text-[11px] text-[#7A5C69]">
                            {order.items
                              .map((it) => `${it.name} (${it.variantLabel}) × ${it.quantity}`)
                              .join(", ")}
                          </div>
                        </div>

                        <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2 shrink-0">
                          <div className="text-sm font-semibold text-[#6E1E3F]">
                            {formatBdt(order.totalBdt)}
                          </div>
                          <select
                            value={order.status}
                            disabled={updatingOrderId === order.id}
                            aria-label={`Order status for ${order.id}`}
                            onChange={async (e) => {
                              const nextStatus = e.target.value as OrderRecord["status"];
                              if (!onUpdateOrderStatus) return;
                              setUpdatingOrderId(order.id);
                              try {
                                await onUpdateOrderStatus(order.id, nextStatus);
                                setSavedFeedback(
                                  isBn
                                    ? `#${order.id} স্ট্যাটাস আপডেট হয়েছে`
                                    : `#${order.id} updated to ${nextStatus}`
                                );
                              } finally {
                                setUpdatingOrderId(null);
                              }
                            }}
                            className="px-2.5 py-1.5 text-xs font-medium bg-white border border-[#E6A9BE] rounded text-[#6E1E3F] focus:outline-none cursor-pointer disabled:opacity-60"
                          >
                            <option value="Confirmed">
                              {isBn ? "কনফার্মড (Confirmed)" : "Confirmed"}
                            </option>
                            <option value="Quality Inspected">
                              {isBn ? "কোয়ালিটি চেকড (Inspected)" : "Quality Inspected"}
                            </option>
                            <option value="Dispatched">
                              {isBn ? "ডিসপ্যাচড (Dispatched)" : "Dispatched"}
                            </option>
                            <option value="Delivered">
                              {isBn ? "ডেলিভারড (Delivered)" : "Delivered"}
                            </option>
                          </select>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ) : activeTab === "files" ? (
            <div className="max-w-4xl mx-auto space-y-6">
              {!isAdmin ? (
                <div className="p-6 bg-[#FDF1F4] border border-[#F3C6D6] rounded-lg text-center space-y-3">
                  <Lock className="w-7 h-7 text-[#C2255C] mx-auto" />
                  <h3 className="text-sm font-semibold text-[#6E1E3F]">
                    {isBn
                      ? "ফাইল সংরক্ষণ ভল্ট শুধু অনুমোদিত এডিটরদের জন্য"
                      : "Cloud File Vault is Restricted to Authorized Admins"}
                  </h3>
                  <p className="text-xs text-[#7A5C69] max-w-md mx-auto">
                    {isBn
                      ? "গুগল ক্লাউডে ফাইল, ছবি ও স্টোর ব্যাকআপ সংরক্ষণ করতে মালিক অথবা অনুমোদিত Gmail অ্যাকাউন্ট দিয়ে সাইন-ইন করুন।"
                      : "Sign in with the owner or an authorized Gmail account to upload, preserve, and restore store files."}
                  </p>
                  {!user && (
                    <button
                      type="button"
                      onClick={() => void onSignInGoogle()}
                      className="px-4 py-2 bg-[#C2255C] text-white text-xs font-medium rounded-md hover:bg-[#A81D4E] cursor-pointer"
                    >
                      {isBn ? "গুগল দিয়ে সাইন ইন" : "Sign in with Google"}
                    </button>
                  )}
                </div>
              ) : (
                <>
                  {/* Upload & Preserve File to Google Cloud */}
                  <div className="bg-[#FDF1F4] border border-[#F3C6D6] rounded-lg p-5 space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div>
                        <h3 className="text-sm font-semibold text-[#6E1E3F]">
                          {isBn
                            ? "গুগল ক্লাউড ফাইল সংরক্ষণ (File Vault)"
                            : "Google Cloud File Preservation Vault"}
                        </h3>
                        <p className="text-xs text-[#7A5C69] mt-0.5">
                          {isBn
                            ? "লোগো, প্রোডাক্টের ছবি, PDF/ডকুমেন্ট ও স্টোর ব্যাকআপ নিরাপদে গুগল ক্লাউডে সংরক্ষণ করুন। ছবি স্বয়ংক্রিয়ভাবে অপ্টিমাইজ হয়।"
                            : "Upload and preserve logos, product photos, PDFs/documents, and catalog backups in Google Cloud Firestore. Images auto-optimize."}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                      <select
                        value={fileUploadCategory}
                        onChange={(e) =>
                          setFileUploadCategory(e.target.value as StoreFileCategory)
                        }
                        className="px-3 py-2.5 text-xs bg-white border border-[#F3C6D6] rounded-md text-[#2A1821] focus:outline-none"
                      >
                        <option value="product-media">
                          {isBn ? "প্রোডাক্ট ছবি (Product Media)" : "Product Media"}
                        </option>
                        <option value="brand-asset">
                          {isBn ? "লোগো / ব্র্যান্ড ফাইল" : "Brand Asset / Logo"}
                        </option>
                        <option value="document">
                          {isBn ? "ডকুমেন্ট / ইনভয়েস (PDF/TXT/CSV)" : "Document (PDF/TXT/CSV)"}
                        </option>
                        <option value="backup">
                          {isBn ? "ব্যাকআপ ফাইল" : "Store Backup"}
                        </option>
                      </select>

                      <input
                        ref={vaultFileInputRef}
                        type="file"
                        accept="image/*,.pdf,.json,.csv,.txt,.doc,.docx"
                        className="hidden"
                        onChange={async (e) => {
                          const file = e.target.files?.[0];
                          e.target.value = "";
                          if (!file || (!user && !customAdminSession)) return;
                          setFileError(null);
                          setFileBusy(true);
                          try {
                            const prepared = await prepareFileForCloudVault(file);
                            const saved =
                              user && user.emailVerified
                                ? await uploadStoreFileToCloud(
                                    {
                                      name: file.name,
                                      mimeType: prepared.mimeType,
                                      dataUrl: prepared.dataUrl,
                                      category: fileUploadCategory,
                                    },
                                    user
                                  )
                                : await uploadStoreFileToServer(
                                    {
                                      name: file.name,
                                      mimeType: prepared.mimeType,
                                      dataUrl: prepared.dataUrl,
                                      category: fileUploadCategory,
                                    },
                                    customAdminSession?.token ?? null,
                                    null
                                  );
                            setStoreFiles((prev) => [saved, ...prev]);
                            setSavedFeedback(
                              isBn
                                ? `${file.name} ক্লাউডে সংরক্ষিত হয়েছে`
                                : `${file.name} saved to Vault`
                            );
                          } catch (err) {
                            setFileError(
                              err instanceof Error
                                ? err.message
                                : "File upload failed"
                            );
                          } finally {
                            setFileBusy(false);
                          }
                        }}
                      />

                      <button
                        type="button"
                        disabled={fileBusy}
                        onClick={() => vaultFileInputRef.current?.click()}
                        className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#C2255C] text-white text-xs font-medium rounded-md hover:bg-[#A81D4E] cursor-pointer disabled:opacity-60"
                      >
                        <HardDriveUpload className="w-4 h-4" />
                        <span>
                          {fileBusy
                            ? isBn
                              ? "সংরক্ষণ হচ্ছে..."
                              : "Saving..."
                            : isBn
                            ? "ফাইল আপলোড ও সংরক্ষণ করুন"
                            : "Upload & Save File"}
                        </span>
                      </button>
                    </div>

                    {fileError && (
                      <p className="text-xs text-[#991B1B]">{fileError}</p>
                    )}
                  </div>

                  {/* Full Store Backup & Restore */}
                  <div className="bg-[#FDF1F4] border border-[#F3C6D6] rounded-lg p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <h3 className="text-sm font-semibold text-[#6E1E3F]">
                        {isBn
                          ? "সম্পূর্ণ স্টোর ব্যাকআপ ও রিস্টোর"
                          : "Full Store Backup & Restore"}
                      </h3>
                      <p className="text-xs text-[#7A5C69] mt-0.5">
                        {isBn
                          ? "সব ড্রেস, প্রোডাক্ট, লোগো ও সেটিংস একসাথে JSON ফাইল হিসেবে সংরক্ষণ বা পুনরুদ্ধার করুন।"
                          : "Export or restore all products, dresses, branding, and logo settings as a portable JSON file."}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <button
                        type="button"
                        disabled={fileBusy}
                        onClick={async () => {
                          setFileError(null);
                          setFileBusy(true);
                          try {
                            const backupObj = {
                              app: "ÁURA AVENUE",
                              exportedAt: new Date().toISOString(),
                              storeSettings,
                              products,
                            };
                            const jsonStr = JSON.stringify(backupObj, null, 2);
                            const blob = new Blob([jsonStr], {
                              type: "application/json",
                            });
                            const fileName = `aura-avenue-backup-${new Date()
                              .toISOString()
                              .slice(0, 10)}.json`;
                            const url = URL.createObjectURL(blob);
                            const a = document.createElement("a");
                            a.href = url;
                            a.download = fileName;
                            document.body.appendChild(a);
                            a.click();
                            a.remove();
                            URL.revokeObjectURL(url);

                            if (user && user.emailVerified) {
                              const base64 = btoa(
                                unescape(encodeURIComponent(jsonStr))
                              );
                              const dataUrl = `data:application/json;base64,${base64}`;
                              if (dataUrl.length <= 740000) {
                                const saved = await uploadStoreFileToCloud(
                                  {
                                    name: fileName,
                                    mimeType: "application/json",
                                    dataUrl,
                                    category: "backup",
                                  },
                                  user
                                );
                                setStoreFiles((prev) => [saved, ...prev]);
                              }
                            } else if (customAdminSession?.token) {
                              const base64 = btoa(
                                unescape(encodeURIComponent(jsonStr))
                              );
                              const dataUrl = `data:application/json;base64,${base64}`;
                              if (dataUrl.length <= 740000) {
                                const saved = await uploadStoreFileToServer(
                                  {
                                    name: fileName,
                                    mimeType: "application/json",
                                    dataUrl,
                                    category: "backup",
                                  },
                                  customAdminSession.token,
                                  null
                                );
                                setStoreFiles((prev) => [saved, ...prev]);
                              }
                            }
                            setSavedFeedback(
                              isBn
                                ? "ব্যাকআপ ফাইল সংরক্ষণ ও ডাউনলোড হয়েছে"
                                : "Backup saved & downloaded"
                            );
                          } catch (err) {
                            setFileError(
                              err instanceof Error
                                ? err.message
                                : "Backup export failed"
                            );
                          } finally {
                            setFileBusy(false);
                          }
                        }}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#C2255C] text-white text-xs font-medium rounded-md hover:bg-[#A81D4E] cursor-pointer"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>{isBn ? "ব্যাকআপ ডাউনলোড" : "Export Backup"}</span>
                      </button>

                      <input
                        ref={restoreBackupInputRef}
                        type="file"
                        accept=".json,application/json"
                        className="hidden"
                        onChange={async (e) => {
                          const file = e.target.files?.[0];
                          e.target.value = "";
                          if (!file) return;
                          setFileError(null);
                          setFileBusy(true);
                          try {
                            const text = await file.text();
                            const parsed = JSON.parse(text) as {
                              storeSettings?: StoreSettings;
                              products?: Product[];
                            };
                            if (
                              !parsed.storeSettings ||
                              !Array.isArray(parsed.products)
                            ) {
                              throw new Error(
                                isBn
                                  ? "সঠিক স্টোর ব্যাকআপ JSON ফাইল নয়।"
                                  : "Invalid store backup JSON file."
                              );
                            }
                            if (onRestoreBackup) {
                              await onRestoreBackup(
                                parsed.storeSettings,
                                parsed.products
                              );
                            } else {
                              await onSaveStoreSettings(parsed.storeSettings);
                            }
                            setSavedFeedback(
                              isBn
                                ? "ব্যাকআপ থেকে স্টোর রিস্টোর হয়েছে"
                                : "Store restored from backup"
                            );
                          } catch (err) {
                            setFileError(
                              err instanceof Error
                                ? err.message
                                : "Failed to restore backup"
                            );
                          } finally {
                            setFileBusy(false);
                          }
                        }}
                      />
                      <button
                        type="button"
                        disabled={fileBusy}
                        onClick={() => restoreBackupInputRef.current?.click()}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#FDF1F4] border border-[#F3C6D6] text-[#2A1821] text-xs font-medium rounded-md hover:border-[#C2255C] cursor-pointer"
                      >
                        <Upload className="w-3.5 h-3.5" />
                        <span>{isBn ? "ব্যাকআপ রিস্টোর" : "Restore Backup"}</span>
                      </button>
                    </div>
                  </div>

                  {/* Preserved Cloud Files List */}
                  <div className="bg-[#FDF1F4] border border-[#F3C6D6] rounded-lg p-5 space-y-4">
                    <h3 className="text-sm font-semibold text-[#6E1E3F]">
                      {isBn
                        ? `সংরক্ষিত ফাইলসমূহ (${storeFiles.length})`
                        : `Preserved Cloud Files (${storeFiles.length})`}
                    </h3>
                    {storeFiles.length === 0 ? (
                      <p className="text-xs text-[#7A5C69]">
                        {isBn
                          ? "এখনো কোনো ফাইল সংরক্ষিত নেই। উপরে থেকে ছবি, লোগো, ডকুমেন্ট বা ব্যাকআপ আপলোড করুন।"
                          : "No preserved files yet. Upload a photo, document, or export a store backup above."}
                      </p>
                    ) : (
                      <div className="divide-y divide-[#F3C6D6] border border-[#F3C6D6] rounded-md bg-white">
                        {storeFiles.map((f) => {
                          const isImg = f.mimeType.startsWith("image/");
                          return (
                            <div
                              key={f.id}
                              className="p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                            >
                              <div className="flex items-center gap-3 min-w-0">
                                <div className="w-12 h-12 rounded border border-[#F3C6D6] bg-[#FDF1F4] overflow-hidden shrink-0 flex items-center justify-center">
                                  {isImg ? (
                                    <img
                                      src={f.dataUrl}
                                      alt={f.name}
                                      className="w-full h-full object-cover"
                                    />
                                  ) : (
                                    <FileText className="w-5 h-5 text-[#6E1E3F]" />
                                  )}
                                </div>
                                <div className="min-w-0">
                                  <div className="text-xs font-semibold text-[#2A1821] truncate">
                                    {f.name}
                                  </div>
                                  <div className="text-[11px] text-[#7A5C69] flex flex-wrap items-center gap-2 mt-0.5">
                                    <span className="px-1.5 py-0.5 bg-[#FCE4EC] rounded text-[10px] uppercase tracking-wider text-[#6E1E3F]">
                                      {f.category}
                                    </span>
                                    <span>
                                      {Math.max(1, Math.round(f.sizeBytes / 1024))} KB
                                    </span>
                                    <span>· {f.uploadedByEmail}</span>
                                  </div>
                                </div>
                              </div>

                              <div className="flex flex-wrap items-center gap-2 shrink-0">
                                {isImg && (
                                  <>
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setBrandDraft((prev) => ({
                                          ...prev,
                                          customLogoUrl: f.dataUrl,
                                        }));
                                        setActiveTab("brand");
                                        setSavedFeedback(
                                          isBn
                                            ? "লোগো ড্রাফটে যুক্ত হয়েছে (সেভ করুন)"
                                            : "Applied to Logo draft"
                                        );
                                      }}
                                      className="px-2.5 py-1.5 bg-[#FDF1F4] border border-[#F3C6D6] text-[#2A1821] text-[11px] font-medium rounded hover:border-[#C2255C] cursor-pointer"
                                    >
                                      {isBn ? "লোগো বানান" : "Use as Logo"}
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setProductDraft((prev) => ({
                                          ...prev,
                                          image: f.dataUrl,
                                          svgKind: undefined,
                                        }));
                                        setActiveTab("products");
                                        setSavedFeedback(
                                          isBn
                                            ? "প্রোডাক্ট ছবিতে যুক্ত হয়েছে"
                                            : "Applied to Product"
                                        );
                                      }}
                                      className="px-2.5 py-1.5 bg-[#FDF1F4] border border-[#F3C6D6] text-[#2A1821] text-[11px] font-medium rounded hover:border-[#C2255C] cursor-pointer"
                                    >
                                      {isBn ? "প্রোডাক্টে বসান" : "Use in Product"}
                                    </button>
                                  </>
                                )}
                                <a
                                  href={f.dataUrl}
                                  download={f.name}
                                  className="inline-flex items-center gap-1 px-2.5 py-1.5 bg-[#C2255C] text-white text-[11px] font-medium rounded hover:bg-[#A81D4E]"
                                >
                                  <Download className="w-3 h-3" />
                                  <span>{isBn ? "ডাউনলোড" : "Download"}</span>
                                </a>
                                <button
                                  type="button"
                                  disabled={fileBusy}
                                  onClick={async () => {
                                    setFileBusy(true);
                                    try {
                                      if (user && user.emailVerified) {
                                        await deleteStoreFileFromCloud(f.id);
                                      } else if (customAdminSession?.token) {
                                        await deleteStoreFileFromServer(
                                          f.id,
                                          customAdminSession.token,
                                          null
                                        );
                                      }
                                      setStoreFiles((prev) =>
                                        prev.filter((item) => item.id !== f.id)
                                      );
                                      setSavedFeedback(
                                        isBn ? "ফাইল মুছে ফেলা হয়েছে" : "File deleted"
                                      );
                                    } finally {
                                      setFileBusy(false);
                                    }
                                  }}
                                  className="p-1.5 text-[#991B1B] bg-[#FCE4EC] rounded hover:bg-[#F3C6D6] cursor-pointer"
                                  title={isBn ? "মুছে ফেলুন" : "Delete"}
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </>
              )}
            </div>
          ) : activeTab === "brand" ? (
            <form onSubmit={handleBrandSubmit} className="space-y-6 max-w-3xl mx-auto">
              {/* Logo Picker */}
              <div className="bg-[#FDF1F4] border border-[#F3C6D6] rounded-lg p-5 space-y-4">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h3 className="text-sm font-semibold text-[#2A1821]">
                      {isBn ? "স্টোর লোগো ও মনোগ্রাম" : "Store Logo & Emblem"}
                    </h3>
                    <p className="text-xs text-[#7A5C69] mt-0.5">
                      {isBn
                        ? "প্রিসেট মনোগ্রাম বাছাই করুন অথবা নিজের লোগো আপলোড করুন।"
                        : "Choose a signature emblem preset or upload your own logo mark."}
                    </p>
                  </div>
                  <div className="flex items-center gap-2.5 px-3.5 py-2 bg-gradient-to-r from-[#FFC4D9] via-[#FFD6E5] to-[#FFC8DC] border border-[#DFB256]/55 rounded-md">
                    <BrandLogo
                      preset={brandDraft.logoPreset}
                      customLogoUrl={brandDraft.customLogoUrl}
                      storeName={brandDraft.storeName}
                      size={40}
                      surface="light"
                    />
                    <BrandWordmark
                      storeName={brandDraft.storeName || "ÁURA AVENUE"}
                      surface="light"
                      size="sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      setBrandDraft((prev) => ({
                        ...prev,
                        customLogoUrl: SIGNATURE_LOGO_URL,
                      }))
                    }
                    className={`flex items-center gap-3 p-3 rounded-md border text-left transition-colors cursor-pointer ${
                      brandDraft.customLogoUrl === SIGNATURE_LOGO_URL
                        ? "border-[#C2255C] bg-white"
                        : "border-[#F3C6D6] bg-white/70 hover:border-[#E6A9BE]"
                    }`}
                  >
                    <BrandLogo
                      preset="crest"
                      customLogoUrl={SIGNATURE_LOGO_URL}
                      storeName={brandDraft.storeName}
                      size={32}
                    />
                    <span className="text-xs font-medium text-[#2A1821]">
                      {isBn ? "সিগনেচার লোগো" : "Signature Emblem"}
                    </span>
                  </button>
                  {(
                    [
                      { id: "crest", label: "Araizi Rose Crest" },
                      { id: "arch", label: "Blush Archway" },
                      { id: "seal", label: "Maison Seal" },
                    ] as Array<{ id: LogoPreset; label: string }>
                  ).map((item) => {
                    const active =
                      !brandDraft.customLogoUrl && brandDraft.logoPreset === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() =>
                          setBrandDraft((prev) => ({
                            ...prev,
                            logoPreset: item.id,
                            customLogoUrl: undefined,
                          }))
                        }
                        className={`flex items-center gap-3 p-3 rounded-md border text-left transition-colors cursor-pointer ${
                          active
                            ? "border-[#C2255C] bg-white"
                            : "border-[#F3C6D6] bg-white/70 hover:border-[#E6A9BE]"
                        }`}
                      >
                        <BrandLogo
                          preset={item.id}
                          storeName={brandDraft.storeName}
                          size={28}
                        />
                        <span className="text-xs font-medium text-[#2A1821]">
                          {item.label}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <input
                    ref={logoInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleLogoUpload}
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() => logoInputRef.current?.click()}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-[#FDF1F4] border border-[#F3C6D6] text-xs font-medium text-[#2A1821] rounded-md hover:border-[#C2255C] cursor-pointer"
                  >
                    <Upload className="w-3.5 h-3.5" />
                    <span>{isBn ? "কাস্টম লোগো আপলোড" : "Upload Custom Logo"}</span>
                  </button>
                  {brandDraft.customLogoUrl && (
                    <button
                      type="button"
                      onClick={() =>
                        setBrandDraft((prev) => ({ ...prev, customLogoUrl: undefined }))
                      }
                      className="text-xs text-[#991B1B] underline cursor-pointer"
                    >
                      Remove custom logo
                    </button>
                  )}
                </div>
              </div>

              {/* Hero Slideshow Editor */}
              {(() => {
                const slidesDraft: HeroSlide[] =
                  brandDraft.heroSlides && brandDraft.heroSlides.length > 0
                    ? brandDraft.heroSlides
                    : HERO_SLIDES;

                const updateSlides = (updater: (curr: HeroSlide[]) => HeroSlide[]) => {
                  setBrandDraft((prev) => {
                    const current =
                      prev.heroSlides && prev.heroSlides.length > 0
                        ? prev.heroSlides
                        : HERO_SLIDES;
                    return { ...prev, heroSlides: updater(current) };
                  });
                };

                const handleSlideFileChange = async (
                  slideId: string,
                  e: React.ChangeEvent<HTMLInputElement>
                ) => {
                  const file = e.target.files?.[0];
                  e.target.value = "";
                  if (!file) return;
                  try {
                    const compressed = await compressImageToDataUrl(file, 960, 125000);
                    updateSlides((curr) =>
                      curr.map((s) => (s.id === slideId ? { ...s, src: compressed } : s))
                    );
                    if (user && user.emailVerified && isAdmin) {
                      const saved = await uploadStoreFileToCloud(
                        {
                          name: file.name || `slide-${slideId}.jpg`,
                          mimeType: "image/jpeg",
                          dataUrl: compressed,
                          category: "brand-asset",
                        },
                        user
                      );
                      setStoreFiles((prev) => [saved, ...prev]);
                    } else if (customAdminSession?.token) {
                      const saved = await uploadStoreFileToServer(
                        {
                          name: file.name || `slide-${slideId}.jpg`,
                          mimeType: "image/jpeg",
                          dataUrl: compressed,
                          category: "brand-asset",
                        },
                        customAdminSession.token,
                        null
                      );
                      setStoreFiles((prev) => [saved, ...prev]);
                    }
                    setSavedFeedback(
                      isBn
                        ? "স্লাইড ছবি যুক্ত হয়েছে — নিচে সেভ করুন"
                        : "Slide photo updated — click Save to publish"
                    );
                  } catch {
                    // ignore invalid image
                  }
                };

                return (
                  <div className="bg-[#FDF1F4] border border-[#F3C6D6] rounded-lg p-5 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-start gap-2.5">
                        <Images className="w-4 h-4 text-[#C2255C] mt-0.5 shrink-0" />
                        <div>
                          <h3 className="text-sm font-semibold text-[#6E1E3F]">
                            {isBn
                              ? `হিরো স্লাইডশো ছবি পরিবর্তন (${slidesDraft.length}/8)`
                              : `Hero Slideshow Images & Captions (${slidesDraft.length}/8)`}
                          </h3>
                          <p className="text-xs text-[#7A5C69] mt-0.5">
                            {isBn
                              ? "প্রথম পেজের স্লাইডশোর প্রতিটি ছবি আপলোড বা পরিবর্তন করুন, নতুন স্লাইড যোগ করুন অথবা ক্রম সাজান।"
                              : "Upload photos, paste URLs, reorder slides, or edit captions for the front-page carousel."}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            updateSlides(() => HERO_SLIDES)
                          }
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 bg-white border border-[#F3C6D6] text-[11px] font-medium text-[#7A5C69] rounded hover:border-[#C2255C] cursor-pointer"
                        >
                          <RotateCcw className="w-3 h-3" />
                          <span>{isBn ? "ডিফল্ট ছবি" : "Reset Slides"}</span>
                        </button>
                        {slidesDraft.length < 8 && (
                          <button
                            type="button"
                            onClick={() =>
                              updateSlides((curr) => [
                                ...curr,
                                {
                                  id: `slide-${Date.now().toString(36)}`,
                                  src: "/src/assets/images/hero_elegance_blush_1796455913114.jpg",
                                  alt: "ÁURA AVENUE Featured Edition",
                                  captionEn: `Curated Edit ${curr.length + 1}`,
                                  captionBn: `সিগনেচার কালেকশন ${curr.length + 1}`,
                                },
                              ])
                            }
                            className="inline-flex items-center gap-1 px-3 py-1.5 bg-[#C2255C] text-white text-xs font-medium rounded hover:bg-[#A81D4E] cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                            <span>{isBn ? "নতুন স্লাইড" : "Add Slide"}</span>
                          </button>
                        )}
                      </div>
                    </div>

                    <div className="space-y-3">
                      {slidesDraft.map((slide, idx) => (
                        <div
                          key={slide.id}
                          className="bg-white border border-[#F3C6D6] rounded-md p-3.5 grid grid-cols-1 sm:grid-cols-12 gap-3 items-start"
                        >
                          <div className="sm:col-span-3 space-y-2">
                            <div className="aspect-[4/3] w-full rounded overflow-hidden border border-[#F3C6D6] bg-[#FDF1F4]">
                              <img
                                src={slide.src}
                                alt={slide.alt || slide.captionEn}
                                referrerPolicy="no-referrer"
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <label className="w-full inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 bg-[#FDF1F4] border border-[#F3C6D6] text-[11px] font-medium text-[#6E1E3F] rounded hover:border-[#C2255C] cursor-pointer">
                              <Upload className="w-3 h-3 text-[#C2255C]" />
                              <span>{isBn ? "ছবি পরিবর্তন" : "Upload Photo"}</span>
                              <input
                                type="file"
                                accept="image/*"
                                onChange={(e) => void handleSlideFileChange(slide.id, e)}
                                className="hidden"
                              />
                            </label>
                          </div>

                          <div className="sm:col-span-9 space-y-2.5">
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-[11px] font-mono font-semibold text-[#C2255C]">
                                {isBn ? `স্লাইড #${idx + 1}` : `Slide #${idx + 1}`}
                              </span>
                              <div className="flex items-center gap-1">
                                <button
                                  type="button"
                                  disabled={idx === 0}
                                  aria-label="Move slide up"
                                  onClick={() =>
                                    updateSlides((curr) => {
                                      if (idx === 0) return curr;
                                      const copy = [...curr];
                                      [copy[idx - 1], copy[idx]] = [copy[idx], copy[idx - 1]];
                                      return copy;
                                    })
                                  }
                                  className="p-1 text-[#6E1E3F] bg-[#FDF1F4] rounded border border-[#F3C6D6] disabled:opacity-40 cursor-pointer"
                                >
                                  <ArrowUp className="w-3 h-3" />
                                </button>
                                <button
                                  type="button"
                                  disabled={idx === slidesDraft.length - 1}
                                  aria-label="Move slide down"
                                  onClick={() =>
                                    updateSlides((curr) => {
                                      if (idx >= curr.length - 1) return curr;
                                      const copy = [...curr];
                                      [copy[idx], copy[idx + 1]] = [copy[idx + 1], copy[idx]];
                                      return copy;
                                    })
                                  }
                                  className="p-1 text-[#6E1E3F] bg-[#FDF1F4] rounded border border-[#F3C6D6] disabled:opacity-40 cursor-pointer"
                                >
                                  <ArrowDown className="w-3 h-3" />
                                </button>
                                {slidesDraft.length > 1 && (
                                  <button
                                    type="button"
                                    aria-label="Remove slide"
                                    onClick={() =>
                                      updateSlides((curr) =>
                                        curr.filter((item) => item.id !== slide.id)
                                      )
                                    }
                                    className="p-1 text-[#991B1B] bg-[#FCE4EC] rounded border border-[#F3C6D6] cursor-pointer"
                                  >
                                    <Trash2 className="w-3 h-3" />
                                  </button>
                                )}
                              </div>
                            </div>

                            <div>
                              <label className="block text-[10px] font-medium text-[#7A5C69] mb-1">
                                {isBn ? "ছবির লিংক (URL বা পথ)" : "Image URL or Asset Path"}
                              </label>
                              <input
                                type="text"
                                value={slide.src}
                                onChange={(e) => {
                                  const val = e.target.value;
                                  updateSlides((curr) =>
                                    curr.map((s) => (s.id === slide.id ? { ...s, src: val } : s))
                                  );
                                }}
                                placeholder="/src/assets/images/..."
                                className="w-full px-2.5 py-1.5 text-xs bg-[#FDF1F4]/60 border border-[#F3C6D6] rounded focus:border-[#C2255C] focus:outline-none"
                              />
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                              <div>
                                <label className="block text-[10px] font-medium text-[#7A5C69] mb-1">
                                  Caption (English)
                                </label>
                                <input
                                  type="text"
                                  value={slide.captionEn}
                                  onChange={(e) => {
                                    const val = e.target.value;
                                    updateSlides((curr) =>
                                      curr.map((s) =>
                                        s.id === slide.id ? { ...s, captionEn: val } : s
                                      )
                                    );
                                  }}
                                  className="w-full px-2.5 py-1.5 text-xs bg-white border border-[#F3C6D6] rounded focus:border-[#C2255C] focus:outline-none"
                                />
                              </div>
                              <div>
                                <label className="block text-[10px] font-medium text-[#7A5C69] mb-1">
                                  ক্যাপশন (বাংলা)
                                </label>
                                <input
                                  type="text"
                                  value={slide.captionBn}
                                  onChange={(e) => {
                                    const val = e.target.value;
                                    updateSlides((curr) =>
                                      curr.map((s) =>
                                        s.id === slide.id ? { ...s, captionBn: val } : s
                                      )
                                    );
                                  }}
                                  className="w-full px-2.5 py-1.5 text-xs bg-white border border-[#F3C6D6] rounded focus:border-[#C2255C] focus:outline-none"
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="flex justify-end pt-1">
                      <button
                        type="submit"
                        className="px-4 py-2 bg-[#6E1E3F] text-white text-xs font-semibold rounded-md hover:bg-[#571530] transition-colors cursor-pointer"
                      >
                        {isBn ? "স্লাইডশো ছবি সেভ করুন" : "Save Slideshow Changes"}
                      </button>
                    </div>
                  </div>
                );
              })()}

              {/* Copy & Store Name */}
              <div className="bg-[#FDF1F4] border border-[#F3C6D6] rounded-lg p-5 space-y-4">
                <div>
                  <label className="block text-xs font-medium text-[#2A1821] mb-1">
                    {isBn ? "ওয়েবসাইট / স্টোরের নাম" : "Store Wordmark"}
                  </label>
                  <input
                    type="text"
                    value={brandDraft.storeName}
                    onChange={(e) =>
                      setBrandDraft((prev) => ({ ...prev, storeName: e.target.value }))
                    }
                    className="w-full px-3 py-2 text-sm bg-white border border-[#F3C6D6] rounded-md focus:border-[#C2255C] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-[#2A1821] mb-1">
                      Hero Headline (English)
                    </label>
                    <input
                      type="text"
                      value={brandDraft.heroHeadlineEn}
                      onChange={(e) =>
                        setBrandDraft((prev) => ({
                          ...prev,
                          heroHeadlineEn: e.target.value,
                        }))
                      }
                      className="w-full px-3 py-2 text-sm bg-white border border-[#F3C6D6] rounded-md focus:border-[#C2255C] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#2A1821] mb-1">
                      হিরো হেডলাইন (বাংলা)
                    </label>
                    <input
                      type="text"
                      value={brandDraft.heroHeadlineBn}
                      onChange={(e) =>
                        setBrandDraft((prev) => ({
                          ...prev,
                          heroHeadlineBn: e.target.value,
                        }))
                      }
                      className="w-full px-3 py-2 text-sm bg-white border border-[#F3C6D6] rounded-md focus:border-[#C2255C] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-[#2A1821] mb-1">
                      Hero Description (English)
                    </label>
                    <textarea
                      rows={2}
                      value={brandDraft.heroSubcopyEn}
                      onChange={(e) =>
                        setBrandDraft((prev) => ({
                          ...prev,
                          heroSubcopyEn: e.target.value,
                        }))
                      }
                      className="w-full px-3 py-2 text-sm bg-white border border-[#F3C6D6] rounded-md focus:border-[#C2255C] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#2A1821] mb-1">
                      হিরো বিবরণ (বাংলা)
                    </label>
                    <textarea
                      rows={2}
                      value={brandDraft.heroSubcopyBn}
                      onChange={(e) =>
                        setBrandDraft((prev) => ({
                          ...prev,
                          heroSubcopyBn: e.target.value,
                        }))
                      }
                      className="w-full px-3 py-2 text-sm bg-white border border-[#F3C6D6] rounded-md focus:border-[#C2255C] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-[#2A1821] mb-1">
                      Top Announcement (English)
                    </label>
                    <input
                      type="text"
                      value={brandDraft.announcementEn}
                      onChange={(e) =>
                        setBrandDraft((prev) => ({
                          ...prev,
                          announcementEn: e.target.value,
                        }))
                      }
                      className="w-full px-3 py-2 text-sm bg-white border border-[#F3C6D6] rounded-md focus:border-[#C2255C] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#2A1821] mb-1">
                      অ্যানাউন্সমেন্ট বার্তা (বাংলা)
                    </label>
                    <input
                      type="text"
                      value={brandDraft.announcementBn}
                      onChange={(e) =>
                        setBrandDraft((prev) => ({
                          ...prev,
                          announcementBn: e.target.value,
                        }))
                      }
                      className="w-full px-3 py-2 text-sm bg-white border border-[#F3C6D6] rounded-md focus:border-[#C2255C] focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* About Us Section Editor */}
              <div className="bg-[#FDF1F4] border border-[#F3C6D6] rounded-lg p-5 space-y-4">
                <div>
                  <h3 className="text-sm font-semibold text-[#6E1E3F]">
                    {isBn
                      ? "অ্যাবাউট সেকশন (About Us Content & Image)"
                      : "About Us Section & Boutique Info"}
                  </h3>
                  <p className="text-xs text-[#7A5C69] mt-0.5">
                    {isBn
                      ? "আপনার বুটিকের অ্যাবাউট ছবি, পরিচিতি, গল্প, ঠিকানা ও যোগাযোগের সময় পরিবর্তন করুন।"
                      : "Customize your About section image, heading, brand story, showroom location, and concierge contact line."}
                  </p>
                </div>

                {/* About Image Picker */}
                <div className="p-3.5 bg-white border border-[#F3C6D6] rounded-md flex flex-col sm:flex-row sm:items-center gap-4">
                  <div className="w-32 aspect-[3/2] rounded-md overflow-hidden border border-[#E8A9C3] bg-[#FFC6DC] shrink-0">
                    <img
                      src={
                        brandDraft.aboutImageUrl?.trim() ||
                        brandDraft.customLogoUrl?.trim() ||
                        SIGNATURE_LOGO_URL
                      }
                      alt="About preview"
                      className={`w-full h-full ${
                        brandDraft.aboutImageUrl?.trim()
                          ? "object-cover"
                          : "object-contain"
                      }`}
                    />
                  </div>
                  <div className="flex-1 space-y-2 min-w-0">
                    <div className="text-xs font-semibold text-[#5C0A2B]">
                      {isBn
                        ? "অ্যাবাউট সেকশনের ছবি"
                        : "About Section Image"}
                    </div>
                    <input
                      ref={aboutImgInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleAboutImageUpload}
                      className="hidden"
                    />
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => aboutImgInputRef.current?.click()}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#FFF5F8] border border-[#F3C6D6] rounded text-xs font-medium text-[#5C0A2B] hover:border-[#C2255C] cursor-pointer"
                      >
                        <Upload className="w-3.5 h-3.5 text-[#C2255C]" />
                        <span>
                          {isBn ? "নতুন ছবি আপলোড করুন" : "Upload About Photo"}
                        </span>
                      </button>
                      {brandDraft.aboutImageUrl?.trim() && (
                        <button
                          type="button"
                          onClick={() =>
                            setBrandDraft((prev) => ({
                              ...prev,
                              aboutImageUrl: undefined,
                            }))
                          }
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 bg-white border border-[#F3C6D6] rounded text-[11px] font-medium text-[#991B1B] hover:bg-[#FFF5F8] cursor-pointer"
                        >
                          <RotateCcw className="w-3 h-3" />
                          <span>
                            {isBn ? "লোগো ছবিতে ফিরে যান" : "Use Store Logo"}
                          </span>
                        </button>
                      )}
                    </div>
                    <input
                      type="text"
                      value={brandDraft.aboutImageUrl ?? ""}
                      onChange={(e) =>
                        setBrandDraft((prev) => ({
                          ...prev,
                          aboutImageUrl: e.target.value,
                        }))
                      }
                      placeholder={
                        isBn
                          ? "অথবা ছবির লিংক দিন (ফাঁকা রাখলে স্টোর লোগো দেখাবে)"
                          : "Or paste image URL (leave blank to show store logo)"
                      }
                      className="w-full px-2.5 py-1.5 text-xs bg-[#FFF9FB] border border-[#F3C6D6] rounded focus:border-[#C2255C] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-[#2A1821] mb-1">
                      About Title (English)
                    </label>
                    <input
                      type="text"
                      value={brandDraft.aboutTitleEn ?? ""}
                      onChange={(e) =>
                        setBrandDraft((prev) => ({
                          ...prev,
                          aboutTitleEn: e.target.value,
                        }))
                      }
                      placeholder="Curated Craft, Handpicked for Discerning Taste."
                      maxLength={160}
                      className="w-full px-3 py-2 text-sm bg-white border border-[#F3C6D6] rounded-md focus:border-[#C2255C] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#2A1821] mb-1">
                      অ্যাবাউট শিরোনাম (বাংলা)
                    </label>
                    <input
                      type="text"
                      value={brandDraft.aboutTitleBn ?? ""}
                      onChange={(e) =>
                        setBrandDraft((prev) => ({
                          ...prev,
                          aboutTitleBn: e.target.value,
                        }))
                      }
                      placeholder="ঐতিহ্যবাহী কারুকাজ ও আধুনিক রুচির নির্ভরযোগ্য বুটিক।"
                      maxLength={160}
                      className="w-full px-3 py-2 text-sm bg-white border border-[#F3C6D6] rounded-md focus:border-[#C2255C] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-[#2A1821] mb-1">
                      About Story (English)
                    </label>
                    <textarea
                      rows={3}
                      value={brandDraft.aboutStoryEn ?? ""}
                      onChange={(e) =>
                        setBrandDraft((prev) => ({
                          ...prev,
                          aboutStoryEn: e.target.value,
                        }))
                      }
                      placeholder="Share your boutique heritage, craft standards, and proprietor story..."
                      maxLength={1500}
                      className="w-full px-3 py-2 text-sm bg-white border border-[#F3C6D6] rounded-md focus:border-[#C2255C] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#2A1821] mb-1">
                      আমাদের গল্প (বাংলা)
                    </label>
                    <textarea
                      rows={3}
                      value={brandDraft.aboutStoryBn ?? ""}
                      onChange={(e) =>
                        setBrandDraft((prev) => ({
                          ...prev,
                          aboutStoryBn: e.target.value,
                        }))
                      }
                      placeholder="বুটিকের পরিচিতি ও পণ্যের মান সম্পর্কে লিখুন..."
                      maxLength={1500}
                      className="w-full px-3 py-2 text-sm bg-white border border-[#F3C6D6] rounded-md focus:border-[#C2255C] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-[#2A1821] mb-1">
                      {isBn ? "বুটিকের ঠিকানা" : "Boutique Address / Location"}
                    </label>
                    <input
                      type="text"
                      value={brandDraft.aboutLocation ?? ""}
                      onChange={(e) =>
                        setBrandDraft((prev) => ({
                          ...prev,
                          aboutLocation: e.target.value,
                        }))
                      }
                      placeholder="Gulshan Avenue, Dhaka 1212, Bangladesh"
                      maxLength={200}
                      className="w-full px-3 py-2 text-sm bg-white border border-[#F3C6D6] rounded-md focus:border-[#C2255C] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#2A1821] mb-1">
                      {isBn ? "যোগাযোগ নম্বর ও সময়" : "Concierge Phone & Hours"}
                    </label>
                    <input
                      type="text"
                      value={brandDraft.aboutPhone ?? ""}
                      onChange={(e) =>
                        setBrandDraft((prev) => ({
                          ...prev,
                          aboutPhone: e.target.value,
                        }))
                      }
                      placeholder="+880 1711-004821 · Sat–Thu, 10 AM – 8 PM"
                      maxLength={120}
                      className="w-full px-3 py-2 text-sm bg-white border border-[#F3C6D6] rounded-md focus:border-[#C2255C] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#2A1821] mb-1">
                      {isBn ? "WhatsApp কল নম্বর" : "WhatsApp Call Number"}
                    </label>
                    <input
                      type="tel"
                      value={brandDraft.whatsappNumber ?? ""}
                      onChange={(e) =>
                        setBrandDraft((prev) => ({
                          ...prev,
                          whatsappNumber: e.target.value,
                        }))
                      }
                      placeholder="+880 1711-004821"
                      maxLength={30}
                      className="w-full px-3 py-2 text-sm bg-white border border-[#F3C6D6] rounded-md focus:border-[#C2255C] focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => {
                    onResetStoreSettings();
                    setSavedFeedback(isBn ? "ডিফল্ট ব্র্যান্ডিং রিসেট হয়েছে" : "Branding reset");
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-white border border-[#F3C6D6] text-xs font-medium text-[#7A5C69] rounded-md hover:border-[#C2255C] hover:text-[#2A1821] cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{isBn ? "ডিফল্ট রিসেট" : "Reset Defaults"}</span>
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-[#C2255C] text-white text-sm font-medium rounded-md hover:bg-[#A81D4E] transition-colors cursor-pointer"
                >
                  {isBn ? "ব্র্যান্ড ও লোগো সেভ করুন" : "Save Brand Settings"}
                </button>
              </div>
            </form>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Left Product Selector */}
              <div className="lg:col-span-4 space-y-3">
                <button
                  type="button"
                  onClick={handleStartNewProduct}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#C2255C] text-white text-xs font-medium rounded-md hover:bg-[#A81D4E] transition-colors cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>{isBn ? "নতুন প্রোডাক্ট যোগ করুন" : "Add New Product"}</span>
                </button>

                <div className="bg-[#FDF1F4] border border-[#F3C6D6] rounded-lg divide-y divide-[#F3C6D6] max-h-[420px] overflow-y-auto">
                  {products.map((prod) => {
                    const active = !isCreatingNew && selectedId === prod.id;
                    return (
                      <button
                        key={prod.id}
                        type="button"
                        onClick={() => handleSelectProduct(prod)}
                        className={`w-full p-3 text-left transition-colors cursor-pointer flex items-center justify-between gap-2 ${
                          active ? "bg-[#FCE4EC]" : "hover:bg-white"
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="text-xs font-semibold text-[#2A1821] truncate">
                            {isBn ? prod.nameBn : prod.name}
                          </div>
                          <div className="text-[11px] text-[#7A5C69] truncate">
                            {prod.atelier}
                          </div>
                        </div>
                        <span className="text-xs font-mono tabular-nums text-[#2A1821] shrink-0">
                          {formatBdt(prod.priceBdt)}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    onResetCatalog();
                    setSavedFeedback(isBn ? "ক্যাটালগ রিসেট হয়েছে" : "Default catalog restored");
                  }}
                  className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 bg-white border border-[#F3C6D6] text-xs font-medium text-[#7A5C69] rounded-md hover:border-[#C2255C] cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{isBn ? "ডিফল্ট ক্যাটালগ ফিরিয়ে আনুন" : "Restore Default Catalog"}</span>
                </button>
              </div>

              {/* Right Product Edit Form */}
              <form
                onSubmit={handleProductSubmit}
                className="lg:col-span-8 bg-[#FDF1F4] border border-[#F3C6D6] rounded-lg p-5 space-y-4"
              >
                <div className="flex items-center justify-between gap-3 pb-3 border-b border-[#F3C6D6]">
                  <h3 className="font-serif text-lg font-semibold text-[#2A1821]">
                    {isCreatingNew
                      ? isBn
                        ? "নতুন প্রোডাক্ট তৈরি"
                        : "Create New Product"
                      : isBn
                      ? "প্রোডাক্ট তথ্য এডিট"
                      : "Edit Product Details"}
                  </h3>
                  {!isCreatingNew && products.length > 1 && (
                    <div>
                      {confirmDeleteId === productDraft.id ? (
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              const nextTarget =
                                products.find((p) => p.id !== productDraft.id) ?? null;
                              onDeleteProduct(productDraft.id);
                              setConfirmDeleteId(null);
                              if (nextTarget) {
                                handleSelectProduct(nextTarget);
                              } else {
                                handleStartNewProduct();
                              }
                            }}
                            className="px-2.5 py-1 bg-[#991B1B] text-white text-xs rounded cursor-pointer"
                          >
                            Confirm Delete
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(null)}
                            className="px-2.5 py-1 bg-[#FCE4EC] text-[#6E1E3F] text-xs rounded cursor-pointer"
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(productDraft.id)}
                          className="inline-flex items-center gap-1 text-xs text-[#991B1B] hover:underline cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>{isBn ? "মুছে ফেলুন" : "Delete"}</span>
                        </button>
                      )}
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-[#2A1821] mb-1">
                      Product Name (English)
                    </label>
                    <input
                      type="text"
                      required
                      value={productDraft.name}
                      onChange={(e) =>
                        setProductDraft((prev) => ({ ...prev, name: e.target.value }))
                      }
                      placeholder="e.g. Raw Silk Tailored Kurta Set"
                      className="w-full px-3 py-2 text-sm bg-white border border-[#F3C6D6] rounded-md focus:border-[#C2255C] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#2A1821] mb-1">
                      পণ্যের নাম (বাংলা)
                    </label>
                    <input
                      type="text"
                      value={productDraft.nameBn}
                      onChange={(e) =>
                        setProductDraft((prev) => ({ ...prev, nameBn: e.target.value }))
                      }
                      placeholder="যেমন: র-সিল্ক টেইলর্ড ড্রেস"
                      className="w-full px-3 py-2 text-sm bg-white border border-[#F3C6D6] rounded-md focus:border-[#C2255C] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-[#2A1821] mb-1">
                      Atelier / Brand
                    </label>
                    <input
                      type="text"
                      value={productDraft.atelier}
                      onChange={(e) =>
                        setProductDraft((prev) => ({ ...prev, atelier: e.target.value }))
                      }
                      className="w-full px-3 py-2 text-sm bg-white border border-[#F3C6D6] rounded-md focus:border-[#C2255C] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#2A1821] mb-1">
                      Category
                    </label>
                    <select
                      value={
                        productDraft.category === "audio" ||
                        productDraft.category === "horology"
                          ? "electronics"
                          : productDraft.category === "living"
                          ? "apparel"
                          : productDraft.category
                      }
                      onChange={(e) =>
                        setProductDraft((prev) => ({
                          ...prev,
                          category: e.target.value as Exclude<CategoryId, "all">,
                        }))
                      }
                      className="w-full px-3 py-2 text-sm bg-white border border-[#F3C6D6] rounded-md focus:border-[#C2255C] focus:outline-none"
                    >
                      {EDITABLE_CATEGORIES.map((c) => (
                        <option key={c.id} value={c.id}>
                          {isBn ? c.labelBn : c.labelEn}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#2A1821] mb-1">
                      Tag
                    </label>
                    <select
                      value={productDraft.tag ?? "In Stock"}
                      onChange={(e) =>
                        setProductDraft((prev) => ({ ...prev, tag: e.target.value }))
                      }
                      className="w-full px-3 py-2 text-sm bg-white border border-[#F3C6D6] rounded-md focus:border-[#C2255C] focus:outline-none"
                    >
                      <option value="In Stock">In Stock</option>
                      <option value="Limited Run">Limited Run</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-[#2A1821] mb-1">
                      Price (৳ BDT)
                    </label>
                    <input
                      type="number"
                      min={0}
                      required
                      value={productDraft.priceBdt}
                      onChange={(e) =>
                        setProductDraft((prev) => ({
                          ...prev,
                          priceBdt: Number(e.target.value),
                        }))
                      }
                      className="w-full px-3 py-2 text-sm bg-white border border-[#F3C6D6] rounded-md focus:border-[#C2255C] focus:outline-none font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#2A1821] mb-1">
                      Compare-at Price (৳)
                    </label>
                    <input
                      type="number"
                      min={0}
                      value={productDraft.compareAtBdt ?? ""}
                      onChange={(e) =>
                        setProductDraft((prev) => ({
                          ...prev,
                          compareAtBdt: e.target.value
                            ? Number(e.target.value)
                            : undefined,
                        }))
                      }
                      placeholder="Optional"
                      className="w-full px-3 py-2 text-sm bg-white border border-[#F3C6D6] rounded-md focus:border-[#C2255C] focus:outline-none font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#2A1821] mb-1">
                      Stock
                    </label>
                    <input
                      type="number"
                      min={0}
                      value={productDraft.stock}
                      onChange={(e) =>
                        setProductDraft((prev) => ({
                          ...prev,
                          stock: Number(e.target.value),
                        }))
                      }
                      className="w-full px-3 py-2 text-sm bg-white border border-[#F3C6D6] rounded-md focus:border-[#C2255C] focus:outline-none font-mono"
                    />
                  </div>
                </div>

                {/* Product Image Upload or URL */}
                <div className="space-y-2">
                  <label className="block text-xs font-medium text-[#2A1821]">
                    {isBn ? "প্রোডাক্টের ছবি" : "Product Image"}
                  </label>
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                    <div className="w-20 h-16 rounded border border-[#F3C6D6] bg-white overflow-hidden shrink-0 flex items-center justify-center">
                      {productDraft.image ? (
                        <img
                          src={productDraft.image}
                          alt={productDraft.name || "Product preview"}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <ImageIcon className="w-5 h-5 text-[#7A5C69]" />
                      )}
                    </div>
                    <input
                      type="text"
                      value={productDraft.image ?? ""}
                      onChange={(e) =>
                        setProductDraft((prev) => ({
                          ...prev,
                          image: e.target.value,
                          svgKind: e.target.value ? undefined : prev.svgKind,
                        }))
                      }
                      placeholder="Image path or URL"
                      className="flex-1 px-3 py-2 text-xs bg-white border border-[#F3C6D6] rounded-md focus:border-[#C2255C] focus:outline-none"
                    />
                    <input
                      ref={productImgInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleProductImageUpload}
                      className="hidden"
                    />
                    <button
                      type="button"
                      onClick={() => productImgInputRef.current?.click()}
                      className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 bg-[#FDF1F4] border border-[#F3C6D6] text-xs font-medium text-[#2A1821] rounded-md hover:border-[#C2255C] shrink-0 cursor-pointer"
                    >
                      <Upload className="w-3.5 h-3.5" />
                      <span>{isBn ? "ছবি আপলোড" : "Upload Photo"}</span>
                    </button>
                  </div>
                </div>

                {/* 5 Color Variant Photos Editor */}
                <div className="bg-white border border-[#F3C6D6] rounded-md p-4 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Images className="w-4 h-4 text-[#C2255C]" />
                      <div>
                        <span className="text-xs font-semibold text-[#6E1E3F] block">
                          {isBn
                            ? `৫টি কালারের ছবি (${productDraft.variants.length}/5)`
                            : `5 Color Variant Photos (${productDraft.variants.length} photos)`}
                        </span>
                        <span className="text-[11px] text-[#7A5C69]">
                          {isBn
                            ? "প্রতিটি কালারের জন্য আলাদা ছবি আপলোড বা লিংক যুক্ত করুন — ক্রেতা ছবিতে ক্লিক করে কালার দেখবেন।"
                            : "Upload or paste a distinct photo for each color edition. Visitors click thumbnails to switch photos."}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {productDraft.variants.length < 5 && (
                        <button
                          type="button"
                          onClick={() =>
                            setProductDraft((prev) => ensureFiveColorVariants(prev))
                          }
                          className="px-2.5 py-1 bg-[#FDF1F4] border border-[#F3C6D6] text-[11px] font-medium text-[#6E1E3F] rounded hover:border-[#C2255C] cursor-pointer"
                        >
                          {isBn ? "৫টি স্লট পূরণ করুন" : "Fill 5 Photo Slots"}
                        </button>
                      )}
                      {productDraft.variants.length < 8 && (
                        <button
                          type="button"
                          onClick={() => {
                            const nextIdx = productDraft.variants.length;
                            const preset =
                              DEFAULT_FIVE_COLORS[nextIdx % DEFAULT_FIVE_COLORS.length];
                            const freshVariant: ProductVariant = {
                              id: `color-${Date.now().toString(36)}-${nextIdx}`,
                              label: preset.label,
                              swatchHex: preset.swatchHex,
                              image: productDraft.image || preset.image,
                              priceDelta: 0,
                            };
                            setProductDraft((prev) => ({
                              ...prev,
                              variants: [...prev.variants, freshVariant],
                            }));
                          }}
                          className="inline-flex items-center gap-1 px-2.5 py-1 bg-[#C2255C] text-white text-[11px] font-medium rounded hover:bg-[#A81D4E] cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                          <span>{isBn ? "কালার ছবি যোগ" : "Add Color Photo"}</span>
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="space-y-2.5">
                    {productDraft.variants.map((variant, idx) => {
                      const previewSrc = variant.image || productDraft.image;
                      return (
                        <div
                          key={variant.id || idx}
                          className="p-3 bg-[#FDF1F4]/60 border border-[#F3C6D6] rounded-md flex flex-col sm:flex-row sm:items-center gap-3"
                        >
                          {/* Photo Preview */}
                          <div className="w-16 h-16 rounded-md border border-[#F3C6D6] bg-white overflow-hidden shrink-0 flex items-center justify-center">
                            {previewSrc ? (
                              <img
                                src={previewSrc}
                                alt={variant.label || `Color ${idx + 1}`}
                                referrerPolicy="no-referrer"
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <ImageIcon className="w-5 h-5 text-[#7A5C69]" />
                            )}
                          </div>

                          {/* Fields */}
                          <div className="flex-1 min-w-0 space-y-2">
                            <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center">
                              <div className="sm:col-span-7">
                                <input
                                  type="text"
                                  value={variant.label}
                                  onChange={(e) => {
                                    const label = e.target.value;
                                    setProductDraft((prev) => ({
                                      ...prev,
                                      variants: prev.variants.map((v, vIdx) =>
                                        vIdx === idx ? { ...v, label } : v
                                      ),
                                    }));
                                  }}
                                  placeholder={
                                    isBn
                                      ? `কালার ${idx + 1} এর নাম`
                                      : `Color ${idx + 1} Name (e.g. Crimson Rose)`
                                  }
                                  className="w-full px-2.5 py-1.5 text-xs bg-white border border-[#F3C6D6] rounded focus:border-[#C2255C] focus:outline-none"
                                />
                              </div>
                              <div className="sm:col-span-5 flex items-center gap-1.5 text-[11px] text-[#7A5C69]">
                                <span className="shrink-0">+৳</span>
                                <input
                                  type="number"
                                  value={variant.priceDelta}
                                  onChange={(e) => {
                                    const delta = Number(e.target.value) || 0;
                                    setProductDraft((prev) => ({
                                      ...prev,
                                      variants: prev.variants.map((v, vIdx) =>
                                        vIdx === idx ? { ...v, priceDelta: delta } : v
                                      ),
                                    }));
                                  }}
                                  aria-label={`Extra price delta for ${variant.label}`}
                                  className="w-full px-2 py-1.5 text-xs bg-white border border-[#F3C6D6] rounded font-mono focus:border-[#C2255C] focus:outline-none"
                                />
                              </div>
                            </div>

                            <div className="flex flex-wrap sm:flex-nowrap items-center gap-2">
                              <input
                                type="text"
                                value={variant.image ?? ""}
                                onChange={(e) => {
                                  const imgVal = e.target.value;
                                  setProductDraft((prev) => ({
                                    ...prev,
                                    variants: prev.variants.map((v, vIdx) =>
                                      vIdx === idx ? { ...v, image: imgVal } : v
                                    ),
                                  }));
                                }}
                                placeholder={
                                  isBn
                                    ? "ছবির URL বসান বা Upload Photo চাপুন"
                                    : "Color photo URL or Upload Photo"
                                }
                                className="flex-1 min-w-0 px-2.5 py-1.5 text-[11px] bg-white border border-[#F3C6D6] rounded focus:border-[#C2255C] focus:outline-none"
                              />
                              <label className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#C2255C] text-white text-[11px] font-medium rounded hover:bg-[#A81D4E] cursor-pointer shrink-0 whitespace-nowrap">
                                <Upload className="w-3 h-3" />
                                <span>
                                  {isBn ? "ছবি আপলোড" : "Upload Photo"}
                                </span>
                                <input
                                  type="file"
                                  accept="image/*"
                                  className="hidden"
                                  onChange={async (e) => {
                                    const file = e.target.files?.[0];
                                    e.target.value = "";
                                    if (file) {
                                      await handleVariantPhotoUpload(idx, file);
                                    }
                                  }}
                                />
                              </label>
                            </div>
                          </div>

                          {productDraft.variants.length > 1 && (
                            <button
                              type="button"
                              aria-label="Remove color photo"
                              onClick={() =>
                                setProductDraft((prev) => ({
                                  ...prev,
                                  variants: prev.variants.filter(
                                    (_, vIdx) => vIdx !== idx
                                  ),
                                }))
                              }
                              className="p-1.5 text-[#991B1B] hover:bg-[#FCE4EC] rounded cursor-pointer shrink-0 self-start sm:self-center"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-[#2A1821] mb-1">
                      Description (English)
                    </label>
                    <textarea
                      rows={3}
                      value={productDraft.description}
                      onChange={(e) =>
                        setProductDraft((prev) => ({
                          ...prev,
                          description: e.target.value,
                        }))
                      }
                      className="w-full px-3 py-2 text-xs bg-white border border-[#F3C6D6] rounded-md focus:border-[#C2255C] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#2A1821] mb-1">
                      বিবরণ (বাংলা)
                    </label>
                    <textarea
                      rows={3}
                      value={productDraft.descriptionBn}
                      onChange={(e) =>
                        setProductDraft((prev) => ({
                          ...prev,
                          descriptionBn: e.target.value,
                        }))
                      }
                      className="w-full px-3 py-2 text-xs bg-white border border-[#F3C6D6] rounded-md focus:border-[#C2255C] focus:outline-none"
                    />
                  </div>
                </div>

                {/* Product Specifications (বৈশিষ্ট্য) Editor */}
                <div className="p-4 bg-[#FFF5F8] border border-[#F3C6D6] rounded-lg space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <div className="text-xs font-semibold text-[#5C0A2B]">
                        {isBn
                          ? `প্রোডাক্ট বৈশিষ্ট্য / স্পেসিফিকেশন (${(productDraft.specs ?? []).length}/12)`
                          : `Product Specifications / Features (${(productDraft.specs ?? []).length}/12)`}
                      </div>
                      <p className="text-[11px] text-[#7A5C69]">
                        {isBn
                          ? "যেমন: Material / উপাদান, Fit / সাইজ, Care / যত্ন, Origin — প্রতিটি প্রোডাক্টের 'বৈশিষ্ট্য' ট্যাবে দেখা যাবে।"
                          : "Shown inside the product's Specifications tab (e.g., Material, Size/Fit, Care, Origin)."}
                      </p>
                    </div>
                    {(productDraft.specs ?? []).length < 12 && (
                      <button
                        type="button"
                        onClick={() =>
                          setProductDraft((prev) => ({
                            ...prev,
                            specs: [
                              ...(prev.specs ?? []),
                              { label: "", value: "" },
                            ],
                          }))
                        }
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 bg-white border border-[#F3C6D6] rounded-md text-xs font-medium text-[#5C0A2B] hover:border-[#C2255C] cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5 text-[#C2255C]" />
                        <span>{isBn ? "বৈশিষ্ট্য যোগ করুন" : "Add Feature"}</span>
                      </button>
                    )}
                  </div>

                  {(productDraft.specs ?? []).length === 0 ? (
                    <div className="p-3 bg-white border border-dashed border-[#E8A9C3] rounded-md flex flex-wrap items-center justify-between gap-2 text-xs text-[#7A5C69]">
                      <span>
                        {isBn
                          ? "এখনো কোনো বৈশিষ্ট্য যোগ করা হয়নি।"
                          : "No specifications added yet."}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setProductDraft((prev) => ({
                            ...prev,
                            specs: [
                              { label: "Material", value: "Pure Silk / Handloom" },
                              { label: "Craftsmanship", value: "Hand-inspected finish" },
                              { label: "Care", value: "Dry clean recommended" },
                            ],
                          }))
                        }
                        className="px-2.5 py-1 bg-[#FFEAF2] text-[#5C0A2B] font-medium rounded border border-[#F2BDD2] hover:border-[#C2255C] cursor-pointer"
                      >
                        {isBn ? "নমুনা বৈশিষ্ট্য বসান" : "Insert Starter Specs"}
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      {(productDraft.specs ?? []).map((spec, idx) => (
                        <div
                          key={idx}
                          className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center bg-white border border-[#F3C6D6] rounded-md p-2"
                        >
                          <div className="sm:col-span-4">
                            <input
                              type="text"
                              maxLength={80}
                              value={spec.label}
                              onChange={(e) =>
                                setProductDraft((prev) => ({
                                  ...prev,
                                  specs: (prev.specs ?? []).map((item, sIdx) =>
                                    sIdx === idx
                                      ? { ...item, label: e.target.value }
                                      : item
                                  ),
                                }))
                              }
                              placeholder={isBn ? "বৈশিষ্ট্যের নাম (যেমন: Material)" : "Label (e.g. Material)"}
                              className="w-full px-2.5 py-1.5 text-xs bg-white border border-[#F3C6D6] rounded focus:border-[#C2255C] focus:outline-none"
                            />
                          </div>
                          <div className="sm:col-span-7">
                            <input
                              type="text"
                              maxLength={160}
                              value={spec.value}
                              onChange={(e) =>
                                setProductDraft((prev) => ({
                                  ...prev,
                                  specs: (prev.specs ?? []).map((item, sIdx) =>
                                    sIdx === idx
                                      ? { ...item, value: e.target.value }
                                      : item
                                  ),
                                }))
                              }
                              placeholder={isBn ? "বিস্তারিত মান (যেমন: 100% Pure Muslin)" : "Value (e.g. 100% Pure Muslin)"}
                              className="w-full px-2.5 py-1.5 text-xs bg-white border border-[#F3C6D6] rounded focus:border-[#C2255C] focus:outline-none"
                            />
                          </div>
                          <div className="sm:col-span-1 flex justify-end">
                            <button
                              type="button"
                              aria-label="Remove specification"
                              onClick={() =>
                                setProductDraft((prev) => ({
                                  ...prev,
                                  specs: (prev.specs ?? []).filter(
                                    (_, sIdx) => sIdx !== idx
                                  ),
                                }))
                              }
                              className="p-1.5 text-[#991B1B] hover:bg-[#FCE4EC] rounded cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="pt-1">
                    <label className="block text-xs font-medium text-[#5C0A2B] mb-1">
                      {isBn ? "ডেলিভারি তথ্য (Delivery Note)" : "Delivery Note"}
                    </label>
                    <input
                      type="text"
                      maxLength={240}
                      value={productDraft.deliveryNote ?? ""}
                      onChange={(e) =>
                        setProductDraft((prev) => ({
                          ...prev,
                          deliveryNote: e.target.value,
                        }))
                      }
                      placeholder={
                        isBn
                          ? "যেমন: ঢাকায় ১৮-২৪ ঘণ্টা · ক্যাশ অন ডেলিভারি"
                          : "e.g. Express Dhaka courier · Cash on Delivery available"
                      }
                      className="w-full px-3 py-2 text-xs bg-white border border-[#F3C6D6] rounded-md focus:border-[#C2255C] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="pt-2 flex justify-end">
                  <button
                    type="submit"
                    className="px-6 py-2.5 bg-[#C2255C] text-white text-sm font-medium rounded-md hover:bg-[#A81D4E] transition-colors cursor-pointer"
                  >
                    {isCreatingNew
                      ? isBn
                        ? "ক্যাটালগে যোগ করুন"
                        : "Add to Catalog"
                      : isBn
                      ? "পরিবর্তন সেভ করুন"
                      : "Save Changes"}
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
