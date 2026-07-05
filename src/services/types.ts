/**
 * ============================================================================
 *  SERVICE INTERFACES — Backend Abstraction Layer
 * ============================================================================
 *
 *  Ин interface-ҳо тамоми ҳамлаи backend-и барномаро тавсиф мекунанд.
 *
 *  Ҳоло ин interface-ҳоро MOCK implementation пур мекунад (src/services/mock).
 *  Баъди муҳоҷират ба Supabase-и шахсӣ, мо танҳо implementation-и дигар
 *  менависем (src/services/supabase) ва ҳеҷ як экран ё компонентро иваз намекунем.
 *
 *  Принсип: Ҳама экранҳо ТОҚАТ ба ин interface-ҳо доранд, ба Supabase не.
 * ============================================================================
 */
import type {
  Profile,
  Store,
  StoreWithStats,
  Product,
  ProductWithRelations,
  ProductImage,
  Chat,
  ChatWithRelations,
  Message,
  Comment,
  AppNotification,
  Complaint,
  RecoveryRequest,
  VipRequest,
  CategoryRow,
  Favorite,
  VerificationSession,
  AppRole,
  ContentStatus,
} from '@/types';

// ─────────────────────────────────────────────────────────────────────────────
// Auth Service
// ─────────────────────────────────────────────────────────────────────────────
export interface AuthResult {
  profile: Profile;
  role: AppRole;
}

export interface AuthService {
  /** Воридшавӣ бо телефон + парол */
  signInWithPhone(phone: string, password: string): Promise<AuthResult>;
  /** Бақайдгирӣ (баъди verification) */
  register(input: {
    phone: string;
    fullName: string;
    password: string;
    sessionId: string;
    code: string;
  }): Promise<AuthResult>;
  /** Баромадан */
  signOut(): Promise<void>;
  /** Session-и фаъол (дар ҳолати кушодани app) */
  getCurrentSession(): Promise<AuthResult | null>;
  /** Барқарорсозии парол */
  resetPassword(phone: string, newPassword: string): Promise<void>;
  /** Обуна ба тағйироти session (барои realtime эҳтимолӣ) */
  onAuthStateChange(cb: (session: AuthResult | null) => void): () => void;
}

// ─────────────────────────────────────────────────────────────────────────────
// Verification Service (Telegram / WhatsApp)
// ─────────────────────────────────────────────────────────────────────────────
export interface VerificationService {
  /** WhatsApp код фиристодан */
  sendWhatsAppCode(phone: string): Promise<{ sessionId: string }>;
  /** Telegram session эҷод кардан */
  startTelegramSession(phone: string): Promise<{ sessionId: string }>;
  /** Кодро тасдиқ кардан */
  verifyCode(
    sessionId: string,
    code: string,
  ): Promise<{ ok: boolean; session?: VerificationSession }>;
}

// ─────────────────────────────────────────────────────────────────────────────
// Profile Service
// ─────────────────────────────────────────────────────────────────────────────
export interface ProfileService {
  getProfile(userId: string): Promise<Profile | null>;
  updateProfile(
    userId: string,
    patch: Partial<Pick<Profile, 'username' | 'full_name' | 'avatar_url'>>,
  ): Promise<Profile>;
  /** Нест кардани аккаунт (soft delete — 7 рӯз барқароркунӣ) */
  requestAccountDeletion(): Promise<void>;
  /** Барқароркунии аккаунти нестшуда (дар давоми 7 рӯз) */
  restoreAccountIfPending(): Promise<boolean>;
}

// ─────────────────────────────────────────────────────────────────────────────
// Category Service
// ─────────────────────────────────────────────────────────────────────────────
export interface CategoryService {
  list(): Promise<CategoryRow[]>;
}

// ─────────────────────────────────────────────────────────────────────────────
// Store Service
// ─────────────────────────────────────────────────────────────────────────────
export interface StoreListFilter {
  search?: string;
  limit?: number;
}

