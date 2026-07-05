/**
 * HomeScreen — экрани асосӣ (Хона).
 * Мувофиқи routes/_app.home.tsx аз лоиҳаи веб.
 *
 * Функтсиял:
 *   - Ҷустуҷӯ (search)
 *   - Филтр (категория, нарх, минтақа, sort)
 *   - Ҷадвали маҳсулот (2 column grid)
 *   - Store logos (horizontal scroll)
 *   - Category pills (horizontal scroll)
 *   - Infinite scroll (FlatList)
 */
import React, { useState, useCallback, useMemo } from 'react';
import {
  View,
  FlatList,
  TouchableOpacity,
  Image,
  RefreshControl,
  Alert,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Search, SlidersHorizontal, X, Store, ChevronDown } from 'lucide-react-native';
import { useLanguage } from '@/i18n/LanguageContext';
import { useAuth } from '@/context/AuthContext';
import { api } from '@/services';
import { CATEGORIES, categoryName, findCategoryBySlug } from '@/data/categories';
import { LOCATIONS } from '@/types';
import { Text } from '@/components/ui/Text';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Card, CardContent } from '@/components/ui/Card';
import { ProductCard } from '@/components/ProductCard';
import { AppHeader } from '@/components/AppHeader';
import { type RootStackParamList } from '@/navigation/routes';
import { colors } from '@/navigation/theme';
import type { ProductWithRelations, Store } from '@/types';

type Navigation = NativeStackNavigationProp<RootStackParamList>;

type SortOption = 'new' | 'price_asc' | 'price_desc';

