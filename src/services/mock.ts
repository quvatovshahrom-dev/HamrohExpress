/**
 * ============================================================================
 *  MOCK IMPLEMENTATION — барои development бе backend
 * ============================================================================
 *
 *  Ин файл тамоми BackendServices interface-ро бо mock data пур мекунад.
 *
 *  ⚠️ Ҳангоми муҳоҷират ба Supabase, ин файлро бо src/services/supabase.ts
 *     иваз мекунем. Ҳеҷ экран/компонент тағйир нахоҳад ёфт.
 *
 *  Барои тағйири implementation, танҳо дар src/services/index.ts
 *  `mockBackend`-ро бо supabaseBackend иваз кунед.
 * ============================================================================
 */
import 'react-native-gesture-handler'; // optional: gesture handler init
import type { BackendServices } from './types';
import {
  MOCK_IDS,
  mockAdmin,
  mockUser,
  mockStores,
  mockProducts,
  mockCategories,
  mockChats,
  mockMessages,
  mockNotifications,
  mockComments,
  NOT_IMPLEMENTED,
} from '@/data/mock';
import type {
  Profile,
  Product,
  ProductWithRelations,
  Store,
  CategoryRow,
  Chat,
  Message,
  AppNotification,
  Comment,
  AppRole,
} from '@/types';

// Helper: simulation of network latency
const delay = (ms = 300) => new Promise((r) => setTimeout(r, ms));

// In-memory stores (for stateful mock operations during dev)
let currentSession: { profile: Profile; role: AppRole } | null = null;
const favorites = new Set<string>(); // productId keys for current user