export interface StoreService {
  listApproved(filter?: StoreListFilter): Promise<Store[]>;
  getStore(storeId: string): Promise<StoreWithStats | null>;
  listMyStores(ownerId: string): Promise<Store[]>;
  createStore(input: {
    name: string;
    description?: string;
    logoUrl?: string | null;
    receiptUrl?: string | null;
  }): Promise<Store>;
  updateStore(
    storeId: string,
    patch: Partial<Pick<Store, 'name' | 'description' | 'logo_url' | 'status'>>,
  ): Promise<Store>;
  archiveStore(storeId: string): Promise<void>;
  restoreStore(storeId: string): Promise<void>;
  /** Тафсилоти админӣ (status-ҳои ғайри approved) */
  adminList(status?: ContentStatus | 'all'): Promise<Store[]>;
}

// ─────────────────────────────────────────────────────────────────────────────
// Product Service
// ─────────────────────────────────────────────────────────────────────────────
export interface ProductListFilter {
  search?: string;
  categoryId?: string | null;
  categorySlug?: string | null;
  subSlug?: string | null;
  priceMin?: number | null;
  priceMax?: number | null;
  region?: string | null;
  sort?: 'new' | 'price_asc' | 'price_desc';
  storeId?: string | null;
  limit?: number;
  offset?: number;
}

export interface ProductService {
  listApproved(filter?: ProductListFilter): Promise<ProductWithRelations[]>;
  getProduct(productId: string): Promise<ProductWithRelations | null>;
  listMyProducts(ownerId: string): Promise<ProductWithRelations[]>;
  listFavoriteProducts(userId: string): Promise<ProductWithRelations[]>;
  createProduct(input: {
    storeId: string;
    name: string;
    description?: string;
    price: number;
    categoryId?: string | null;
    categorySlug?: string | null;
    subSlug?: string | null;
    location?: string | null;
    condition?: string | null;
    images?: ProductImage[];
    receiptUrl?: string | null;
    whatsappNumber?: string | null;
    telegramUsername?: string | null;
  }): Promise<Product>;
  updateProduct(
    productId: string,
    patch: Partial<Product>,
  ): Promise<Product>;
  archiveProduct(productId: string): Promise<void>;
  restoreProduct(productId: string): Promise<void>;
  /** Ҳисоб: маҳсулоти тасдиқшудаи дӯкон (барои free-first-product logic) */
  countApprovedInStore(storeId: string): Promise<number>;
  trackView(productId: string): Promise<void>;
  trackClick(productId: string): Promise<void>;
}

// ─────────────────────────────────────────────────────────────────────────────
// Favorite Service
// ─────────────────────────────────────────────────────────────────────────────
export interface FavoriteService {
  list(userId: string): Promise<Favorite[]>;
  toggle(userId: string, productId: string): Promise<boolean>; // returns isFav
  isFavorite(userId: string, productId: string): Promise<boolean>;
}

// ─────────────────────────────────────────────────────────────────────────────
// Chat & Message Service
// ─────────────────────────────────────────────────────────────────────────────
export interface ChatService {
  listMyChats(userId: string): Promise<ChatWithRelations[]>;
  getChat(chatId: string): Promise<ChatWithRelations | null>;
  /** Чати buyer↔seller; агар набошад, эҷод мекунад */
  getOrCreateBuyerSellerChat(
    buyerId: string,
    storeId: string,
  ): Promise<Chat>;
  /** Чати owner↔admin */
  getOrCreateOwnerAdminChat(ownerId: string): Promise<Chat>;
  listMessages(chatId: string): Promise<Message[]>;
  sendMessage(input: {
    chatId: string;
    senderId: string;
    content?: string | null;
    imageUrl?: string | null;
    productId?: string | null;
  }): Promise<Message>;
  markChatRead(chatId: string, userId: string): Promise<void>;
  unreadCount(userId: string): Promise<number>;
  /** Обуна ба паёмҳои нав (realtime) */
  subscribeToChat(chatId: string, cb: (msg: Message) => void): () => void;
}

