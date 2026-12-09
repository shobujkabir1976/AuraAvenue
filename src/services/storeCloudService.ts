import { User } from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import {
  db,
  handleFirestoreError,
  isOwnerAdmin,
  OperationType,
} from '../firebase';
import { INITIAL_PRODUCTS } from '../data/catalog';
import {
  AuthorizedEditor,
  AuthorizedEmail,
  EditAccessRequest,
  OrderRecord,
  Product,
  ProductReview,
  StoreFileCategory,
  StoreFileRecord,
  StoreSettings,
} from '../types/store';

const EMAIL_ID_REGEX = /^[a-z0-9._%+\-]+@[a-z0-9.\-]+\.[a-z]{2,}$/;

function clampString(value: string | undefined, maxLen: number): string {
  return (value ?? '').trim().slice(0, maxLen);
}

function sanitizeId(id: string): string {
  const cleaned = id.replace(/[^a-zA-Z0-9_-]/g, '-').slice(0, 128);
  return cleaned || `item-${Date.now()}`;
}

export function normalizeEmailId(email: string): string {
  return email.trim().toLowerCase().slice(0, 160);
}

export function isValidEmailAddress(email: string): boolean {
  const normalized = normalizeEmailId(email);
  return normalized.length >= 5 && normalized.length <= 160 && EMAIL_ID_REGEX.test(normalized);
}

export async function compressImageToDataUrl(
  file: File,
  maxDim = 760,
  maxDataUrlLen = 360000
): Promise<string> {
  const rawUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () =>
      typeof reader.result === 'string'
        ? resolve(reader.result)
        : reject(new Error('Failed to read image file'));
    reader.onerror = () => reject(new Error('Image read failed'));
    reader.readAsDataURL(file);
  });

  if (rawUrl.length <= maxDataUrlLen) {
    return rawUrl;
  }

  const img = await new Promise<HTMLImageElement>((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error('Invalid image file'));
    image.src = rawUrl;
  });

  const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
  const width = Math.max(1, Math.round(img.width * scale));
  const height = Math.max(1, Math.round(img.height * scale));
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return rawUrl.slice(0, maxDataUrlLen);
  ctx.drawImage(img, 0, 0, width, height);

  let quality = 0.82;
  let result = canvas.toDataURL('image/jpeg', quality);
  while (result.length > maxDataUrlLen && quality > 0.35) {
    quality -= 0.12;
    result = canvas.toDataURL('image/jpeg', quality);
  }
  return result;
}

function serializeStoreSettings(settings: StoreSettings, uid: string) {
  const payload: Record<string, unknown> = {
    storeName: clampString(settings.storeName, 80) || 'ÁURA AVENUE',
    logoPreset: ['crest', 'arch', 'seal'].includes(settings.logoPreset)
      ? settings.logoPreset
      : 'crest',
    announcementEn: clampString(settings.announcementEn, 240),
    announcementBn: clampString(settings.announcementBn, 240),
    heroHeadlineEn: clampString(settings.heroHeadlineEn, 160),
    heroHeadlineBn: clampString(settings.heroHeadlineBn, 160),
    heroSubcopyEn: clampString(settings.heroSubcopyEn, 500),
    heroSubcopyBn: clampString(settings.heroSubcopyBn, 500),
    restrictEditToAdmins: Boolean(settings.restrictEditToAdmins),
    updatedBy: sanitizeId(uid),
    updatedAt: serverTimestamp(),
  };
  if (settings.customLogoUrl && settings.customLogoUrl.trim().length > 0) {
    payload.customLogoUrl = settings.customLogoUrl.trim().slice(0, 450000);
  }
  if (Array.isArray(settings.heroSlides) && settings.heroSlides.length > 0) {
    const safeSlides = settings.heroSlides
      .filter((s) => s && typeof s.src === 'string' && s.src.trim().length > 0)
      .slice(0, 8)
      .map((s, idx) => ({
        id: clampString(s.id || `slide-${idx + 1}`, 80) || `slide-${idx + 1}`,
        src: s.src.trim().slice(0, 140000),
        alt: clampString(s.alt || s.captionEn || 'ÁURA AVENUE slide', 240),
        captionEn: clampString(s.captionEn || `Editorial Slide ${idx + 1}`, 140),
        captionBn: clampString(s.captionBn || s.captionEn || `স্লাইড ${idx + 1}`, 140),
      }));
    if (safeSlides.length > 0) {
      payload.heroSlides = safeSlides;
    }
  }
  if (settings.aboutTitleEn !== undefined) {
    payload.aboutTitleEn = clampString(settings.aboutTitleEn, 160);
  }
  if (settings.aboutTitleBn !== undefined) {
    payload.aboutTitleBn = clampString(settings.aboutTitleBn, 160);
  }
  if (settings.aboutStoryEn !== undefined) {
    payload.aboutStoryEn = clampString(settings.aboutStoryEn, 1500);
  }
  if (settings.aboutStoryBn !== undefined) {
    payload.aboutStoryBn = clampString(settings.aboutStoryBn, 1500);
  }
  if (settings.aboutLocation !== undefined) {
    payload.aboutLocation = clampString(settings.aboutLocation, 200);
  }
  if (settings.aboutPhone !== undefined) {
    payload.aboutPhone = clampString(settings.aboutPhone, 120);
  }
  if (settings.whatsappNumber !== undefined) {
    payload.whatsappNumber = clampString(settings.whatsappNumber, 30);
  }
  if (settings.aboutImageUrl && settings.aboutImageUrl.trim().length > 0) {
    payload.aboutImageUrl = settings.aboutImageUrl.trim().slice(0, 450000);
  }
  return payload;
}

