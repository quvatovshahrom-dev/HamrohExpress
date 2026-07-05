/**
 * BlockedScreen — экрани "ҳисоби шумо баста шудааст".
 * Мувофиқи routes/blocked.tsx аз лоиҳаи веб.
 */
import React from 'react';
import { View, Alert } from 'react-native';
import { ShieldOff } from 'lucide-react-native';
import { useLanguage } from '@/i18n/LanguageContext';
import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/ui/Button';
import { Text } from '@/components/ui/Text';

export function BlockedScreen() {
  const { t } = useLanguage();
  const { signOut } = useAuth();

  return (
    <View className="flex-1 items-center justify-center bg-background px-8">
      <View className="mb-6 h-24 w-24 items-center justify-center rounded-full bg-destructive/20">
        <ShieldOff size={48} color="#DC2626" />
      </View>
      <Text variant="h2" className="mb-2 text-center">
        {t('blockedTitle')}
      </Text>
      <Text variant="muted" className="mb-8 text-center">
        {t('blockedDesc')}
      </Text>
      <Button onPress={signOut} variant="outline">
        {t('logout')}
      </Button>
    </View>
  );
}