// ─────────────────────────────────────────────────────────────────────────────
// Comment Service
// ─────────────────────────────────────────────────────────────────────────────
export interface CommentService {
  listByStore(storeId: string): Promise<Comment[]>;
  add(input: { storeId: string; userId: string; body: string }): Promise<Comment>;
}

// ─────────────────────────────────────────────────────────────────────────────
// Notification Service
// ─────────────────────────────────────────────────────────────────────────────
export interface NotificationService {
  list(userId: string): Promise<AppNotification[]>;
  markAllRead(userId: string): Promise<void>;
  markRead(notificationId: string): Promise<void>;
  /** Барои admin: фиристодани огоҳинома ба ҳама */
  broadcast(title: string, body: string): Promise<void>;
}

// ─────────────────────────────────────────────────────────────────────────────
// Complaint Service
// ─────────────────────────────────────────────────────────────────────────────
export interface ComplaintService {
  create(input: {
    reporterId: string;
    targetType: Complaint['target_type'];
    targetId: string;
    reason: string;
    description?: string | null;
  }): Promise<Complaint>;
  /** Барои admin */
  adminList(status?: 'open' | 'resolved' | 'all'): Promise<Complaint[]>;
  resolve(complaintId: string, action: string): Promise<void>;
}

// ─────────────────────────────────────────────────────────────────────────────
// Recovery Service
// ─────────────────────────────────────────────────────────────────────────────
export interface RecoveryService {
  createRequest(input: {
    phone: string;
    username?: string | null;
    code: string;
  }): Promise<RecoveryRequest>;
  adminList(): Promise<RecoveryRequest[]>;
}

// ─────────────────────────────────────────────────────────────────────────────
// VIP Service
// ─────────────────────────────────────────────────────────────────────────────
export interface VipService {
  createRequest(input: {
    productId: string;
    storeId: string;
    productTitle: string;
    productImage?: string | null;
    amount: number;
    planDays: number;
    receiptUrl?: string | null;
  }): Promise<VipRequest>;
  adminList(): Promise<VipRequest[]>;
  approve(vipRequestId: string, note?: string): Promise<void>;
  reject(vipRequestId: string, note?: string): Promise<void>;
}

// ─────────────────────────────────────────────────────────────────────────────
// Admin Service (маҷмӯи амалиётҳои admin)
// ─────────────────────────────────────────────────────────────────────────────
export interface AdminUserService {
  listUsers(): Promise<
    Array<Profile & { phone: string; role: AppRole; products_count: number; stores_count: number }>
  >;
  setBlocked(userId: string, blocked: boolean): Promise<void>;
  listDeletedAccounts(): Promise<
    Array<{
      id: string;
      username: string;
      full_name: string;
      phone: string;
      avatar_url: string | null;
      deleted_at: string;
      purge_at: string;
      stores_count: number;
      products_count: number;
    }>
  >;
}

// ─────────────────────────────────────────────────────────────────────────────
// Storage Service (file upload)
// ─────────────────────────────────────────────────────────────────────────────
export type StorageBucket =
  | 'avatars'
  | 'store-logos'
  | 'product-images'
  | 'receipts'
  | 'chat-images';

export interface StorageService {
  upload(
    bucket: StorageBucket,
    filePath: string,
    fileName: string,
  ): Promise<{ url: string }>;
}

// ─────────────────────────────────────────────────────────────────────────────
// Ҳама services-ро дар як объект ҷамъ мекунем
// ─────────────────────────────────────────────────────────────────────────────
export interface BackendServices {
  auth: AuthService;
  verification: VerificationService;
  profile: ProfileService;
  category: CategoryService;
  store: StoreService;
  product: ProductService;
  favorite: FavoriteService;
  chat: ChatService;
  comment: CommentService;
  notification: NotificationService;
  complaint: ComplaintService;
  recovery: RecoveryService;
  vip: VipService;
  adminUser: AdminUserService;
  storage: StorageService;
}