function serializeProduct(product: Product, uid: string) {
  const safeId = sanitizeId(product.id);
  const safeVariants = (
    product.variants?.length
      ? product.variants
      : [{ id: 'standard-edition', label: 'Standard Edition', swatchHex: '#C2255C', priceDelta: 0 }]
  )
    .slice(0, 10)
    .map((v, idx) => {
      const variantObj: Record<string, unknown> = {
        id: clampString(v.id || `var-${idx}`, 80) || `var-${idx}`,
        label: clampString(v.label || 'Standard', 80) || 'Standard',
        swatchHex: clampString(v.swatchHex || '#C2255C', 20) || '#C2255C',
        priceDelta: Number(v.priceDelta) || 0,
      };
      if (v.image && v.image.trim().length > 0) {
        variantObj.image = v.image.trim().slice(0, 125000);
      }
      return variantObj;
    });

  const safeSpecs = (product.specs ?? []).slice(0, 12).map((s) => ({
    label: clampString(s.label || 'Detail', 80) || 'Detail',
    value: clampString(s.value || '-', 160) || '-',
  }));

  const payload: Record<string, unknown> = {
    id: safeId,
    name: clampString(product.name, 140) || 'Untitled Edition',
    nameBn:
      clampString(product.nameBn, 160) ||
      clampString(product.name, 160) ||
      'নতুন পণ্য',
    atelier: clampString(product.atelier, 120) || 'ÁURA Atelier',
    category: [
      'apparel',
      'makeup',
      'skincare',
      'fragrance',
      'electronics',
      'leather',
      'horology',
      'audio',
      'living',
    ].includes(product.category)
      ? product.category
      : 'apparel',
    priceBdt: Math.max(0, Number(product.priceBdt) || 0),
    rating: Math.min(5, Math.max(0, Number(product.rating) || 5)),
    reviewCount: Math.max(0, Math.round(Number(product.reviewCount) || 0)),
    stock: Math.max(0, Math.round(Number(product.stock) || 0)),
    description: clampString(product.description, 1200) || 'Curated luxury piece.',
    descriptionBn:
      clampString(product.descriptionBn, 1200) ||
      clampString(product.description, 1200) ||
      'প্রিমিয়াম কালেকশন।',
    variants: safeVariants,
    specs: safeSpecs,
    deliveryNote:
      clampString(product.deliveryNote, 240) ||
      'Express courier · Cash on Delivery available',
    updatedBy: sanitizeId(uid),
    updatedAt: serverTimestamp(),
  };

  if (product.compareAtBdt !== undefined && Number(product.compareAtBdt) > 0) {
    payload.compareAtBdt = Number(product.compareAtBdt);
  }
  if (product.tag && product.tag.trim().length > 0) {
    payload.tag = clampString(product.tag, 40);
  }
  if (product.image && product.image.trim().length > 0) {
    payload.image = product.image.trim().slice(0, 450000);
  }
  if (
    product.svgKind &&
    ['eyewear', 'carafe', 'cashmere', 'deskclock'].includes(product.svgKind)
  ) {
    payload.svgKind = product.svgKind;
  }

  return { safeId, payload };
}