// ─────────────────────────────────────────────────────────────────────────────
// Auth
// ─────────────────────────────────────────────────────────────────────────────
const mockAuth: BackendServices['auth'] = {
  async signInWithPhone(phone: string, _password: string) {
    await delay();
    // Дар mock, ҳар як phone+password бомуваффақият ворид мешавад.
    // Бо рақами admin (`935011425`) — admin profile bar gaarda.
    const isAdmin = phone.replace(/\D/g, '').endsWith('935011425');
    currentSession = {
      profile: isAdmin ? mockAdmin : { ...mockUser, username: phone.slice(-6) },
      role: isAdmin ? 'admin' : 'user',
    };
    return currentSession;
  },
  async register({ phone, fullName }) {
    await delay();
    const profile: Profile = {
      ...mockUser,
      id: `user-${Date.now()}`,
      username: phone.slice(-6),
      full_name: fullName,
      phone_verified: true,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    currentSession = { profile, role: 'user' };
    return currentSession;
  },
  async signOut() {
    currentSession = null;
  },
  async getCurrentSession() {
    await delay(100);
    return currentSession;
  },
  async resetPassword() {
    await delay();
  },
  onAuthStateChange() {
    return () => {};
  },
};

// ─────────────────────────────────────────────────────────────────────────────
// Verification (no-op в mock)
// ─────────────────────────────────────────────────────────────────────────────
const mockVerification: BackendServices['verification'] = {
  async sendWhatsAppCode() {
    await delay();
    return { sessionId: `wa-${Date.now()}` };
  },
  async startTelegramSession() {
    await delay();
    return { sessionId: `tg-${Date.now()}` };
  },
  async verifyCode(sessionId, code) {
    await delay();
    // Дар mock, ҳар коди 4-6 рақама тасдиқ мешавад
    if (code.length >= 4) {
      return {
        ok: true,
        session: {
          id: sessionId,
          type: 'mock',
          phone: null,
          code,
          telegram_user_id: null,
          telegram_chat_id: null,
          expires_at: new Date(Date.now() + 600000).toISOString(),
          consumed_at: new Date().toISOString(),
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        },
      };
    }
    return { ok: false };
  },
};

// ─────────────────────────────────────────────────────────────────────────────
// Profile
// ─────────────────────────────────────────────────────────────────────────────
const mockProfile: BackendServices['profile'] = {
  async getProfile(userId) {
    await delay();
    if (userId === MOCK_IDS.admin) return mockAdmin;
    if (userId === MOCK_IDS.user) return mockUser;
    return null;
  },
  async updateProfile(userId, patch) {
    await delay();
    const base = userId === MOCK_IDS.admin ? mockAdmin : mockUser;
    return { ...base, ...patch, updated_at: new Date().toISOString() };
  },
  async requestAccountDeletion() {
    await delay();
  },
  async restoreAccountIfPending() {
    await delay();
    return false;
  },
};

// ─────────────────────────────────────────────────────────────────────────────
// Category
// ─────────────────────────────────────────────────────────────────────────────
const mockCategory: BackendServices['category'] = {
  async list() {
    await delay(150);
    return mockCategories;
  },
};

// ─────────────────────────────────────────────────────────────────────────────
// Store
// ─────────────────────────────────────────────────────────────────────────────
const mockStore: BackendServices['store'] = {
  async listApproved({ search } = {}) {
    await delay();
    let list = mockStores.filter((s) => s.status === 'approved');
    if (search) {
      const q = search.toLowerCase();
      list = list.filter(
        (s) => s.name.toLowerCase().includes(q) || (s.description ?? '').toLowerCase().includes(q),
      );
    }
    return list;
  },
  async getStore(storeId) {
    await delay();
    const store = mockStores.find((s) => s.id === storeId) ?? null;
    if (!store) return null;
    const products_count = mockProducts.filter((p) => p.store_id === storeId).length;
    return { ...store, products_count, visits_30d: Math.floor(Math.random() * 200) };
  },
  async listMyStores(ownerId) {
    await delay();
    return mockStores.filter((s) => s.owner_id === ownerId);
  },
  async createStore({ name, description }) {
    await delay();
    const store: Store = {
      id: `store-${Date.now()}`,
      owner_id: currentSession?.profile.id ?? MOCK_IDS.user,
      name,
      description: description ?? null,
      logo_url: null,
      receipt_url: null,
      status: 'pending',
      archived_at: null,
      deleted_at: null,
      owner_cascade_deleted: false,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    mockStores.push(store);
    return store;
  },
  async updateStore(storeId, patch) {
    await delay();
    const idx = mockStores.findIndex((s) => s.id === storeId);
    if (idx < 0) throw new Error('Store not found');
    mockStores[idx] = { ...mockStores[idx], ...patch, updated_at: new Date().toISOString() };
    return mockStores[idx];
  },
  async archiveStore(storeId) {
    await delay();
    const s = mockStores.find((x) => x.id === storeId);
    if (s) s.archived_at = new Date().toISOString();
  },
  async restoreStore(storeId) {
    await delay();
    const s = mockStores.find((x) => x.id === storeId);
    if (s) s.archived_at = null;
  },
  async adminList() {
    await delay();
    return mockStores;
  },
};

// ─────────────────────────────────────────────────────────────────────────────
// Product
// ─────────────────────────────────────────────────────────────────────────────
function filterProducts(
  list: ProductWithRelations[],
  f: Parameters<BackendServices['product']['listApproved']>[0],
) {
  let out = [...list];
  if (f?.search) {
    const q = f.search.toLowerCase();
    out = out.filter(
      (p) => p.name.toLowerCase().includes(q) || (p.description ?? '').toLowerCase().includes(q),
    );
  }
  if (f?.categoryId) out = out.filter((p) => p.category_id === f.categoryId);
  if (f?.categorySlug) {
    const cat = mockCategories.find((c) => c.slug === f.categorySlug);
    if (cat) out = out.filter((p) => p.category_id === cat.id);
  }
  if (f?.subSlug) out = out.filter((p) => p.subcategory_slug === f.subSlug);
  if (f?.priceMin != null) out = out.filter((p) => p.price >= (f.priceMin as number));
  if (f?.priceMax != null) out = out.filter((p) => p.price <= (f.priceMax as number));
  if (f?.region) out = out.filter((p) => p.location === f.region);
  if (f?.storeId) out = out.filter((p) => p.store_id === f.storeId);
  // sort
  const sort = f?.sort ?? 'new';
  if (sort === 'price_asc') out.sort((a, b) => a.price - b.price);
  else if (sort === 'price_desc') out.sort((a, b) => b.price - a.price);
  else out.sort((a, b) => b.created_at.localeCompare(a.created_at));
  // VIP first
  out.sort((a, b) => {
    const av = a.vip_until && new Date(a.vip_until) > new Date() ? 1 : 0;
    const bv = b.vip_until && new Date(b.vip_until) > new Date() ? 1 : 0;
    return bv - av;
  });
  // pagination
  const offset = f?.offset ?? 0;
  const limit = f?.limit ?? 50;
  return out.slice(offset, offset + limit);
}

const mockProduct: BackendServices['product'] = {
  async listApproved(filter) {
    await delay();
    const approved = mockProducts.filter(
      (p) => p.status === 'approved' && !p.archived_at && !p.deleted_at,
    );
    return filterProducts(approved, filter);
  },
  async getProduct(productId) {
    await delay();
    const p = mockProducts.find((x) => x.id === productId) ?? null;
    return p ? { ...p, is_favorite: favorites.has(p.id) } : null;
  },
  async listMyProducts(ownerId) {
    await delay();
    const storeIds = mockStores.filter((s) => s.owner_id === ownerId).map((s) => s.id);
    return mockProducts.filter((p) => storeIds.includes(p.store_id));
  },
  async listFavoriteProducts(userId) {
    await delay();
    return mockProducts.filter((p) => favorites.has(p.id));
  },
  async createProduct(input) {
    await delay();
    const product: Product = {
      id: `prod-${Date.now()}`,
      store_id: input.storeId,
      name: input.name,
      description: input.description ?? null,
      price: input.price,
      category_id: input.categoryId ?? null,
      subcategory_slug: input.subSlug ?? null,
      location: input.location ?? null,
      condition: input.condition ?? null,
      status: 'pending',
      receipt_url: input.receiptUrl ?? null,
      vip_until: null,
      archived_at: null,
      deleted_at: null,
      owner_cascade_deleted: false,
      telegram_username: input.telegramUsername ?? null,
      whatsapp_number: input.whatsappNumber ?? null,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    return product;
  },
  async updateProduct(productId, patch) {
    await delay();
    const idx = mockProducts.findIndex((p) => p.id === productId);
    if (idx < 0) throw new Error('Product not found');
    mockProducts[idx] = { ...mockProducts[idx], ...patch, updated_at: new Date().toISOString() };
    return mockProducts[idx];
  },
  async archiveProduct(productId) {
    await delay();
    const p = mockProducts.find((x) => x.id === productId);
    if (p) p.archived_at = new Date().toISOString();
  },
  async restoreProduct(productId) {
    await delay();
    const p = mockProducts.find((x) => x.id === productId);
    if (p) p.archived_at = null;
  },
  async countApprovedInStore(storeId) {
    await delay();
    return mockProducts.filter((p) => p.store_id === storeId && p.status === 'approved').length;
  },
  async trackView() {
    await delay(50);
  },
  async trackClick() {
    await delay(50);
  },
};

// ─────────────────────────────────────────────────────────────────────────────
// Favorite
// ─────────────────────────────────────────────────────────────────────────────
const mockFavorite: BackendServices['favorite'] = {
  async list(userId) {
    await delay();
    return Array.from(favorites).map((productId) => ({
      user_id: userId,
      product_id: productId,
      created_at: new Date().toISOString(),
    }));
  },
  async toggle(_userId, productId) {
    await delay(100);
    if (favorites.has(productId)) {
      favorites.delete(productId);
      return false;
    }
    favorites.add(productId);
    return true;
  },
  async isFavorite(_userId, productId) {
    await delay(50);
    return favorites.has(productId);
  },
};

// ─────────────────────────────────────────────────────────────────────────────
// Chat & Message
// ─────────────────────────────────────────────────────────────────────────────
const mockChat: BackendServices['chat'] = {
  async listMyChats(userId) {
    await delay();
    return mockChats
      .filter((c) => c.buyer_id === userId || c.owner_id === userId)
      .map((c) => ({
        ...c,
        other_profile:
          c.buyer_id === userId
            ? { id: c.owner_id!, username: 'admin', full_name: 'Administrator', avatar_url: null }
            : { id: c.buyer_id!, username: 'user', full_name: 'Корбар', avatar_url: null },
        store: c.store_id ? { id: c.store_id, name: 'Мағоза', logo_url: null } : null,
        unread_count: c.buyer_last_read_at === c.last_message_at ? 0 : 1,
      }));
  },
  async getChat(chatId) {
    await delay();
    const c = mockChats.find((x) => x.id === chatId) ?? null;
    return c ? (c as Chat & { other_profile?: unknown; store?: unknown }) as any : null;
  },
  async getOrCreateBuyerSellerChat(_buyerId, storeId) {
    await delay();
    const existing = mockChats.find(
      (c) => c.type === 'buyer_seller' && c.store_id === storeId,
    );
    if (existing) return existing;
    const chat: Chat = {
      id: `chat-${Date.now()}`,
      type: 'buyer_seller',
      buyer_id: _buyerId,
      owner_id: MOCK_IDS.admin,
      store_id: storeId,
      last_message_preview: null,
      last_message_at: null,
      buyer_last_read_at: null,
      owner_last_read_at: null,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    mockChats.push(chat);
    return chat;
  },
  async getOrCreateOwnerAdminChat(ownerId) {
    await delay();
    const existing = mockChats.find(
      (c) => c.type === 'owner_admin' && c.buyer_id === ownerId,
    );
    if (existing) return existing;
    const chat: Chat = {
      id: `chat-${Date.now()}`,
      type: 'owner_admin',
      buyer_id: ownerId,
      owner_id: MOCK_IDS.admin,
      store_id: null,
      last_message_preview: null,
      last_message_at: null,
      buyer_last_read_at: null,
      owner_last_read_at: null,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    mockChats.push(chat);
    return chat;
  },
  async listMessages(chatId) {
    await delay();
    return mockMessages[chatId] ?? [];
  },
  async sendMessage({ chatId, senderId, content, imageUrl, productId }) {
    await delay(100);
    const msg: Message = {
      id: `m-${Date.now()}`,
      chat_id: chatId,
      sender_id: senderId,
      content: content ?? null,
      image_url: imageUrl ?? null,
      is_system: false,
      product_id: productId ?? null,
      created_at: new Date().toISOString(),
    };
    if (!mockMessages[chatId]) mockMessages[chatId] = [];
    mockMessages[chatId].push(msg);
    return msg;
  },
  async markChatRead(chatId, _userId) {
    await delay(50);
    const c = mockChats.find((x) => x.id === chatId);
    if (c) c.buyer_last_read_at = new Date().toISOString();
  },
  async unreadCount(_userId) {
    await delay();
    return mockChats.filter((c) => c.buyer_last_read_at !== c.last_message_at).length;
  },
  subscribeToChat(_chatId, _cb) {
    // Дар mock realtime нест. Дар Supabase channel эҷод хоҳем кард.
    return () => {};
  },
};

// ─────────────────────────────────────────────────────────────────────────────
// Comment
// ─────────────────────────────────────────────────────────────────────────────
const mockComment: BackendServices['comment'] = {
  async listByStore(storeId) {
    await delay();
    return mockComments.filter((c) => c.store_id === storeId);
  },
  async add({ storeId, userId, body }) {
    await delay();
    const c: Comment = {
      id: `cm-${Date.now()}`,
      store_id: storeId,
      user_id: userId,
      body,
      created_at: new Date().toISOString(),
    };
    mockComments.push(c);
    return c;
  },
};

// ─────────────────────────────────────────────────────────────────────────────
// Notification
// ─────────────────────────────────────────────────────────────────────────────
const mockNotification: BackendServices['notification'] = {
  async list(userId) {
    await delay();
    return mockNotifications.filter((n) => n.user_id === userId);
  },
  async markAllRead(userId) {
    await delay();
    mockNotifications.forEach((n) => {
      if (n.user_id === userId) n.read = true;
    });
  },
  async markRead(notificationId) {
    await delay(50);
    const n = mockNotifications.find((x) => x.id === notificationId);
    if (n) n.read = true;
  },
  async broadcast() {
    return NOT_IMPLEMENTED('notification.broadcast');
  },
};

// ─────────────────────────────────────────────────────────────────────────────
// Complaint, Recovery, VIP — минимальная mock barои admin
// ─────────────────────────────────────────────────────────────────────────────
const mockComplaint: BackendServices['complaint'] = {
  async create() {
    await delay();
    return {
      id: `cp-${Date.now()}`,
      reporter_id: currentSession?.profile.id ?? '',
      target_type: 'product',
      target_id: '',
      reason: '',
      description: null,
      status: 'open',
      created_at: new Date().toISOString(),
    };
  },
  async adminList() {
    await delay();
    return [];
  },
  async resolve() {
    await delay();
  },
};

const mockRecovery: BackendServices['recovery'] = {
  async createRequest() {
    await delay();
    return {
      id: `rr-${Date.now()}`,
      phone: '',
      username: null,
      code: '',
      status: 'sent',
      created_at: new Date().toISOString(),
    };
  },
  async adminList() {
    await delay();
    return [];
  },
};

const mockVip: BackendServices['vip'] = {
  async createRequest() {
    await delay();
    return {
      id: `vip-${Date.now()}`,
      user_id: currentSession?.profile.id ?? '',
      store_id: '',
      product_id: '',
      product_title: '',
      product_image: null,
      amount: 0,
      plan_days: 30,
      receipt_url: null,
      status: 'pending',
      admin_note: null,
      approved_at: null,
      created_at: new Date().toISOString(),
    };
  },
  async adminList() {
    await delay();
    return [];
  },
  async approve() {
    await delay();
  },
  async reject() {
    await delay();
  },
};

const mockAdminUser: BackendServices['adminUser'] = {
  async listUsers() {
    await delay();
    return [
      {
        ...mockUser,
        phone: '+992900000000',
        role: 'user' as AppRole,
        products_count: mockProducts.filter((p) => p.store_id === MOCK_IDS.store).length,
        stores_count: 1,
      },
    ];
  },
  async setBlocked() {
    await delay();
  },
  async listDeletedAccounts() {
    await delay();
    return [];
  },
};

const mockStorage: BackendServices['storage'] = {
  async upload(_bucket, _filePath, fileName) {
    await delay();
    // Дар mock, URL-и тасвирро месозем
    return { url: `https://picsum.photos/seed/${fileName}/600/600` };
  },
};

// ─────────────────────────────────────────────────────────────────────────────
// Ҳамроҳ — BackendServices object
// ─────────────────────────────────────────────────────────────────────────────
export const mockBackend: BackendServices = {
  auth: mockAuth,
  verification: mockVerification,
  profile: mockProfile,
  category: mockCategory,
  store: mockStore,
  product: mockProduct,
  favorite: mockFavorite,
  chat: mockChat,
  comment: mockComment,
  notification: mockNotification,
  complaint: mockComplaint,
  recovery: mockRecovery,
  vip: mockVip,
  adminUser: mockAdminUser,
  storage: mockStorage,
};
