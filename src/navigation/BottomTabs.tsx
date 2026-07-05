/**
 * BottomTabs — 5 табҳои асосӣ: Хона, Категорияҳо, Дӯстдошта, Чатҳо, Профил
 * Мувофиқи BottomNav.tsx аз лоиҳаи веб.
 */
import React, { useEffect, useState } from 'react';
import { View, Text } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  Home,
  Grid3x3,
  Heart,
  MessageCircle,
  User,
} from 'lucide-react-native';
import { useLanguage } from '@/i18n/LanguageContext';
import { useAuth } from '@/context/AuthContext';
import { api } from '@/services';
import { colors } from '@/navigation/theme';
import { cn } from '@/utils/cn';

// Screen imports (сохта хоҳанд шуд дар Қадами 6)
// ➡️ Ҳоло placeholder-ҳои холӣ мебошанд — дар Қадами 6 пур мешаванд
import { HomeScreen } from '@/screens/main/HomeScreen';
import { CategoriesScreen } from '@/screens/main/CategoriesScreen';
import { FavoritesScreen } from '@/screens/main/FavoritesScreen';
import { ChatsScreen } from '@/screens/main/ChatsScreen';
import { ProfileScreen } from '@/screens/main/ProfileScreen';

const Tab = createBottomTabNavigator();

export function BottomTabs() {
  const insets = useSafeAreaInsets();
  const { t } = useLanguage();
  const { profile } = useAuth();
  const [unreadCount, setUnreadCount] = useState(0);

  // unread count аз backend
  useEffect(() => {
    if (!profile) return;
    let mounted = true;
    api.chat.unreadCount(profile.id).then((n) => {
      if (mounted) setUnreadCount(n);
    });
    // poll ҳар 60 сония
    const iv = setInterval(() => {
      api.chat.unreadCount(profile.id).then((n) => {
        if (mounted) setUnreadCount(n);
      });
    }, 60_000);
    return () => {
      mounted = false;
      clearInterval(iv);
    };
  }, [profile]);

  type TabItem = {
    name: string;
    labelKey: any;
    icon: typeof Home;
    component: React.ComponentType<any>;
  };

  const tabs: TabItem[] = [
    { name: 'HomeTab', labelKey: 'home', icon: Home, component: HomeScreen },
    { name: 'CategoriesTab', labelKey: 'categories', icon: Grid3x3, component: CategoriesScreen },
    { name: 'FavoritesTab', labelKey: 'favorites', icon: Heart, component: FavoritesScreen },
    { name: 'ChatsTab', labelKey: 'chats', icon: MessageCircle, component: ChatsScreen },
    { name: 'ProfileTab', labelKey: 'profile', icon: User, component: ProfileScreen },
  ];

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: colors.card,
          borderTopColor: colors.border,
          borderTopWidth: 1,
          paddingTop: 4,
          paddingBottom: insets.bottom + 8,
          height: 70 + insets.bottom,
        },
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.mutedForeground,
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '500',
          marginTop: 2,
        },
      }}
    >
      {tabs.map(({ name, labelKey, icon: Icon, component }) => (
        <Tab.Screen
          key={name}
          name={name}
          component={component}
          options={{
            tabBarLabel: t(labelKey) as string,
            tabBarIcon: ({ color, size, focused }) => (
              <View className="relative">
                <Icon size={focused ? 22 : 20} color={color} />
                {name === 'ChatsTab' && unreadCount > 0 && (
                  <View
                    className={cn(
                      'absolute -right-2 -top-1 min-w-4 rounded-full bg-primary',
                      'items-center justify-center px-1',
                    )}
                  >
                    <Text
                      className="text-primary-foreground"
                      style={{ fontSize: 10, fontWeight: 'bold', lineHeight: 16 }}
                    >
                      {unreadCount > 99 ? '99+' : unreadCount}
                    </Text>
                  </View>
                )}
              </View>
            ),
          }}
        />
      ))}
    </Tab.Navigator>
  );
}
