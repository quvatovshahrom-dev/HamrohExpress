/**
 * ProductCard — карточкаи маҳсулот.
 * Мувофиқи ProductCard.tsx аз лоиҳаи веб.
 *
 * Card бо: тасвир, ном, нарх, статуси VIP.
 */
import React from 'react';
import { View, Image, TouchableOpacity } from 'react-native';
import { useLanguage } from '@/i18n/LanguageContext';
import { Card, CardContent } from '@/components/ui/Card';
import { Text } from '@/components/ui/Text';
import { colors } from '@/navigation/theme';
import type { ProductWithRelations } from '@/types';

interface Props {
  product: ProductWithRelations;
  onPress?: () => void;
}

export function ProductCard({ product, onPress }: Props) {
  const { t } = useLanguage();
  const isVip = product.vip_until && new Date(product.vip_until) > new Date();
  const imageUrl = product.product_images?.[0]?.url;

  return (
    <TouchableOpacity onPress={onPress} className="w-[48%]">
      <Card className="overflow-hidden">
        {/* Image */}
        <View className="relative h-40 bg-muted">
          {imageUrl ? (
            <Image source={{ uri: imageUrl }} className="h-full w-full" resizeMode="cover" />
          ) : (
            <View className="flex-1 items-center justify-center">
              <Text variant="muted">No image</Text>
            </View>
          )}
          {isVip && (
            <View className="absolute left-2 top-2 rounded-md bg-primary px-2 py-0.5">
              <Text variant="small" className="text-primary-foreground font-bold">
                VIP
              </Text>
            </View>
          )}
        </View>

        <CardContent className="p-3">
          <Text variant="body" numberOfLines={2} className="mb-1 font-medium">
            {product.name}
          </Text>
          <Text variant="h3" className="text-primary">
            {product.price.toLocaleString()} {t('somonia')}
          </Text>
          {product.stores && (
            <Text variant="small" className="mt-1 text-muted-foreground" numberOfLines={1}>
              {product.stores.name}
            </Text>
          )}
        </CardContent>
      </Card>
    </TouchableOpacity>
  );
}
