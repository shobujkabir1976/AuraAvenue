import { useEffect, useMemo, useRef, useState } from "react";
import { onAuthStateChanged, User } from "firebase/auth";
import {
  HERO_SLIDES,
  INITIAL_ORDERS,
  INITIAL_PRODUCTS,
  normalizeProductList,
} from "./data/catalog";
import { TRANSLATIONS } from "./i18n/translations";
import {
  CartItem,
  CategoryId,
  CustomAdminSession,
  Language,
  OrderRecord,
  Product,
  ProductReview,
  StoreSettings,
} from "./types/store";
import {
  auth,
  isOwnerAdmin,
  signInWithGooglePopup,
  signOutGoogle,
} from "./firebase";
import {
  addReviewInCloud,
  checkUserAdminAccessInCloud,
  createOrderInCloud,
  deleteProductFromCloud,
  fetchOrdersFromCloud,
  fetchProductsFromCloud,
  fetchStoreSettingsFromCloud,
  saveProductToCloud,
  saveStoreSettingsToCloud,
  seedStoreToCloud,
  updateOrderStatusInCloud,
} from "./services/storeCloudService";
import {
  deleteProductFromServer,
  fetchOrdersFromServer,
  fetchPublicStoreFromServer,
  restoreBackupOnServer,
  saveProductToServer,
  saveStoreSettingsToServer,
  submitOrderToServer,
  updateOrderStatusOnServer,
} from "./services/localAdminService";
import { Header } from "./components/Header";
import { SIGNATURE_LOGO_URL } from "./components/BrandLogo";
import { HeroSection } from "./components/HeroSection";
import { CatalogSection } from "./components/CatalogSection";
import { AboutSection } from "./components/AboutSection";
import { VideoAnalyzerSection } from "./components/VideoAnalyzerSection";
import { ProductDetailModal } from "./components/ProductDetailModal";
import { CartDrawer } from "./components/CartDrawer";
import { TrackOrderModal } from "./components/TrackOrderModal";
import { AtelierFooter } from "./components/AtelierFooter";
import { EditStoreModal } from "./components/EditStoreModal";
import { MessageCircle } from "lucide-react";
import {
  DEFAULT_WHATSAPP_NUMBER,
  buildWhatsAppUrl,
} from "./utils/contactLinks";

const CART_STORAGE_KEY = "aura_avenue_cart_v1";
const ORDERS_STORAGE_KEY = "aura_avenue_orders_v1";
const PRODUCTS_STORAGE_KEY = "aura_avenue_products_v1";
const SETTINGS_STORAGE_KEY = "aura_avenue_settings_v1";
const CLOUD_SEEDED_KEY = "aura_avenue_cloud_seeded_v1";
const LOGO_UPGRADE_KEY = "aura_avenue_signature_logo_v1";
const CATEGORIES_UPGRADE_KEY = "aura_avenue_categories_v2";
const CATALOG_EXPANSION_KEY = "aura_avenue_global_brand_v5";

const DEFAULT_STORE_SETTINGS: StoreSettings = {
  storeName: "ÁURA AVENUE",
  logoPreset: "crest",
  customLogoUrl: SIGNATURE_LOGO_URL,
  announcementEn: TRANSLATIONS.en.announcement,
  announcementBn: TRANSLATIONS.bn.announcement,
  heroHeadlineEn: TRANSLATIONS.en.heroHeadline,
  heroHeadlineBn: TRANSLATIONS.bn.heroHeadline,
  heroSubcopyEn: TRANSLATIONS.en.heroSubcopy,
  heroSubcopyBn: TRANSLATIONS.bn.heroSubcopy,
  heroSlides: HERO_SLIDES,
  whatsappNumber: DEFAULT_WHATSAPP_NUMBER,
  restrictEditToAdmins: true,
};

