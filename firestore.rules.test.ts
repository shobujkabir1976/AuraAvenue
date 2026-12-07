// Phase 0 Security TDD Specification Tests for ÁURA AVENUE Firestore Rules
// Verifies the Dirty Dozen adversarial payloads against firestore.rules expectations.

export interface SecurityTestCase {
  id: number;
  name: string;
  operation: 'get' | 'list' | 'create' | 'update' | 'delete';
  path: string;
  auth: {
    uid: string;
    email?: string;
    email_verified?: boolean;
  } | null;
  payload?: Record<string, unknown>;
  expected: 'PERMISSION_DENIED' | 'ALLOW';
}

export const DIRTY_DOZEN_TESTS: SecurityTestCase[] = [
  {
    id: 1,
    name: 'Email spoofing with email_verified = false on storeSettings',
    operation: 'create',
    path: '/storeSettings/main',
    auth: { uid: 'spoof-uid', email: 'shobujkabir1976@gmail.com', email_verified: false },
    payload: { storeName: 'Hijacked Store' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 2,
    name: 'Non-admin authenticated user cannot write storeSettings',
    operation: 'update',
    path: '/storeSettings/main',
    auth: { uid: 'user-2', email: 'buyer@example.com', email_verified: true },
    payload: { storeName: 'Hijacked Store' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 3,
    name: 'Shadow ghost field rejected on product creation',
    operation: 'create',
    path: '/products/aura-test-1',
    auth: { uid: 'admin-1', email: 'shobujkabir1976@gmail.com', email_verified: true },
    payload: {
      id: 'aura-test-1',
      name: 'Silk Dress',
      ghostField: true,
    },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 4,
    name: 'Path variable ID poisoning (>128 chars or illegal chars) rejected',
    operation: 'create',
    path: '/products/bad id with spaces!',
    auth: { uid: 'admin-1', email: 'shobujkabir1976@gmail.com', email_verified: true },
    payload: { id: 'bad id with spaces!' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 5,
    name: 'Unbounded variants array (>10) rejected',
    operation: 'create',
    path: '/products/aura-test-2',
    auth: { uid: 'admin-1', email: 'shobujkabir1976@gmail.com', email_verified: true },
    payload: { variants: Array.from({ length: 11 }, (_, i) => ({ id: `v${i}`, label: 'V', swatchHex: '#000', priceDelta: 0 })) },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 6,
    name: 'PII cross-user get on orders rejected for non-owner',
    operation: 'get',
    path: '/orders/AA-1042',
    auth: { uid: 'user-b', email: 'userb@example.com', email_verified: true },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 7,
    name: 'Unscoped blanket list query on orders rejected for non-admin',
    operation: 'list',
    path: '/orders',
    auth: { uid: 'user-b', email: 'userb@example.com', email_verified: true },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 8,
    name: 'Identity spoofing setting ownerUid to another user on order create rejected',
    operation: 'create',
    path: '/orders/AA-1099',
    auth: { uid: 'user-a', email: 'usera@example.com', email_verified: true },
    payload: { ownerUid: 'user-b', status: 'Confirmed' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 9,
    name: 'State shortcutting creating order directly as Delivered rejected',
    operation: 'create',
    path: '/orders/AA-1100',
    auth: { uid: 'user-a', email: 'usera@example.com', email_verified: true },
    payload: { ownerUid: 'user-a', status: 'Delivered' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 10,
    name: 'Client-forged createdAt timestamp rejected on order create',
    operation: 'create',
    path: '/orders/AA-1101',
    auth: { uid: 'user-a', email: 'usera@example.com', email_verified: true },
    payload: { ownerUid: 'user-a', status: 'Confirmed', createdAt: '2020-01-01T00:00:00Z' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 11,
    name: 'Orphaned review creation for missing product rejected by Master Gate',
    operation: 'create',
    path: '/products/missing-product/reviews/rev-1',
    auth: { uid: 'user-a', email: 'usera@example.com', email_verified: true },
    payload: { productId: 'missing-product', authorUid: 'user-a' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 12,
    name: 'Self-assigned admin privilege escalation rejected',
    operation: 'create',
    path: '/admins/user-b',
    auth: { uid: 'user-b', email: 'userb@example.com', email_verified: true },
    payload: { uid: 'user-b', email: 'userb@example.com' },
    expected: 'PERMISSION_DENIED',
  },
];
