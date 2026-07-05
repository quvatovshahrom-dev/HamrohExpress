/**
 * Route definitions — ҳама экранҳои барнома.
 *
 * Мувофиқи routes-и лоиҳаи веб (TanStack Router):
 *   - Main tabs: Home, Categories, Favorites, Chats, Profile
 *   - Stack: Product detail/new, Store detail/new, Chat thread, Auth, etc.
 *
 * Ҳама параметрҳо дар `params` муайян шудаанд.
 */
export type RootStackParamList = {
  // Auth flow
  Splash: undefined;
  Auth: undefined;
  ResetPassword: undefined;
  Blocked: undefined;

  // Main app (bottom tabs container)
  MainTabs: undefined;

  // Tab screens
  Home: undefined;
  Categories: undefined;
  Favorites: undefined;
  Chats: undefined;
  Profile: undefined;

  // Standalone screens (no bottom nav)
  Notifications: undefined;

  // Detail screens
  ProductDetail: { id: string };
  ProductNew: { storeId?: string } | undefined;
  StoreDetail: { id: string };
  StoreNew: undefined;
  ChatThread: { id: string };

  // Admin
  Admin: undefined;
};

export type MainTabParamList = {
  HomeTab: undefined;
  CategoriesTab: undefined;
  FavoritesTab: undefined;
  ChatsTab: undefined;
  ProfileTab: undefined;
};

// Ҳосилшудаи кӯтоҳ барои type-safe navigation
export type RouteName = keyof RootStackParamList;
