/**
 * AppHeader — ҳодисаи болоии барнома.
 * Мувофиқи AppHeader.tsx аз лоиҳаи веб.
 */
import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Bell } from 'lucide-react-native';
import { useLanguage } from '@/i18n/LanguageContext';
import { Text } from '@/components/ui/Text';
import { colors } from '@/navigation/theme';

export function AppHeader() {
  const navigation = useNavigation<any>();
  const { t } = useLanguage();

  return (
    <View className="flex-row items-center justify-between px-4 py-3">
      <Text variant="h2" className="text-primary">
        {t('appName')}
      </Text>
      <TouchableOpacity
        onPress={() => navigation.navigate('Notifications' as any)}
        className="relative"
      >
        <Bell size={22} color={colors.foreground} />
      </TouchableOpacity>
    </View>
  );
}
