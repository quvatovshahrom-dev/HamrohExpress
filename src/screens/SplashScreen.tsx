/**
 * SplashScreen — экрани аввалии барнома.
 * Мувофиқи SplashScreen.tsx аз лоиҳаи веб.
 *
 * Логотипи Hamroh Express + маълумоти боркунӣ 1.2 сония.
 */
import React from 'react';
import { View, Image, ActivityIndicator } from 'react-native';
import { useLanguage } from '@/i18n/LanguageContext';
import { Text } from '@/components/ui/Text';
import { colors } from '@/navigation/theme';

export function SplashScreen() {
  const { t } = useLanguage();

  return (
    <View className="flex-1 items-center justify-center bg-background">
      {/* Logo placeholder */}
      <View className="mb-4 h-28 w-28 items-center justify-center rounded-3xl bg-card shadow-lg">
        <Text className="text-4xl font-bold text-primary">HE</Text>
      </View>

      <Text variant="h2" className="mb-1">
        {t('appName')}
      </Text>
      <Text variant="muted" className="mb-8">
        {t('tagline')}
      </Text>

      <ActivityIndicator size="small" color={colors.primary} />
    </View>
  );
}
