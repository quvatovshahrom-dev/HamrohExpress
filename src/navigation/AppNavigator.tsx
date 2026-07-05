/**
 * AppNavigator — навигатсияи асосии барнома.
 *
 * Stack-based navigation бо:
 *   - Splash → Auth / MainTabs
 *   - MainTabs = BottomTabs (Home, Categories, Favorites, Chats, Profile)
 *   - Standalone screens: ProductDetail, StoreDetail, ChatThread, Notifications, Admin
 *
 * Мувофиқи __root.tsx ва _app.tsx аз лоиҳаи веб.
 */
import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'react-native';

import { DarkNavTheme } from '@/navigation/theme';
import { useAuth } from '@/context/AuthContext';
import { BottomTabs } from './BottomTabs';

// ─── Placeholder screens — ҳанӯз холӣ, дар Қадами 6 пур мешаванд ─────────
import { SplashScreen } from '@/screens/SplashScreen';
import { AuthScreen } from '@/screens/auth/AuthScreen';
import { BlockedScreen } from '@/screens/auth/BlockedScreen';
import { ResetPasswordScreen } from '@/screens/auth/ResetPasswordScreen';
import { ProductDetailScreen } from '@/screens/product/ProductDetailScreen';
import { ProductNewScreen } from '@/screens/product/ProductNewScreen';
import { StoreDetailScreen } from '@/screens/store/StoreDetailScreen';
import { StoreNewScreen } from '@/screens/store/StoreNewScreen';
import { ChatThreadScreen } from '@/screens/chat/ChatThreadScreen';
import { NotificationsScreen } from '@/screens/main/NotificationsScreen';
import { AdminScreen } from '@/screens/admin/AdminScreen';

const Stack = createNativeStackNavigator();

export function AppNavigator() {
  const { profile, loading, isBlocked: _ib } = useAuth();
  const [showSplash, setShowSplash] = useState(true);

  // Minimum splash display time (1200ms мувофиқи SplashGate-и веб)
  useEffect(() => {
    const timer = setTimeout(() => setShowSplash(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  // Ҳолатиblocked
  const isBlocked = profile?.is_blocked ?? false;

  // Loading ё Splash
  if (loading || showSplash) {
    return <SplashScreen />;
  }

  return (
    <NavigationContainer theme={DarkNavTheme}>
      <StatusBar barStyle="light-content" backgroundColor="#09203E" />
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: '#09203E' },
          animation: 'slide_from_right',
        }}
        initialRouteName={
          profile && !isBlocked
            ? 'MainTabs'
            : isBlocked
              ? 'Blocked'
              : 'Auth'
        }
      >
        {/* Auth flow */}
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="Auth" component={AuthScreen} />
        <Stack.Screen name="ResetPassword" component={ResetPasswordScreen} />
        <Stack.Screen name="Blocked" component={BlockedScreen} />

        {/* Main app with bottom tabs */}
        <Stack.Screen name="MainTabs" component={BottomTabs} />

        {/* Standalone screens (no bottom nav) */}
        <Stack.Screen name="Notifications" component={NotificationsScreen} />
        <Stack.Screen name="ProductDetail" component={ProductDetailScreen} />
        <Stack.Screen name="ProductNew" component={ProductNewScreen} />
        <Stack.Screen name="StoreDetail" component={StoreDetailScreen} />
        <Stack.Screen name="StoreNew" component={StoreNewScreen} />
        <Stack.Screen name="ChatThread" component={ChatThreadScreen} />
        <Stack.Screen name="Admin" component={AdminScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
