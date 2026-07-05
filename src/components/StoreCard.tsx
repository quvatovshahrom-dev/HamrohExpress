/**
 * StoreCard — карточкаи дӯкон.
 * Мувофиқи StoreCard.tsx аз лоиҳаи веб.
 */
import React from 'react';
import { View, Image, TouchableOpacity } from 'react-native';
import { Store as StoreIcon } from 'lucide-react-native';
import { Text } from '@/components/ui/Text';
import { Card, CardContent } from '@/components/ui/Card';
import { colors } from '@/navigation/theme';
import type { Store } from '@/types';

interface Props {
  store: Store;
  onPress?: () => void;
}

export function StoreCard({ store, onPress }: Props) {
  return (
    <TouchableOpacity onPress={onPress}>
      <Card className="flex-row overflow-hidden">
        <View className="h-20 w-20 items-center justify-center bg-muted">
          {store.logo_url ? (
            <Image source={{ uri: store.logo_url }} className="h-full w-full" resizeMode="cover" />
          ) : (
            <StoreIcon size={28} color={colors.mutedForeground} />
          )}
        </View>
        <CardContent className="flex-1 justify-center p-3">
          <Text variant="body" className="font-semibold">
            {store.name}
          </Text>
          <Text variant="small" className="mt-0.5 text-muted-foreground" numberOfLines={2}>
            {store.description}
          </Text>
        </CardContent>
      </Card>
    </TouchableOpacity>
  );
}
