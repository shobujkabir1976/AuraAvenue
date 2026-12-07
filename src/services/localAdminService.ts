import { User } from "firebase/auth";
import {
  AdminAuthStatus,
  CustomAdminSession,
  OrderRecord,
  Product,
  StaffAdminSummary,
  StoreFileCategory,
  StoreFileRecord,
  StoreSettings,
} from "../types/store";

async function resolveBearerToken(
  customToken: string | null,
  firebaseUser: User | null
): Promise<string | null> {
  if (customToken) return customToken;
  if (firebaseUser && firebaseUser.emailVerified) {
    try {
      return await firebaseUser.getIdToken();
    } catch {
      return null;
    }
  }
  return null;
}

async function apiJson<T>(
  url: string,
  options: RequestInit & { token?: string | null } = {}
): Promise<T> {
  const { token, headers, ...rest } = options;
  const mergedHeaders: Record<string, string> = {
    "Content-Type": "application/json",
    ...(headers as Record<string, string> | undefined),
  };
  if (token) {
    mergedHeaders.Authorization = `Bearer ${token}`;
  }

  const res = await fetch(url, {
    ...rest,
    headers: mergedHeaders,
  });

  const data = (await res.json().catch(() => ({}))) as { error?: string } & T;
  if (!res.ok) {
    throw new Error(data.error || `Request failed (${res.status})`);
  }
  return data;
}

export async function fetchAdminAuthStatus(): Promise<AdminAuthStatus> {
  return apiJson<AdminAuthStatus>("/api/admin-auth/status");
}

export async function claimMasterAdminPasscode(
  name: string,
  passcode: string
): Promise<CustomAdminSession> {
  return apiJson<CustomAdminSession>("/api/admin-auth/claim", {
    method: "POST",
    body: JSON.stringify({ name, passcode }),
  });
}

export async function loginWithoutGoogle(
  username: string,
  passcode: string
): Promise<CustomAdminSession> {
  return apiJson<CustomAdminSession>("/api/admin-auth/login", {
    method: "POST",
    body: JSON.stringify({ username, passcode }),
  });
}

export async function setServerMasterPasscode(
  passcode: string,
  customToken: string | null,
  firebaseUser: User | null
): Promise<void> {
  const token = await resolveBearerToken(customToken, firebaseUser);
  if (!token) throw new Error("Authentication required");
  await apiJson<{ ok: boolean }>("/api/admin-auth/master-passcode", {
    method: "POST",
    token,
    body: JSON.stringify({ passcode }),
  });
}

export async function fetchStaffAdminsFromServer(
  customToken: string | null,
  firebaseUser: User | null
): Promise<StaffAdminSummary[]> {
  const token = await resolveBearerToken(customToken, firebaseUser);
  if (!token) return [];
  const data = await apiJson<{ staffAdmins: StaffAdminSummary[] }>(
    "/api/admin-auth/staff",
    { token }
  );
  return data.staffAdmins ?? [];
}

export async function createStaffAdminOnServer(
  params: { name: string; username: string; passcode: string; note: string },
  customToken: string | null,
  firebaseUser: User | null
): Promise<StaffAdminSummary> {
  const token = await resolveBearerToken(customToken, firebaseUser);
  if (!token) throw new Error("Authentication required");
  const data = await apiJson<{ staffAdmin: StaffAdminSummary }>(
    "/api/admin-auth/staff",
    {
      method: "POST",
      token,
      body: JSON.stringify(params),
    }
  );
  return data.staffAdmin;
}

export async function revokeStaffAdminOnServer(
  staffId: string,
  customToken: string | null,
  firebaseUser: User | null
): Promise<void> {
  const token = await resolveBearerToken(customToken, firebaseUser);
  if (!token) throw new Error("Authentication required");
  await apiJson<{ ok: boolean }>(`/api/admin-auth/staff/${encodeURIComponent(staffId)}`, {
    method: "DELETE",
    token,
  });
}

export async function fetchPublicStoreFromServer(): Promise<{
  storeSettings: StoreSettings | null;
  products: Product[];
  deletedProductIds: string[];
}> {
  return apiJson<{
    storeSettings: StoreSettings | null;
    products: Product[];
    deletedProductIds: string[];
  }>("/api/public-store");
}