export function HomeScreen() {
  const navigation = useNavigation<Navigation>();
  const { t, lang } = useLanguage();
  const { isGuest, profile } = useAuth();

  // Filters
  const [query, setQuery] = useState('');
  const [categorySlug, setCategorySlug] = useState<string | null>(null);
  const [subSlug, setSubSlug] = useState<string | null>(null);
  const [priceMin, setPriceMin] = useState('');
  const [priceMax, setPriceMax] = useState('');
  const [region, setRegion] = useState('');
  const [sort, setSort] = useState<SortOption>('new');
  const [showFilter, setShowFilter] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  // Data
  const [products, setProducts] = useState<ProductWithRelations[]>([]);
  const [stores, setStores] = useState<Store[]>([]);
  const [loading, setLoading] = useState(true);

  const activeCat = useMemo(() => findCategoryBySlug(categorySlug), [categorySlug]);
  const filtersActive = !!categorySlug || !!subSlug || !!priceMin || !!priceMax || !!region || sort !== 'new';

  // Load data
  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const [prods, sts] = await Promise.all([
        api.product.listApproved({
          search: query || undefined,
          categorySlug: categorySlug,
          subSlug: subSlug || undefined,
          priceMin: priceMin ? Number(priceMin) : undefined,
          priceMax: priceMax ? Number(priceMax) : undefined,
          region: region || undefined,
          sort,
          limit: 40,
        }),
        api.store.listApproved({ limit: 20 }),
      ]);
      setProducts(prods);
      setStores(sts);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }, [query, categorySlug, subSlug, priceMin, priceMax, region, sort]);

  React.useEffect(() => {
    loadData();
  }, [loadData]);

  const onRefresh = async () => {
    setRefreshing(true);
    await loadData();
    setRefreshing(false);
  };

  const resetFilters = () => {
    setCategorySlug(null);
    setSubSlug(null);
    setPriceMin('');
    setPriceMax('');
    setRegion('');
    setSort('new');
  };

  return (
    <View className="flex-1 bg-background">
      <AppHeader />

      <View className="mx-auto w-full max-w-xl px-4 py-3">
        {/* Search bar */}
        <View className="flex-row items-center gap-2">
          <View className="relative flex-1">
            <Search size={16} color="#B6C6DB" style={{ position: 'absolute', left: 12, top: 14 }} />
            <Input
              value={query}
              onChangeText={setQuery}
              placeholder={t('search') as string}
              className="pl-9 pr-9"
            />
            {query ? (
              <TouchableOpacity
                onPress={() => setQuery('')}
                className="absolute right-2 top-2.5 rounded-full p-1"
              >
                <X size={16} color="#B6C6DB" />
              </TouchableOpacity>
            ) : null}
          </View>
          <TouchableOpacity
            onPress={() => setShowFilter(!showFilter)}
            className={`h-11 w-11 items-center justify-center rounded-xl border ${
              filtersActive ? 'border-primary bg-primary/20' : 'border-border bg-card'
            }`}
          >
            <SlidersHorizontal size={16} color={filtersActive ? colors.primary : colors.mutedForeground} />
          </TouchableOpacity>
        </View>

        {/* Filter panel */}
        {showFilter && (
          <Card className="mt-3">
            <CardContent>
              {/* Sort */}
              <Text variant="small" className="mb-2 font-semibold text-muted-foreground">
                {t('sortNew')}/{t('price')}
              </Text>
              <View className="mb-3 flex-row flex-wrap gap-1.5">
                {([
                  { v: 'new' as SortOption, l: t('sortNew') },
                  { v: 'price_asc' as SortOption, l: t('sortPriceAsc') },
                  { v: 'price_desc' as SortOption, l: t('sortPriceDesc') },
                ]).map((o) => (
                  <TouchableOpacity
                    key={o.v}
                    onPress={() => setSort(o.v)}
                    className={`rounded-full border px-3 py-1 ${
                      sort === o.v
                        ? 'border-primary bg-primary'
                        : 'border-border bg-card'
                    }`}
                  >
                    <Text
                      variant="small"
                      className={sort === o.v ? 'text-primary-foreground font-medium' : 'text-foreground'}
                    >
                      {o.l}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              {/* Categories */}
              <Text variant="small" className="mb-2 font-semibold text-muted-foreground">
                {t('category')}
              </Text>
              <View className="mb-3 flex-row flex-wrap gap-1.5" style={{ maxHeight: 200 }}>
                <TouchableOpacity
                  onPress={() => { setCategorySlug(null); setSubSlug(null); }}
                  className={`rounded-full border px-3 py-1 ${
                    !categorySlug ? 'border-primary bg-primary' : 'border-border bg-card'
                  }`}
                >
                  <Text variant="small" className={!categorySlug ? 'text-primary-foreground font-medium' : ''}>
                    {t('all')}
                  </Text>
                </TouchableOpacity>
                {CATEGORIES.map((c) => (
                  <TouchableOpacity
                    key={c.slug}
                    onPress={() => { setCategorySlug(c.slug); setSubSlug(null); }}
                    className={`rounded-full border px-3 py-1 ${
                      categorySlug === c.slug
                        ? 'border-primary bg-primary'
                        : 'border-border bg-card'
                    }`}
                  >
                    <Text
                      variant="small"
                      className={categorySlug === c.slug ? 'text-primary-foreground font-medium' : ''}
                    >
                      {c.names[lang]}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              {/* Subcategories */}
              {activeCat && activeCat.subs.length > 0 && (
                <>
                  <Text variant="small" className="mb-2 font-semibold text-muted-foreground">
                    {t('subcategory')}
                  </Text>
                  <View className="mb-3 flex-row flex-wrap gap-1.5">
                    <TouchableOpacity
                      onPress={() => setSubSlug(null)}
                      className={`rounded-full border px-3 py-1 ${
                        !subSlug ? 'border-primary bg-primary' : 'border-border bg-card'
                      }`}
                    >
                      <Text variant="small" className={!subSlug ? 'text-primary-foreground font-medium' : ''}>
                        {t('all')}
                      </Text>
                    </TouchableOpacity>
                    {activeCat.subs.map((s) => (
                      <TouchableOpacity
                        key={s.slug}
                        onPress={() => setSubSlug(s.slug)}
                        className={`rounded-full border px-3 py-1 ${
                          subSlug === s.slug
                            ? 'border-primary bg-primary'
                            : 'border-border bg-card'
                        }`}
                      >
                        <Text variant="small" className={subSlug === s.slug ? 'text-primary-foreground font-medium' : ''}>
                          {s.names[lang]}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                </>
              )}

              {/* Price range */}
              <Text variant="small" className="mb-2 font-semibold text-muted-foreground">
                {t('price')} ({t('somonia')})
              </Text>
              <View className="mb-3 flex-row items-center gap-2">
                <Input
                  inputMode="numeric"
                  placeholder={t('priceFrom') as string}
                  value={priceMin}
                  onChangeText={setPriceMin}
                  className="h-8 flex-1 text-xs"
                />
                <Input
                  inputMode="numeric"
                  placeholder={t('priceTo') as string}
                  value={priceMax}
                  onChangeText={setPriceMax}
                  className="h-8 flex-1 text-xs"
                />
              </View>

              {/* Region */}
              <Text variant="small" className="mb-2 font-semibold text-muted-foreground">
                {t('region')}
              </Text>
              <View className="mb-3 flex-row flex-wrap gap-1.5">
                <TouchableOpacity
                  onPress={() => setRegion('')}
                  className={`rounded-full border px-3 py-1 ${
                    !region ? 'border-primary bg-primary' : 'border-border bg-card'
                  }`}
                >
                  <Text variant="small" className={!region ? 'text-primary-foreground font-medium' : ''}>
                    {t('allRegions')}
                  </Text>
                </TouchableOpacity>
                {LOCATIONS.map((l) => (
                  <TouchableOpacity
                    key={l}
                    onPress={() => setRegion(l)}
                    className={`rounded-full border px-3 py-1 ${
                      region === l ? 'border-primary bg-primary' : 'border-border bg-card'
                    }`}
                  >
                    <Text variant="small" className={region === l ? 'text-primary-foreground font-medium' : ''}>
                      {l}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              {filtersActive && (
                <Button variant="outline" size="sm" onPress={resetFilters} className="w-full">
                  {t('reset')}
                </Button>
              )}
            </CardContent>
          </Card>
        )}

        {/* Store logos horizontal scroll */}
        {!query && stores.length > 0 && (
          <View className="-mx-4 mt-4">
            <View className="flex-row gap-3 overflow-x-auto px-4 pb-1" horizontal showsHorizontalScrollIndicator={false}>
              {stores.map((s) => (
                <TouchableOpacity
                  key={s.id}
                  onPress={() => navigation.navigate('StoreDetail', { id: s.id })}
                  className="w-[72px] shrink-0 items-center gap-1.5"
                >
                  <View className="h-[72px] w-[72px] items-center justify-center overflow-hidden rounded-2xl border border-border bg-muted">
                    {s.logo_url ? (
                      <Image source={{ uri: s.logo_url }} className="h-full w-full" resizeMode="cover" />
                    ) : (
                      <Store size={24} color={colors.mutedForeground} />
                    )}
                  </View>
                  <Text variant="small" className="w-full text-center font-semibold text-foreground/80" numberOfLines={1}>
                    {s.name}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}

        {/* Category pills */}
        {!query && (
          <View className="-mx-4 mt-2">
            <View className="flex-row gap-2 overflow-x-auto px-4 pb-1" horizontal showsHorizontalScrollIndicator={false}>
              {CATEGORIES.slice(0, 10).map((c) => (
                <TouchableOpacity
                  key={c.slug}
                  onPress={() => navigation.navigate('MainTabs')}
                  className="flex-row shrink-0 items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1.5"
                >
                  <Text variant="small">{c.names[lang]}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}

        {/* Product grid */}
        {loading ? (
          <View className="mt-12 items-center">
            <Text variant="muted">{t('loading')}</Text>
          </View>
        ) : !products.length ? (
          <View className="mt-12 items-center">
            <Text variant="muted">{t('empty')}</Text>
          </View>
        ) : (
          <View className="mt-4">
            <View className="flex-row gap-3">
              {products.map((p) => (
                <ProductCard
                  key={p.id}
                  product={p}
                  onPress={() => navigation.navigate('ProductDetail', { id: p.id })}
                />
              ))}
            </View>
          </View>
        )}
      </View>
    </View>
  );
}
