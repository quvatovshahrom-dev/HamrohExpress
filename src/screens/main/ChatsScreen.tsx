/**
 * ChatsScreen — рӯйхати сӯҳбатҳо.
 * Мувофиқи routes/_app.chats.tsx аз лоиҳаи веб.
 */
import React, { useEffect, useState } from 'react';
import { View, FlatList, TouchableOpacity, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { MessageCircle } from 'lucide-react-native';
import { useLanguage } from '@/i18n/LanguageContext';
import { useAuth } from '@/context/AuthContext';
import { api } from '@/services';
import { Text } from '@/components/ui/Text';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { colors } from '@/navigation/theme';
import type { ChatWithRelations } from '@/types';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { type RootStackParamList } from '@/navigation/routes';

type Navigation = NativeStackNavigationProp<RootStackParamList>;

export function ChatsScreen() {
  const navigation = useNavigation<Navigation>();
  const { t } = useLanguage();
  const { profile, isGuest } = useAuth();
  const [chats, setChats] = useState<ChatWithRelations[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!profile) return;
    api.chat
      .listMyChats(profile.id)
      .then(setChats)
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [profile]);

  if (isGuest) {
    return (
      <View className="flex-1 items-center justify-center bg-background px-8">
        <MessageCircle size={48} color={colors.mutedForeground} style={{ marginBottom: 16 }} />
        <Text variant="muted" className="mb-4 text-center">
          {t('guestCtaChats')}
        </Text>
        <Button onPress={() => navigation.navigate('Auth' as any)} variant="outline">
          {t('signUpNow')}
        </Button>
      </View>
    );
  }

  const formatTime = (dateStr: string) => {
    const d = new Date(dateStr);
    return `${d.getHours().toString().padStart(2, '0')}:${d.getMinutes().toString().padStart(2, '0')}`;
  };

  return (
    <View className="flex-1 bg-background px-4 py-3">
      <Text variant="h2" className="mb-4">{t('chats')}</Text>
      {loading ? (
        <Text variant="muted" className="text-center mt-12">{t('loading')}</Text>
      ) : !chats.length ? (
        <View className="mt-12 items-center">
          <Text variant="muted">{t('noChats')}</Text>
        </View>
      ) : (
        <FlatList
          data={chats}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TouchableOpacity
              onPress={() => navigation.navigate('ChatThread', { id: item.id })}
              className="mb-2"
            >
              <Card className="flex-row items-center p-3">
                {/* Avatar */}
                <View className="mr-3 h-12 w-12 items-center justify-center rounded-full bg-secondary">
                  {item.other_profile?.avatar_url ? (
                    <Image
                      source={{ uri: item.other_profile.avatar_url }}
                      className="h-full w-full rounded-full"
                    />
                  ) : (
                    <Text variant="h3" className="text-primary-foreground">
                      {(item.other_profile?.full_name || '?')[0]}
                    </Text>
                  )}
                </View>

                {/* Content */}
                <View className="flex-1">
                  <View className="flex-row items-center justify-between">
                    <Text variant="body" className="font-semibold" numberOfLines={1}>
                      {item.type === 'owner_admin'
                        ? t('adminChat')
                        : item.store?.name || item.other_profile?.full_name || 'Chat'}
                    </Text>
                    {item.last_message_at && (
                      <Text variant="small">{formatTime(item.last_message_at)}</Text>
                    )}
                  </View>
                  <Text variant="small" className="mt-0.5 text-muted-foreground" numberOfLines={1}>
                    {item.last_message_preview || t('startChat')}
                  </Text>
                </View>

                {/* Unread badge */}
                {item.unread_count && item.unread_count > 0 ? (
                  <View className="ml-2 h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1.5">
                    <Text variant="small" className="text-primary-foreground font-bold">
                      {item.unread_count}
                    </Text>
                  </View>
                ) : null}
              </Card>
            </TouchableOpacity>
          )}
        />
      )}
    </View>
  );
}