export async function submitOrderToServer(order: OrderRecord): Promise<void> {
  await apiJson<{ ok: boolean; id: string }>("/api/orders", {
    method: "POST",
    body: JSON.stringify(order),
  });
}

export async function fetchOrdersFromServer(
  customToken: string | null,
  firebaseUser: User | null
): Promise<OrderRecord[]> {
  const token = await resolveBearerToken(customToken, firebaseUser);
  if (!token) return [];
  const data = await apiJson<{ orders: OrderRecord[] }>("/api/admin/orders", {
    token,
  });
  return data.orders ?? [];
}

export async function updateOrderStatusOnServer(
  orderId: string,
  status: OrderRecord["status"],
  customToken: string | null,
  firebaseUser: User | null
): Promise<void> {
  const token = await resolveBearerToken(customToken, firebaseUser);
  if (!token) return;
  await apiJson<{ ok: boolean }>(
    `/api/admin/orders/${encodeURIComponent(orderId)}/status`,
    {
      method: "PATCH",
      token,
      body: JSON.stringify({ status }),
    }
  );
}

export async function saveStoreSettingsToServer(
  settings: StoreSettings,
  customToken: string | null,
  firebaseUser: User | null
): Promise<void> {
  const token = await resolveBearerToken(customToken, firebaseUser);
  if (!token) return;
  await apiJson<{ storeSettings: StoreSettings }>("/api/admin/store-settings", {
    method: "PUT",
    token,
    body: JSON.stringify(settings),
  });
}

export async function saveProductToServer(
  product: Product,
  customToken: string | null,
  firebaseUser: User | null
): Promise<Product> {
  const token = await resolveBearerToken(customToken, firebaseUser);
  if (!token) return product;
  const data = await apiJson<{ product: Product }>("/api/admin/products", {
    method: "POST",
    token,
    body: JSON.stringify(product),
  });
  return data.product ?? product;
}

export async function deleteProductFromServer(
  productId: string,
  customToken: string | null,
  firebaseUser: User | null
): Promise<void> {
  const token = await resolveBearerToken(customToken, firebaseUser);
  if (!token) return;
  await apiJson<{ ok: boolean }>(
    `/api/admin/products/${encodeURIComponent(productId)}`,
    {
      method: "DELETE",
      token,
    }
  );
}

export async function restoreBackupOnServer(
  storeSettings: StoreSettings,
  products: Product[],
  customToken: string | null,
  firebaseUser: User | null
): Promise<void> {
  const token = await resolveBearerToken(customToken, firebaseUser);
  if (!token) return;
  await apiJson("/api/admin/restore-backup", {
    method: "POST",
    token,
    body: JSON.stringify({ storeSettings, products }),
  });
}

export async function fetchStoreFilesFromServer(
  customToken: string | null,
  firebaseUser: User | null
): Promise<StoreFileRecord[]> {
  const token = await resolveBearerToken(customToken, firebaseUser);
  if (!token) return [];
  const data = await apiJson<{ files: StoreFileRecord[] }>("/api/admin/files", {
    token,
  });
  return data.files ?? [];
}

export async function uploadStoreFileToServer(
  params: {
    name: string;
    mimeType: string;
    dataUrl: string;
    category: StoreFileCategory;
  },
  customToken: string | null,
  firebaseUser: User | null
): Promise<StoreFileRecord> {
  const token = await resolveBearerToken(customToken, firebaseUser);
  if (!token) throw new Error("Authentication required");
  const data = await apiJson<{ file: StoreFileRecord }>("/api/admin/files", {
    method: "POST",
    token,
    body: JSON.stringify(params),
  });
  return data.file;
}

export async function deleteStoreFileFromServer(
  fileId: string,
  customToken: string | null,
  firebaseUser: User | null
): Promise<void> {
  const token = await resolveBearerToken(customToken, firebaseUser);
  if (!token) return;
  await apiJson<{ ok: boolean }>(
    `/api/admin/files/${encodeURIComponent(fileId)}`,
    {
      method: "DELETE",
      token,
    }
  );
}
