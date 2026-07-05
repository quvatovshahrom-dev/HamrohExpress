/**
 * FavoritesScreen — дӯстдоштаҳои корбар.
 * Мувофиқи routes/_app.favorites.tsx аз лоиҳаи веб.
 */
import React, { useEffect, useState } from 'react';
import { View, FlatList } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useLanguage } from '@/i18n/LanguageContext';
import { useAuth } from '@/context/AuthContext';
import { api } from '@/services';
import { ProductCard } from '@/components/ProductCard';
import { Text } from '@/components/ui/Text';
import { Button } from '@/components/ui/Button';
import type { ProductWithRelations } from '@/types';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { type RootStackParamList } from '@/navigation/routes';

type Navigation = NativeStackNavigationProp<RootStackParamList>;

export function FavoritesScreen() {
  const navigation = useNavigation<Navigation>();
  const { t } = useLanguage();
  const { profile, isGuest } = useAuth();
  const [products, setProducts] = useState<ProductWithRelations[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!profile) return;
    api.favorite
      .list(profile.id)
      .then(async (favs) => {
        const prods: ProductWithRelations[] = [];
        for (const f of favs.slice(0, 40)) {
          const p = await api.product.getProduct(f.product_id);
          if (p) prods.push(p);
        }
        setProducts(prods);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [profile]);

  if (isGuest) {
    return (
      <View className="flex-1 items-center justify-center bg-background px-8">
        <Text variant="muted" className="mb-4 text-center">
          {t('guestCtaProfile')}
        </Text>
        <Button onPress={() => navigation.navigate('Auth' as any)} variant="outline">
          {t('signUpNow')}
        </Button>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-background px-4 py-3">
      <Text variant="h2" className="mb-4">{t('favorites')}</Text>
      {loading ? (
        <Text variant="muted" className="text-center mt-12">{t('loading')}</Text>
      ) : !products.length ? (
        <Text variant="muted" className="text-center mt-12">{t('empty')}</Text>
      ) : (
        <View className="flex-row gap-3">
          {products.map((p) => (
            <ProductCard
              key={p.id}
              product={p}
              onPress={() => navigation.navigate('ProductDetail', { id: p.id })}
            />
          ))}
        </View>
      )}
    </View>
  );
}
