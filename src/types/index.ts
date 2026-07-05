/**
 * Domain types for Hamroh Express.
 *
 * Ин типҳо мувофиқи schema-и Supabase-и лоиҳаи веб (lovable) ҳастанд.
 * Ҳангоми муҳоҷират ба Supabase-и шахсӣ, ин типҳо бетағйир мемонанд ва
 * танҳо service layer-ро пур мекунем.
 */

// ─────────────────────────────────────────────────────────────────────────────
// Enums (мувофиқи Supabase Enums)
// ─────────────────────────────────────────────────────────────────────────────
export type AppRole = 'admin' | 'user';
export type ChatType = 'buyer_seller' | 'owner_admin';
export type ComplaintTarget = 'product' | 'store' | 'user';
export type ContentStatus = 'pending' | 'approved' | 'rejected' | 'hidden';
export type VipStatus = 'pending' | 'approved' | 'rejected';

export type Lang = 'en' | 'ru' | 'tg';

// ─────────────────────────────────────────────────────────────────────────────
// Profile
// ─────────────────────────────────────────────────────────────────────────────
export interface Profile {
  id: string;
  username: string;
  full_name: string | null;
  avatar_url: string | null;
  is_blocked: boolean;
  phone_verified: boolean;
  notifications_seen_at: string | null;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}

export interface ProfilePrivate {
  user_id: string;
  phone: string;
  updated_at: string;
}

export interface UserRole {
  id: string;
  user_id: string;
  role: AppRole;
}

// ─────────────────────────────────────────────────────────────────────────────
// Category (локальная таксономия + DB row)
// ─────────────────────────────────────────────────────────────────────────────
export interface CategoryRow {
  id: string;
  name_tg: string;
  slug: string;
  icon: string | null;
}

export interface Subcategory {
  slug: string;
  names: { en: string; ru: string; tg: string };
}

export interface Category {
  slug: string;
  icon: string; // номи icon дар lucide
  names: { en: string; ru: string; tg: string };
  subs: Subcategory[];
}

// ─────────────────────────────────────────────────────────────────────────────
// Store
// ─────────────────────────────────────────────────────────────────────────────
export interface Store {
  id: string;
  owner_id: string;
  name: string;
  description: string | null;
  logo_url: string | null;
  receipt_url: string | null;
  status: ContentStatus;
  archived_at: string | null;
  deleted_at: string | null;
  owner_cascade_deleted: boolean;
  created_at: string;
  updated_at: string;
}

export interface StoreWithStats extends Store {
  products_count?: number;
  visits_30d?: number;
}

// ─────────────────────────────────────────────────────────────────────────────
// Product
// ─────────────────────────────────────────────────────────────────────────────
export interface ProductImage {
  id: string;
  product_id: string;
  url: string;
  position: number;
  width: number | null;
  height: number | null;
  lqip: string | null;
}

export interface Product {
  id: string;
  store_id: string;
  name: string;
  description: string | null;
  price: number;
  category_id: string | null;
  subcategory_slug: string | null;
  location: string | null;
  condition: string | null;
  status: ContentStatus;
  receipt_url: string | null;
  vip_until: string | null;
  archived_at: string | null;
  deleted_at: string | null;
  owner_cascade_deleted: boolean;
  telegram_username: string | null;
  whatsapp_number: string | null;
  created_at: string;
  updated_at: string;
}

export interface ProductWithRelations extends Product {
  product_images?: ProductImage[];
  stores?: Pick<Store, 'name' | 'logo_url'> | null;
  is_favorite?: boolean;
  views?: number;
  clicks?: number;
}

// ─────────────────────────────────────────────────────────────────────────────
// Chat & Messages
// ─────────────────────────────────────────────────────────────────────────────
export interface Chat {
  id: string;
  type: ChatType;
  buyer_id: string | null;
  owner_id: string | null;
  store_id: string | null;
  last_message_preview: string | null;
  last_message_at: string | null;
  buyer_last_read_at: string | null;
  owner_last_read_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface ChatWithRelations extends Chat {
  // Иттилооти ҷузъӣ барои намоиш дар рӯйхати чатҳо
  other_profile?: Pick<Profile, 'id' | 'username' | 'full_name' | 'avatar_url'> | null;
  store?: Pick<Store, 'id' | 'name' | 'logo_url'> | null;
  unread_count?: number;
}

export interface Message {
  id: string;
  chat_id: string;
  sender_id: string | null;
  content: string | null;
  image_url: string | null;
  is_system: boolean;
  product_id: string | null;
  created_at: string;
}

// ─────────────────────────────────────────────────────────────────────────────
// Favorites, Comments, Notifications
// ─────────────────────────────────────────────────────────────────────────────
export interface Favorite {
  user_id: string;
  product_id: string;
  created_at: string;
}

export interface Comment {
  id: string;
  store_id: string;
  user_id: string;
  body: string;
  created_at: string;
}

export interface AppNotification {
  id: string;
  user_id: string;
  title: string;
  body: string | null;
  read: boolean;
  created_at: string;
}

export interface Broadcast {
  id: string;
  title: string;
  body: string | null;
  created_at: string;
}

// ─────────────────────────────────────────────────────────────────────────────
// Complaints, Recovery, VIP
// ─────────────────────────────────────────────────────────────────────────────
export interface Complaint {
  id: string;
  reporter_id: string;
  target_type: ComplaintTarget;
  target_id: string;
  reason: string;
  description: string | null;
  status: 'open' | 'resolved';
  created_at: string;
}

export interface RecoveryRequest {
  id: string;
  phone: string;
  username: string | null;
  code: string;
  status: string;
  created_at: string;
}

export interface VipRequest {
  id: string;
  user_id: string;
  store_id: string;
  product_id: string;
  product_title: string;
  product_image: string | null;
  amount: number;
  plan_days: number;
  receipt_url: string | null;
  status: VipStatus;
  admin_note: string | null;
  approved_at: string | null;
  created_at: string;
}

// ─────────────────────────────────────────────────────────────────────────────
// Verification (Telegram / WhatsApp)
// ─────────────────────────────────────────────────────────────────────────────
export interface VerificationSession {
  id: string;
  type: string;
  phone: string | null;
  code: string | null;
  telegram_user_id: number | null;
  telegram_chat_id: number | null;
  expires_at: string;
  consumed_at: string | null;
  created_at: string;
  updated_at: string;
}

// ─────────────────────────────────────────────────────────────────────────────
// Auth session (локалӣ)
// ─────────────────────────────────────────────────────────────────────────────
export interface AuthSession {
  user: { id: string; email?: string } | null;
  profile: Profile | null;
  role: AppRole;
}

// ─────────────────────────────────────────────────────────────────────────────
// Locations
// ─────────────────────────────────────────────────────────────────────────────
export const LOCATIONS = [
  'Душанбе',
  'Бохтар',
  'Ҷ.Балхӣ (Колхозобод)',
  'Қумсангир',
  'Дигар',
] as const;
export type Location = (typeof LOCATIONS)[number];