export async function fetchStoreSettingsFromCloud(): Promise<StoreSettings | null> {
  const path = 'storeSettings/main';
  try {
    const snap = await getDoc(doc(db, 'storeSettings', 'main'));
    if (!snap.exists()) return null;
    const data = snap.data();
    const result: StoreSettings = {
      storeName: data.storeName,
      logoPreset: data.logoPreset,
      announcementEn: data.announcementEn,
      announcementBn: data.announcementBn,
      heroHeadlineEn: data.heroHeadlineEn,
      heroHeadlineBn: data.heroHeadlineBn,
      heroSubcopyEn: data.heroSubcopyEn,
      heroSubcopyBn: data.heroSubcopyBn,
      restrictEditToAdmins: Boolean(data.restrictEditToAdmins),
    };
    if (typeof data.customLogoUrl === 'string' && data.customLogoUrl.trim().length > 0) {
      result.customLogoUrl = data.customLogoUrl;
    }
    if (Array.isArray(data.heroSlides) && data.heroSlides.length > 0) {
      result.heroSlides = data.heroSlides;
    }
    if (typeof data.aboutTitleEn === 'string') result.aboutTitleEn = data.aboutTitleEn;
    if (typeof data.aboutTitleBn === 'string') result.aboutTitleBn = data.aboutTitleBn;
    if (typeof data.aboutStoryEn === 'string') result.aboutStoryEn = data.aboutStoryEn;
    if (typeof data.aboutStoryBn === 'string') result.aboutStoryBn = data.aboutStoryBn;
    if (typeof data.aboutLocation === 'string') result.aboutLocation = data.aboutLocation;
    if (typeof data.aboutPhone === 'string') result.aboutPhone = data.aboutPhone;
    if (typeof data.whatsappNumber === 'string') result.whatsappNumber = data.whatsappNumber;
    if (typeof data.aboutImageUrl === 'string' && data.aboutImageUrl.trim().length > 0) {
      result.aboutImageUrl = data.aboutImageUrl;
    }
    return result;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function fetchProductsFromCloud(): Promise<Product[] | null> {
  const path = 'products';
  try {
    const q = query(
      collection(db, path),
      where('stock', '>=', 0),
      limit(50)
    );
    const snap = await getDocs(q);
    if (snap.empty) return null;
    return snap.docs.map((d) => {
      const data = d.data();
      const fallback = INITIAL_PRODUCTS.find((p) => p.id === d.id);
      return {
        id: d.id,
        name: data.name,
        nameBn: data.nameBn,
        atelier: data.atelier,
        category: data.category,
        priceBdt: data.priceBdt,
        compareAtBdt: data.compareAtBdt,
        rating: data.rating,
        reviewCount: data.reviewCount,
        stock: data.stock,
        tag: data.tag,
        image: data.image,
        svgKind: data.svgKind,
        description: data.description,
        descriptionBn: data.descriptionBn,
        variants: data.variants ?? [],
        specs: data.specs ?? [],
        deliveryNote: data.deliveryNote,
        reviews: fallback?.reviews ?? [],
      } as Product;
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchReviewsForProductFromCloud(
  productId: string
): Promise<ProductReview[]> {
  const safeId = sanitizeId(productId);
  const path = `products/${safeId}/reviews`;
  try {
    const q = query(
      collection(db, 'products', safeId, 'reviews'),
      where('productId', '==', safeId),
      limit(30)
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        author: data.author,
        city: data.city,
        rating: data.rating,
        date: data.date,
        comment: data.comment,
      };
    });
  } catch (error) {
    // If product doc is not yet seeded in Firestore, return empty smoothly
    if (error instanceof Error && error.message.includes('Missing or insufficient permissions')) {
      return [];
    }
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchOrdersFromCloud(
  user: User,
  isAdminOverride?: boolean
): Promise<OrderRecord[]> {
  if (!user.emailVerified) return [];
  const path = 'orders';
  try {
    const admin = isAdminOverride ?? isOwnerAdmin(user);
    const q = admin
      ? query(collection(db, path), limit(50))
      : query(
          collection(db, path),
          where('ownerUid', '==', user.uid),
          limit(25)
        );
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => {
        const data = d.data();
        const ts = data.createdAt;
        const createdAtIso =
          ts instanceof Timestamp
            ? ts.toDate().toISOString()
            : typeof ts === 'string'
            ? ts
            : new Date().toISOString();
        return {
          id: d.id,
          createdAt: createdAtIso,
          status: data.status,
          customerName: data.customerName,
          phone: data.phone,
          city: data.city,
          address: data.address,
          postalCode: data.postalCode,
          paymentMethod: data.paymentMethod,
          subtotalBdt: data.subtotalBdt,
          shippingBdt: data.shippingBdt,
          discountBdt: data.discountBdt,
          totalBdt: data.totalBdt,
          items: data.items ?? [],
        } as OrderRecord;
      })
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function saveStoreSettingsToCloud(
  settings: StoreSettings,
  user: User
): Promise<void> {
  const path = 'storeSettings/main';
  try {
    await setDoc(
      doc(db, 'storeSettings', 'main'),
      serializeStoreSettings(settings, user.uid)
    );
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function saveProductToCloud(
  product: Product,
  user: User
): Promise<Product> {
  const { safeId, payload } = serializeProduct(product, user.uid);
  const path = `products/${safeId}`;
  try {
    await setDoc(doc(db, 'products', safeId), payload);
    return { ...product, id: safeId };
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function deleteProductFromCloud(productId: string): Promise<void> {
  const safeId = sanitizeId(productId);
  const path = `products/${safeId}`;
  try {
    await deleteDoc(doc(db, 'products', safeId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function seedStoreToCloud(
  products: Product[],
  settings: StoreSettings,
  user: User
): Promise<void> {
  const path = 'products';
  try {
    const batch = writeBatch(db);
    batch.set(
      doc(db, 'storeSettings', 'main'),
      serializeStoreSettings(settings, user.uid)
    );
    products.slice(0, 40).forEach((prod) => {
      const { safeId, payload } = serializeProduct(prod, user.uid);
      batch.set(doc(db, 'products', safeId), payload);
    });
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function createOrderInCloud(
  order: OrderRecord,
  user: User
): Promise<OrderRecord> {
  const safeOrderId = sanitizeId(order.id);
  const path = `orders/${safeOrderId}`;
  try {
    const safeItems = order.items.slice(0, 25).map((item) => ({
      productId: sanitizeId(item.productId),
      name: clampString(item.name, 160) || 'Item',
      variantLabel: clampString(item.variantLabel, 80) || 'Standard',
      quantity: Math.max(1, Math.round(Number(item.quantity) || 1)),
      unitPriceBdt: Math.max(0, Number(item.unitPriceBdt) || 0),
    }));

    const payload = {
      id: safeOrderId,
      ownerUid: sanitizeId(user.uid),
      status: 'Confirmed',
      customerName: clampString(order.customerName, 100) || 'Customer',
      phone: clampString(order.phone, 30) || '+8801000000000',
      city: clampString(order.city, 60) || 'Dhaka Metro',
      address: clampString(order.address, 240) || 'Dhaka',
      postalCode: clampString(order.postalCode, 20) || '1212',
      paymentMethod: ['COD', 'bKash / Nagad', 'Card'].includes(order.paymentMethod)
        ? order.paymentMethod
        : 'COD',
      subtotalBdt: Math.max(0, Number(order.subtotalBdt) || 0),
      shippingBdt: Math.max(0, Number(order.shippingBdt) || 0),
      discountBdt: Math.max(0, Number(order.discountBdt) || 0),
      totalBdt: Math.max(0, Number(order.totalBdt) || 0),
      items: safeItems,
      createdAt: serverTimestamp(),
    };

    await setDoc(doc(db, 'orders', safeOrderId), payload);
    return { ...order, id: safeOrderId };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function updateOrderStatusInCloud(
  orderId: string,
  status: OrderRecord['status']
): Promise<void> {
  const safeOrderId = sanitizeId(orderId);
  const path = `orders/${safeOrderId}`;
  try {
    await updateDoc(doc(db, 'orders', safeOrderId), {
      status,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function addReviewInCloud(
  productId: string,
  review: ProductReview,
  user: User
): Promise<void> {
  const safeProductId = sanitizeId(productId);
  const safeReviewId = sanitizeId(review.id);
  const path = `products/${safeProductId}/reviews/${safeReviewId}`;
  try {
    await setDoc(
      doc(db, 'products', safeProductId, 'reviews', safeReviewId),
      {
        id: safeReviewId,
        productId: safeProductId,
        authorUid: sanitizeId(user.uid),
        author: clampString(review.author, 80) || 'Customer',
        city: clampString(review.city, 80) || 'Dhaka',
        rating: Math.min(5, Math.max(1, Math.round(Number(review.rating) || 5))),
        date: clampString(review.date, 20) || new Date().toISOString().slice(0, 10),
        comment: clampString(review.comment, 800) || 'Great piece.',
        createdAt: serverTimestamp(),
      }
    );
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function checkUserAdminAccessInCloud(user: User | null): Promise<boolean> {
  if (!user || !user.emailVerified) return false;
  if (isOwnerAdmin(user)) return true;

  const safeUid = sanitizeId(user.uid);
  try {
    const uidSnap = await getDoc(doc(db, 'admins', safeUid));
    if (uidSnap.exists()) return true;
  } catch (error) {
    if (!(error instanceof Error && error.message.includes('Missing or insufficient permissions'))) {
      handleFirestoreError(error, OperationType.GET, `admins/${safeUid}`);
    }
  }

  const normalizedEmail = user.email ? normalizeEmailId(user.email) : '';
  if (isValidEmailAddress(normalizedEmail)) {
    const emailPath = `editorEmails/${normalizedEmail}`;
    try {
      const emailSnap = await getDoc(doc(db, 'editorEmails', normalizedEmail));
      return emailSnap.exists();
    } catch (error) {
      if (error instanceof Error && error.message.includes('Missing or insufficient permissions')) {
        return false;
      }
      handleFirestoreError(error, OperationType.GET, emailPath);
    }
  }

  return false;
}

export async function fetchMyEditRequestFromCloud(
  user: User | null
): Promise<EditAccessRequest | null> {
  if (!user || !user.emailVerified) return null;
  const safeUid = sanitizeId(user.uid);
  const path = `editRequests/${safeUid}`;
  try {
    const snap = await getDoc(doc(db, 'editRequests', safeUid));
    if (!snap.exists()) return null;
    const data = snap.data();
    const ts = data.createdAt;
    return {
      uid: data.uid,
      email: data.email,
      displayName: data.displayName,
      note: data.note,
      status: data.status,
      createdAt:
        ts instanceof Timestamp ? ts.toDate().toISOString() : new Date().toISOString(),
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function submitEditRequestToCloud(
  user: User,
  note: string,
  customName?: string
): Promise<EditAccessRequest> {
  const safeUid = sanitizeId(user.uid);
  const path = `editRequests/${safeUid}`;
  const displayName =
    clampString(customName || user.displayName || user.email || 'Editor', 100) ||
    'Editor';
  const email = clampString(user.email || '', 160);
  const cleanNote = clampString(note, 300);
  try {
    await setDoc(doc(db, 'editRequests', safeUid), {
      uid: safeUid,
      email,
      displayName,
      note: cleanNote,
      status: 'pending',
      createdAt: serverTimestamp(),
    });
    return {
      uid: safeUid,
      email,
      displayName,
      note: cleanNote,
      status: 'pending',
      createdAt: new Date().toISOString(),
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function fetchAuthorizedEditorsFromCloud(): Promise<AuthorizedEditor[]> {
  const path = 'admins';
  try {
    const q = query(collection(db, path), limit(30));
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      const ts = data.createdAt;
      return {
        uid: data.uid ?? d.id,
        email: data.email ?? '',
        createdAt:
          ts instanceof Timestamp ? ts.toDate().toISOString() : new Date().toISOString(),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchEditRequestsFromCloud(): Promise<EditAccessRequest[]> {
  const path = 'editRequests';
  try {
    const q = query(collection(db, path), limit(30));
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      const ts = data.createdAt;
      return {
        uid: data.uid ?? d.id,
        email: data.email ?? '',
        displayName: data.displayName ?? 'User',
        note: data.note ?? '',
        status: data.status ?? 'pending',
        createdAt:
          ts instanceof Timestamp ? ts.toDate().toISOString() : new Date().toISOString(),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function grantEditorPermissionInCloud(
  targetUid: string,
  targetEmail: string,
  updateExistingRequest = false,
  editorName?: string,
  adminUser?: User
): Promise<void> {
  const safeUid = sanitizeId(targetUid);
  const cleanEmail = clampString(targetEmail, 160);
  const normalizedEmail = normalizeEmailId(cleanEmail);
  const path = `admins/${safeUid}`;
  try {
    const batch = writeBatch(db);
    batch.set(doc(db, 'admins', safeUid), {
      uid: safeUid,
      email: cleanEmail,
      createdAt: serverTimestamp(),
    });
    if (adminUser && isValidEmailAddress(normalizedEmail)) {
      const emailPayload: Record<string, unknown> = {
        email: normalizedEmail,
        addedBy: sanitizeId(adminUser.uid),
        createdAt: serverTimestamp(),
      };
      const cleanName = clampString(editorName, 100);
      if (cleanName.length > 0) {
        emailPayload.name = cleanName;
      }
      batch.set(doc(db, 'editorEmails', normalizedEmail), emailPayload);
    }
    if (updateExistingRequest) {
      batch.update(doc(db, 'editRequests', safeUid), {
        status: 'approved',
        updatedAt: serverTimestamp(),
      });
    }
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function rejectEditRequestInCloud(targetUid: string): Promise<void> {
  const safeUid = sanitizeId(targetUid);
  const path = `editRequests/${safeUid}`;
  try {
    await updateDoc(doc(db, 'editRequests', safeUid), {
      status: 'rejected',
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function revokeEditorPermissionInCloud(targetUid: string): Promise<void> {
  const safeUid = sanitizeId(targetUid);
  const path = `admins/${safeUid}`;
  try {
    await deleteDoc(doc(db, 'admins', safeUid));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function fetchAuthorizedEmailsFromCloud(): Promise<AuthorizedEmail[]> {
  const path = 'editorEmails';
  try {
    const q = query(collection(db, path), limit(50));
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      const ts = data.createdAt;
      return {
        email: data.email ?? d.id,
        name: data.name ?? '',
        note: data.note ?? '',
        addedBy: data.addedBy ?? '',
        createdAt:
          ts instanceof Timestamp ? ts.toDate().toISOString() : new Date().toISOString(),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function grantEmailPermissionInCloud(
  rawEmail: string,
  editorName: string,
  note: string,
  adminUser: User
): Promise<AuthorizedEmail> {
  const cleanEmail = normalizeEmailId(rawEmail);
  if (!isValidEmailAddress(cleanEmail)) {
    throw new Error('Please enter a valid Google Account (Gmail) address.');
  }
  const cleanName = clampString(editorName, 100);
  const cleanNote = clampString(note, 160);
  const safeAdminUid = sanitizeId(adminUser.uid);
  const path = `editorEmails/${cleanEmail}`;
  try {
    const payload: Record<string, unknown> = {
      email: cleanEmail,
      addedBy: safeAdminUid,
      createdAt: serverTimestamp(),
    };
    if (cleanName.length > 0) {
      payload.name = cleanName;
    }
    if (cleanNote.length > 0) {
      payload.note = cleanNote;
    }
    await setDoc(doc(db, 'editorEmails', cleanEmail), payload);
    return {
      email: cleanEmail,
      name: cleanName,
      note: cleanNote,
      addedBy: safeAdminUid,
      createdAt: new Date().toISOString(),
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function revokeEmailPermissionInCloud(rawEmail: string): Promise<void> {
  const cleanEmail = normalizeEmailId(rawEmail);
  const path = `editorEmails/${cleanEmail}`;
  try {
    await deleteDoc(doc(db, 'editorEmails', cleanEmail));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function prepareFileForCloudVault(file: File): Promise<{
  dataUrl: string;
  mimeType: string;
  sizeBytes: number;
}> {
  if (file.type.startsWith('image/')) {
    const compressed = await compressImageToDataUrl(file, 1024, 650000);
    return {
      dataUrl: compressed,
      mimeType: compressed.startsWith('data:image/jpeg') ? 'image/jpeg' : file.type || 'image/png',
      sizeBytes: Math.max(1, compressed.length),
    };
  }

  if (file.size > 520 * 1024) {
    throw new Error(
      'Document exceeds 520 KB cloud limit. Please upload a smaller file (images are auto-compressed).'
    );
  }

  const dataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () =>
      typeof reader.result === 'string'
        ? resolve(reader.result)
        : reject(new Error('Failed to read file'));
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsDataURL(file);
  });

  if (dataUrl.length > 740000) {
    throw new Error('Encoded file exceeds cloud storage size limit.');
  }

  return {
    dataUrl,
    mimeType: clampString(file.type || 'application/octet-stream', 100) || 'application/octet-stream',
    sizeBytes: Math.max(1, dataUrl.length),
  };
}

export async function uploadStoreFileToCloud(
  params: {
    name: string;
    mimeType: string;
    dataUrl: string;
    category: StoreFileCategory;
  },
  user: User
): Promise<StoreFileRecord> {
  const fileId = sanitizeId(`file-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`);
  const cleanName = clampString(params.name, 160) || 'untitled-file';
  const cleanMime = clampString(params.mimeType, 100) || 'application/octet-stream';
  const cleanDataUrl = params.dataUrl.slice(0, 750000);
  const sizeBytes = Math.min(750000, Math.max(1, cleanDataUrl.length));
  const safeUid = sanitizeId(user.uid);
  const cleanEmail = clampString(user.email || 'admin@auraavenue.com', 160) || 'admin@auraavenue.com';
  const path = `storeFiles/${fileId}`;

  try {
    await setDoc(doc(db, 'storeFiles', fileId), {
      id: fileId,
      name: cleanName,
      mimeType: cleanMime,
      sizeBytes,
      category: params.category,
      dataUrl: cleanDataUrl,
      uploadedBy: safeUid,
      uploadedByEmail: cleanEmail,
      createdAt: serverTimestamp(),
    });
    return {
      id: fileId,
      name: cleanName,
      mimeType: cleanMime,
      sizeBytes,
      category: params.category,
      dataUrl: cleanDataUrl,
      uploadedBy: safeUid,
      uploadedByEmail: cleanEmail,
      createdAt: new Date().toISOString(),
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function fetchStoreFilesFromCloud(): Promise<StoreFileRecord[]> {
  const path = 'storeFiles';
  try {
    const q = query(
      collection(db, path),
      where('sizeBytes', '>=', 1),
      limit(50)
    );
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => {
        const data = d.data();
        const ts = data.createdAt;
        return {
          id: data.id ?? d.id,
          name: data.name ?? 'file',
          mimeType: data.mimeType ?? 'application/octet-stream',
          sizeBytes: Number(data.sizeBytes) || 1,
          category: (data.category as StoreFileCategory) || 'document',
          dataUrl: data.dataUrl ?? '',
          uploadedBy: data.uploadedBy ?? '',
          uploadedByEmail: data.uploadedByEmail ?? '',
          createdAt:
            ts instanceof Timestamp ? ts.toDate().toISOString() : new Date().toISOString(),
        };
      })
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function deleteStoreFileFromCloud(fileId: string): Promise<void> {
  const safeId = sanitizeId(fileId);
  const path = `storeFiles/${safeId}`;
  try {
    await deleteDoc(doc(db, 'storeFiles', safeId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