export default function App() {
  const [language, setLanguage] = useState<Language>("en");
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);

  const [storeSettings, setStoreSettings] = useState<StoreSettings>(() => {
    try {
      const saved = localStorage.getItem(SETTINGS_STORAGE_KEY);
      const parsed = saved ? (JSON.parse(saved) as Partial<StoreSettings>) : {};
      const merged: StoreSettings = { ...DEFAULT_STORE_SETTINGS, ...parsed };
      if (!localStorage.getItem(LOGO_UPGRADE_KEY)) {
        merged.customLogoUrl = SIGNATURE_LOGO_URL;
        localStorage.setItem(LOGO_UPGRADE_KEY, "1");
      }
      return merged;
    } catch {
      return DEFAULT_STORE_SETTINGS;
    }
  });

  const [products, setProducts] = useState<Product[]>(() => {
    try {
      const saved = localStorage.getItem(PRODUCTS_STORAGE_KEY);
      const parsed: Product[] = saved
        ? normalizeProductList(JSON.parse(saved))
        : INITIAL_PRODUCTS;
      let nextList = parsed;
      if (!localStorage.getItem(CATEGORIES_UPGRADE_KEY)) {
        nextList = nextList.map((p) => {
          if (p.id === "aura-serum-05" && p.category === "fragrance") {
            return { ...p, category: "skincare" as const };
          }
          if (p.id === "aura-audio-03" && p.category === "audio") {
            return { ...p, category: "electronics" as const };
          }
          if (p.id === "aura-clock-09" && p.category === "horology") {
            return { ...p, category: "electronics" as const };
          }
          if (p.id === "aura-cashmere-08" && p.category === "living") {
            return { ...p, category: "apparel" as const };
          }
          return p;
        });
        localStorage.setItem(CATEGORIES_UPGRADE_KEY, "1");
      }
      if (!localStorage.getItem(CATALOG_EXPANSION_KEY)) {
        const existingIds = new Set(nextList.map((p) => p.id));
        const additions = INITIAL_PRODUCTS.filter((p) => !existingIds.has(p.id));
        nextList = normalizeProductList([...nextList, ...additions]);
        localStorage.setItem(CATALOG_EXPANSION_KEY, "1");
      }
      return nextList;
    } catch {
      return INITIAL_PRODUCTS;
    }
  });

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<CategoryId>("all");
  const [sortBy, setSortBy] = useState<
    "featured" | "price_asc" | "price_desc" | "rating"
  >("featured");

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [orders, setOrders] = useState<OrderRecord[]>(() => {
    try {
      const saved = localStorage.getItem(ORDERS_STORAGE_KEY);
      return saved ? JSON.parse(saved) : INITIAL_ORDERS;
    } catch {
      return INITIAL_ORDERS;
    }
  });

  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [studioProduct, setStudioProduct] = useState<Product | null>(
    INITIAL_PRODUCTS[0]
  );
  const [isBagOpen, setIsBagOpen] = useState(false);
  const [bagInitialStep, setBagInitialStep] = useState<"bag" | "checkout">("bag");
  const [isTrackOpen, setIsTrackOpen] = useState(false);
  const [trackOrderId, setTrackOrderId] = useState("AA-1041");

  const [isEditOpen, setIsEditOpen] = useState(false);
  const [editInitialTab, setEditInitialTab] = useState<
    "orders" | "brand" | "products" | "permissions" | "files"
  >("orders");
  const [editProductId, setEditProductId] = useState<string | null>(null);

  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const cloudCatalogEmptyRef = useRef(false);

  const ownerUser = isOwnerAdmin(user);
  const [googleAdminUser, setGoogleAdminUser] = useState(false);
  const [customAdminSession, setCustomAdminSession] =
    useState<CustomAdminSession | null>(null);
  const adminUser = googleAdminUser || Boolean(customAdminSession);
  const canEditStore = adminUser || !storeSettings.restrictEditToAdmins;
  const customAdminToken = customAdminSession?.token ?? null;

  // Firebase Auth subscription
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      setAuthReady(true);
    });
    return unsubscribe;
  }, []);

  // Load public storefront branding & catalog from Google Cloud Firestore + server overlay once on boot
  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const [cloudSettings, cloudProducts, serverStore] = await Promise.all([
          fetchStoreSettingsFromCloud().catch(() => null),
          fetchProductsFromCloud().catch(() => null),
          fetchPublicStoreFromServer().catch(() => null),
        ]);
        if (!active) return;

        if (cloudSettings || serverStore?.storeSettings) {
          setStoreSettings((prev) => ({
            ...prev,
            ...(cloudSettings ?? {}),
            ...(serverStore?.storeSettings ?? {}),
          }));
        }

        const baseProducts =
          cloudProducts && cloudProducts.length > 0 ? cloudProducts : INITIAL_PRODUCTS;
        if (cloudProducts && cloudProducts.length > 0) {
          cloudCatalogEmptyRef.current = false;
        } else {
          cloudCatalogEmptyRef.current = true;
        }

        const deletedSet = new Set(serverStore?.deletedProductIds ?? []);
        if (serverStore) {
          const serverMap = new Map(
            (serverStore.products ?? []).map((p) => [p.id, p])
          );
          const merged = baseProducts
            .filter((p) => !deletedSet.has(p.id))
            .map((p) => serverMap.get(p.id) ?? p);
          const existingIds = new Set(merged.map((p) => p.id));
          const addedOnServer = (serverStore.products ?? []).filter(
            (p) => !existingIds.has(p.id) && !deletedSet.has(p.id)
          );
          const mergedWithServerIds = new Set([
            ...existingIds,
            ...addedOnServer.map((p) => p.id),
          ]);
          const newCatalogItems = INITIAL_PRODUCTS.filter(
            (p) => !mergedWithServerIds.has(p.id) && !deletedSet.has(p.id)
          );
          if (
            merged.length > 0 ||
            addedOnServer.length > 0 ||
            newCatalogItems.length > 0
          ) {
            setProducts(
              normalizeProductList([
                ...addedOnServer,
                ...merged,
                ...newCatalogItems,
              ])
            );
          }
        } else if (cloudProducts && cloudProducts.length > 0) {
          const cloudIds = new Set(cloudProducts.map((p) => p.id));
          const newCatalogItems = INITIAL_PRODUCTS.filter(
            (p) => !cloudIds.has(p.id)
          );
          setProducts(normalizeProductList([...cloudProducts, ...newCatalogItems]));
        }
      } catch {
        // Store continues smoothly with local data if offline or uninitialized
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  // When verified user signs in: verify admin/editor access, fetch Cloud orders; if Admin and Cloud empty, seed once
  useEffect(() => {
    if (!authReady) return;
    if (!user || !user.emailVerified) {
      setGoogleAdminUser(false);
      return;
    }
    let active = true;

    (async () => {
      try {
        const isAdm = await checkUserAdminAccessInCloud(user);
        if (!active) return;
        setGoogleAdminUser(isAdm);

        if (
          isAdm &&
          cloudCatalogEmptyRef.current &&
          !localStorage.getItem(CLOUD_SEEDED_KEY)
        ) {
          await seedStoreToCloud(products, storeSettings, user);
          cloudCatalogEmptyRef.current = false;
          localStorage.setItem(CLOUD_SEEDED_KEY, "1");
        }
        const cloudOrders = await fetchOrdersFromCloud(user, isAdm);
        if (!active) return;
        if (cloudOrders.length > 0) {
          setOrders((prev) => {
            const existingIds = new Set(cloudOrders.map((o) => o.id));
            return [
              ...cloudOrders,
              ...prev.filter((o) => !existingIds.has(o.id)),
            ];
          });
        }
      } catch {
        // errors handled inside storeCloudService via handleFirestoreError
      }
    })();

    return () => {
      active = false;
    };
    // Intentionally keyed on authReady and uid
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [authReady, user?.uid]);

  // Load server-persisted customer orders when Non-Google Admin or Owner signs in
  useEffect(() => {
    if (!customAdminToken && !ownerUser) return;
    let active = true;
    (async () => {
      try {
        const serverOrders = await fetchOrdersFromServer(
          customAdminToken,
          ownerUser ? user : null
        );
        if (!active || serverOrders.length === 0) return;
        setOrders((prev) => {
          const existingIds = new Set(serverOrders.map((o) => o.id));
          return [
            ...serverOrders,
            ...prev.filter((o) => !existingIds.has(o.id)),
          ];
        });
      } catch {
        // ignore if server unreachable
      }
    })();
    return () => {
      active = false;
    };
  }, [customAdminToken, ownerUser, user]);

  useEffect(() => {
    try {
      localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(storeSettings));
    } catch {
      // ignore storage errors
    }
  }, [storeSettings]);

  useEffect(() => {
    try {
      localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(products));
    } catch {
      // ignore storage errors
    }
  }, [products]);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // ignore storage errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
    } catch {
      // ignore storage errors
    }
  }, [orders]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => setToastMessage(null), 2600);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveProduct(null);
        setIsBagOpen(false);
        setIsTrackOpen(false);
        setIsEditOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = products.filter((p) => {
      const matchesCategory =
        selectedCategory === "all" ||
        p.category === selectedCategory ||
        (selectedCategory === "electronics" &&
          (p.category === "audio" || p.category === "horology")) ||
        (selectedCategory === "apparel" && p.category === "living");
      const matchesQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.nameBn.toLowerCase().includes(q) ||
        p.atelier.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.descriptionBn.toLowerCase().includes(q) ||
        p.specs.some(
          (s) =>
            s.label.toLowerCase().includes(q) ||
            s.value.toLowerCase().includes(q)
        );
      return matchesCategory && matchesQuery;
    });

    if (sortBy === "price_asc") {
      return [...list].sort((a, b) => a.priceBdt - b.priceBdt);
    }
    if (sortBy === "price_desc") {
      return [...list].sort((a, b) => b.priceBdt - a.priceBdt);
    }
    if (sortBy === "rating") {
      return [...list].sort((a, b) => b.rating - a.rating);
    }
    return list;
  }, [products, searchQuery, selectedCategory, sortBy]);

  const bagCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const addToBag = (productId: string, variantId: string, quantity = 1) => {
    const prod = products.find((p) => p.id === productId);
    if (!prod || prod.stock <= 0) {
      setToastMessage(
        language === "bn" ? "দুঃখিত, এই পণ্যটির স্টক শেষ" : "Sorry, this item is out of stock"
      );
      return;
    }
    setCart((prev) => {
      const idx = prev.findIndex(
        (item) => item.productId === productId && item.variantId === variantId
      );
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = {
          ...next[idx],
          quantity: Math.min(prod.stock, next[idx].quantity + quantity),
        };
        return next;
      }
      return [...prev, { productId, variantId, quantity: Math.min(prod.stock, quantity) }];
    });
    setToastMessage(
      language === "bn"
        ? `${prod.nameBn} ব্যাগে যোগ করা হয়েছে`
        : `${prod.name} added to bag`
    );
  };

  const handleQuickAdd = (product: Product, variantId?: string) => {
    addToBag(product.id, variantId || product.variants[0]?.id || "", 1);
  };

  // Direct Buy Now from any catalog card -> opens Drawer directly at Checkout step
  const handleDirectBuyNow = (product: Product, variantId?: string) => {
    if (product.stock <= 0) return;
    const defaultVariantId = variantId || product.variants[0]?.id || "";
    setCart((prev) => {
      const exists = prev.some(
        (item) =>
          item.productId === product.id && item.variantId === defaultVariantId
      );
      if (exists) return prev;
      return [
        ...prev,
        { productId: product.id, variantId: defaultVariantId, quantity: 1 },
      ];
    });
    setBagInitialStep("checkout");
    setIsBagOpen(true);
  };

  // Direct Buy Now from ProductDetailModal -> closes modal and opens Drawer at Checkout step
  const handleBuyNowCod = (
    productId: string,
    variantId: string,
    quantity: number
  ) => {
    const prod = products.find((p) => p.id === productId);
    if (!prod || prod.stock <= 0) return;
    addToBag(productId, variantId, quantity);
    setActiveProduct(null);
    setBagInitialStep("checkout");
    setIsBagOpen(true);
  };

  const handleUpdateQty = (
    productId: string,
    variantId: string,
    delta: number
  ) => {
    const prod = products.find((p) => p.id === productId);
    const maxStock = prod ? Math.max(1, prod.stock) : 99;
    setCart((prev) =>
      prev
        .map((item) =>
          item.productId === productId && item.variantId === variantId
            ? { ...item, quantity: Math.min(maxStock, item.quantity + delta) }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (productId: string, variantId: string) => {
    setCart((prev) =>
      prev.filter(
        (item) => !(item.productId === productId && item.variantId === variantId)
      )
    );
  };

  const handlePlaceOrder = async (
    orderData: Omit<OrderRecord, "id" | "createdAt" | "status">
  ): Promise<OrderRecord> => {
    const newId = `AA-${String(Date.now()).slice(-6)}`;
    const newOrder: OrderRecord = {
      ...orderData,
      id: newId,
      createdAt: new Date().toISOString(),
      status: "Confirmed",
    };
    if (user && user.emailVerified) {
      await createOrderInCloud(newOrder, user);
    }
    await submitOrderToServer(newOrder).catch(() => {});
    const qtyByProductId = new Map<string, number>();
    for (const item of orderData.items) {
      qtyByProductId.set(
        item.productId,
        (qtyByProductId.get(item.productId) ?? 0) + item.quantity
      );
    }
    setProducts((prev) =>
      prev.map((prod) => {
        const orderedQty = qtyByProductId.get(prod.id);
        if (!orderedQty) return prod;
        const remaining = Math.max(0, prod.stock - orderedQty);
        return {
          ...prod,
          stock: remaining,
          tag: remaining === 0 ? "Out of Stock" : prod.tag,
        };
      })
    );
    setOrders((prev) => [newOrder, ...prev]);
    setCart([]);
    setToastMessage(
      user
        ? language === "bn"
          ? `অর্ডার #${newId} গুগল ক্লাউডে নিশ্চিত হয়েছে`
          : `Order #${newId} saved to Google Cloud`
        : language === "bn"
        ? `অর্ডার #${newId} নিশ্চিত হয়েছে`
        : `Order #${newId} confirmed`
    );
    return newOrder;
  };

  const handleAddReview = async (
    productId: string,
    reviewInput: Omit<ProductReview, "id" | "date">
  ) => {
    const newReview: ProductReview = {
      ...reviewInput,
      id: `rev-${Date.now()}`,
      date: new Date().toISOString().slice(0, 10),
    };
    if (user && user.emailVerified) {
      try {
        await addReviewInCloud(productId, newReview, user);
      } catch {
        // if product not seeded in cloud yet, still update local UI cleanly
      }
    }
    setProducts((prev) =>
      prev.map((p) => {
        if (p.id !== productId) return p;
        const updatedReviews = [newReview, ...p.reviews];
        const updatedCount = p.reviewCount + 1;
        return {
          ...p,
          reviews: updatedReviews,
          reviewCount: updatedCount,
        };
      })
    );
    setActiveProduct((prev) =>
      prev && prev.id === productId
        ? {
            ...prev,
            reviews: [newReview, ...prev.reviews],
            reviewCount: prev.reviewCount + 1,
          }
        : prev
    );
  };

  const openEditForStore = () => {
    setEditInitialTab(
      adminUser ? "orders" : canEditStore ? "brand" : "permissions"
    );
    setEditProductId(null);
    setIsEditOpen(true);
  };

  const openEditForProduct = (product: Product) => {
    setActiveProduct(null);
    if (!canEditStore) {
      setEditInitialTab("permissions");
      setEditProductId(null);
      setIsEditOpen(true);
      return;
    }
    setEditInitialTab("products");
    setEditProductId(product.id);
    setIsEditOpen(true);
  };

  const handleSaveStoreSettings = async (next: StoreSettings) => {
    setStoreSettings(next);
    if (user && googleAdminUser) {
      await saveStoreSettingsToCloud(next, user);
    }
    if (customAdminToken || ownerUser) {
      await saveStoreSettingsToServer(
        next,
        customAdminToken,
        ownerUser ? user : null
      ).catch(() => {});
    }
  };

  const handleSaveProduct = async (updated: Product, isNew: boolean) => {
    let saved = updated;
    if (user && googleAdminUser) {
      saved = await saveProductToCloud(updated, user);
    }
    if (customAdminToken || ownerUser) {
      saved = await saveProductToServer(
        saved,
        customAdminToken,
        ownerUser ? user : null
      ).catch(() => saved);
    }
    if (isNew) {
      setProducts((prev) => [saved, ...prev]);
    } else {
      setProducts((prev) =>
        prev.map((p) => (p.id === saved.id ? saved : p))
      );
    }
    setToastMessage(
      adminUser
        ? language === "bn"
          ? "প্রোডাক্ট নিরাপদে সংরক্ষণ হয়েছে"
          : `${saved.name} saved`
        : language === "bn"
        ? "প্রোডাক্ট আপডেট করা হয়েছে"
        : `${saved.name} saved`
    );
  };

  const handleDeleteProduct = async (productId: string) => {
    if (user && googleAdminUser) {
      await deleteProductFromCloud(productId);
    }
    if (customAdminToken || ownerUser) {
      await deleteProductFromServer(
        productId,
        customAdminToken,
        ownerUser ? user : null
      ).catch(() => {});
    }
    setProducts((prev) => prev.filter((p) => p.id !== productId));
    setCart((prev) => prev.filter((item) => item.productId !== productId));
    setToastMessage(
      language === "bn" ? "প্রোডাক্ট মুছে ফেলা হয়েছে" : "Product removed"
    );
  };

  const handleSyncCatalogToCloud = async () => {
    if (!user || !googleAdminUser) return;
    await seedStoreToCloud(products, storeSettings, user);
    localStorage.setItem(CLOUD_SEEDED_KEY, "1");
    setToastMessage(
      language === "bn"
        ? "সম্পূর্ণ স্টোর গুগল ক্লাউডে সিঙ্ক হয়েছে"
        : "Storefront synced to Google Cloud"
    );
  };

  const handleRestoreBackup = async (
    nextSettings: StoreSettings,
    nextProducts: Product[]
  ) => {
    const normalized = normalizeProductList(nextProducts);
    setStoreSettings({
      ...DEFAULT_STORE_SETTINGS,
      ...nextSettings,
      heroSlides:
        nextSettings.heroSlides && nextSettings.heroSlides.length > 0
          ? nextSettings.heroSlides
          : HERO_SLIDES,
    });
    setProducts(normalized);
    if (user && googleAdminUser) {
      await seedStoreToCloud(normalized, nextSettings, user);
      localStorage.setItem(CLOUD_SEEDED_KEY, "1");
    }
    if (customAdminToken || ownerUser) {
      await restoreBackupOnServer(
        nextSettings,
        normalized,
        customAdminToken,
        ownerUser ? user : null
      ).catch(() => {});
    }
    setToastMessage(
      language === "bn"
        ? "ব্যাকআপ থেকে সম্পূর্ণ স্টোর পুনরুদ্ধার হয়েছে"
        : "Storefront restored from backup"
    );
  };

  const handleUpdateOrderStatus = async (
    orderId: string,
    status: OrderRecord["status"]
  ) => {
    if (user && googleAdminUser) {
      await updateOrderStatusInCloud(orderId, status);
    }
    if (customAdminToken || ownerUser) {
      await updateOrderStatusOnServer(
        orderId,
        status,
        customAdminToken,
        ownerUser ? user : null
      ).catch(() => {});
    }
    setOrders((prev) =>
      prev.map((ord) => (ord.id === orderId ? { ...ord, status } : ord))
    );
    setToastMessage(
      language === "bn"
        ? `অর্ডার #${orderId} স্ট্যাটাস আপডেট হয়েছে`
        : `Order #${orderId} updated to ${status}`
    );
  };

  const handleGoogleSignIn = async (loginHint?: string): Promise<User | null> => {
    try {
      const signedIn = await signInWithGooglePopup(loginHint);
      setToastMessage(
        language === "bn"
          ? `স্বাগতম, ${signedIn.email}`
          : `Signed in as ${signedIn.email}`
      );
      return signedIn;
    } catch {
      setToastMessage(
        language === "bn"
          ? "গুগল সাইন-ইন বাতিল করা হয়েছে"
          : "Google sign-in was cancelled"
      );
      return null;
    }
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-white text-[#2A1821] flex flex-col">
      <Header
        language={language}
        storeSettings={storeSettings}
        bagCount={bagCount}
        isAdmin={adminUser}
        onOpenBag={() => {
          setBagInitialStep("bag");
          setIsBagOpen(true);
        }}
        onOpenTrackOrder={() => {
          setTrackOrderId(orders[0]?.id ?? "AA-1041");
          setIsTrackOpen(true);
        }}
        onOpenEditStore={openEditForStore}
      />

      <main className="flex-1">
        <HeroSection
          language={language}
          storeSettings={storeSettings}
          onExploreCollection={() => scrollToSection("collections")}
          onJumpToStudio={() => scrollToSection("video-studio")}
        />

        <CatalogSection
          products={filteredProducts}
          language={language}
          canEditStore={canEditStore}
          onChangeLanguage={setLanguage}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          sortBy={sortBy}
          onSortChange={setSortBy}
          onSelectProduct={(p) => setActiveProduct(p)}
          onQuickAdd={handleQuickAdd}
          onBuyNow={handleDirectBuyNow}
          onEditProduct={openEditForProduct}
          onOpenEditStore={() => {
            setEditInitialTab(canEditStore ? "products" : "permissions");
            setEditProductId(canEditStore ? (products[0]?.id ?? null) : null);
            setIsEditOpen(true);
          }}
          onResetFilters={() => {
            setSearchQuery("");
            setSelectedCategory("all");
            setSortBy("featured");
          }}
        />

        <AboutSection
          language={language}
          storeSettings={storeSettings}
          canEditStore={canEditStore}
          onExploreCollection={() => scrollToSection("collections")}
          onEditAbout={() => {
            setEditInitialTab(canEditStore ? "brand" : "permissions");
            setEditProductId(null);
            setIsEditOpen(true);
          }}
        />

        <VideoAnalyzerSection
          language={language}
          featuredProduct={studioProduct}
        />
      </main>

      <AtelierFooter
        language={language}
        storeSettings={storeSettings}
        onOpenTrackOrder={() => {
          setTrackOrderId(orders[0]?.id ?? "AA-1041");
          setIsTrackOpen(true);
        }}
        onOpenBag={() => {
          setBagInitialStep("bag");
          setIsBagOpen(true);
        }}
        onOpenEditStore={openEditForStore}
      />

      {activeProduct && (
        <ProductDetailModal
          product={activeProduct}
          language={language}
          whatsappNumber={storeSettings.whatsappNumber}
          aboutPhone={storeSettings.aboutPhone}
          canEditStore={canEditStore}
          onClose={() => setActiveProduct(null)}
          onAddToBag={(pid, vid, qty) => {
            addToBag(pid, vid, qty);
          }}
          onBuyNowCod={handleBuyNowCod}
          onAddReview={handleAddReview}
          onInspectVideoForProduct={(prod) => {
            setStudioProduct(prod);
            setActiveProduct(null);
            scrollToSection("video-studio");
          }}
          onEditProduct={openEditForProduct}
        />
      )}

      <CartDrawer
        isOpen={isBagOpen}
        initialStep={bagInitialStep}
        language={language}
        cart={cart}
        products={products}
        user={user}
        onSignInGoogle={async () => {
          await handleGoogleSignIn();
        }}
        onClose={() => setIsBagOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onPlaceOrder={handlePlaceOrder}
        onTrackCreatedOrder={(id) => {
          setTrackOrderId(id);
          setIsTrackOpen(true);
        }}
      />

      {isTrackOpen && (
        <TrackOrderModal
          isOpen={isTrackOpen}
          language={language}
          orders={orders}
          initialOrderId={trackOrderId}
          user={user}
          onSignInGoogle={async () => {
            await handleGoogleSignIn();
          }}
          onClose={() => setIsTrackOpen(false)}
        />
      )}

      {isEditOpen && (
        <EditStoreModal
          isOpen={isEditOpen}
          language={language}
          initialTab={editInitialTab}
          initialProductId={editProductId}
          storeSettings={storeSettings}
          products={products}
          orders={orders}
          user={user}
          isAdmin={adminUser}
          isOwner={ownerUser}
          customAdminSession={customAdminSession}
          onCustomAdminLogin={(session) => {
            setCustomAdminSession(session);
            setToastMessage(
              language === "bn"
                ? `স্বাগতম, ${session.admin.name} (অ্যাডমিন)`
                : `Signed in as ${session.admin.name} (Admin)`
            );
          }}
          onCustomAdminLogout={() => {
            setCustomAdminSession(null);
            setToastMessage(
              language === "bn"
                ? "অ্যাডমিন সেশন থেকে লগ-আউট করা হয়েছে"
                : "Signed out of Admin session"
            );
          }}
          onSignInGoogle={handleGoogleSignIn}
          onSignOutGoogle={signOutGoogle}
          onSyncCatalogToCloud={handleSyncCatalogToCloud}
          onRestoreBackup={handleRestoreBackup}
          onUpdateOrderStatus={handleUpdateOrderStatus}
          onClose={() => setIsEditOpen(false)}
          onSaveStoreSettings={handleSaveStoreSettings}
          onResetStoreSettings={() => setStoreSettings(DEFAULT_STORE_SETTINGS)}
          onSaveProduct={handleSaveProduct}
          onDeleteProduct={handleDeleteProduct}
          onResetCatalog={() => setProducts(INITIAL_PRODUCTS)}
        />
      )}

      <a
        href={buildWhatsAppUrl(
          storeSettings.whatsappNumber,
          storeSettings.aboutPhone,
          `Hello ${storeSettings.storeName}, I would like to inquire or place an order.`
        )}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={language === "bn" ? "WhatsApp কল করুন" : "WhatsApp Call"}
        className="fixed bottom-5 left-5 z-40 inline-flex items-center gap-2 px-4 py-3 rounded-full bg-[#128C7E] hover:bg-[#0E7468] text-white text-xs sm:text-sm font-semibold shadow-lg border border-[#DFB256]/70 transition-transform hover:-translate-y-0.5"
      >
        <MessageCircle className="w-4 h-4 shrink-0" />
        <span>{language === "bn" ? "WhatsApp কল" : "WhatsApp Call"}</span>
      </a>

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 px-4 py-3 bg-[#5C0A2B] text-white text-xs sm:text-sm font-medium rounded-md shadow-lg border border-[#DFB256]/60"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
