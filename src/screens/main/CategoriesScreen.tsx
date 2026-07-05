/**
 * CategoriesScreen — рӯйхати категорияҳо.
 * Мувофиқи routes/_app.categories.tsx аз лоиҳаи веб.
 */
import React from 'react';
import { View, FlatList, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import {
  Building2, Car, Smartphone, WashingMachine, Shirt, Baby, Home, Hammer,
  Briefcase, Wrench, UserPlus, PawPrint, Dumbbell, Gift, UtensilsCrossed,
  Sparkles, BookOpen, Tag,
} from 'lucide-react-native';
import { useLanguage } from '@/i18n/LanguageContext';
import { CATEGORIES } from '@/data/categories';
import { Text } from '@/components/ui/Text';
import { Card } from '@/components/ui/Card';
import { StoreCard } from '@/components/StoreCard';
import { api } from '@/services';
import type { Store } from '@/types';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { type RootStackParamList } from '@/navigation/routes';

type Navigation = NativeStackNavigationProp<RootStackParamList>;

// Icon mapping
const ICONS: Record<string, any> = {
  Building2, Car, Smartphone, WashingMachine, Shirt, Baby, Home: Home as any,
  Hammer, Briefcase, Wrench, UserPlus, PawPrint, Dumbbell, Gift,
  UtensilsCrossed, Sparkles, BookOpen, Tag,
};
// Fix Home conflict
ICONS['Home'] = Home;

export function CategoriesScreen() {
  const navigation = useNavigation<Navigation>();
  const { t, lang } = useLanguage();
  const [stores, setStores] = useState<Store[]>([]);
  const [selectedSlug, setSelectedSlug] = React.useState<string | null>(null);

  React.useEffect(() => {
    api.store.listApproved().then(setStores).catch(() => {});
  }, []);

  const filteredStores = selectedSlug
    ? stores // dar realitet: filter by category slug
    : stores;

  return (
    <View className="flex-1 bg-background">
      <View className="px-4 py-3">
        <Text variant="h2">{t('categories')}</Text>
      </View>

      <FlatList
        data={CATEGORIES}
        keyExtractor={(item) => item.slug}
        numColumns={3}
        columnWrapperStyle={{ gap: 12, paddingHorizontal: 16 }}
        contentContainerStyle={{ paddingBottom: 20 }}
        renderItem={({ item }) => {
          const Icon = ICONS[item.icon] || Tag;
          return (
            <TouchableOpacity
              onPress={() => setSelectedSlug(selectedSlug === item.slug ? null : item.slug)}
              className={`mb-3 flex-col items-center gap-2 rounded-2xl border p-3 ${
                selectedSlug === item.slug
                  ? 'border-primary bg-primary/10'
                  : 'border-border bg-card'
              }`}
            >
              <Icon size={24} color={selectedSlug === item.slug ? '#2375C3' : '#F6F7F8'} />
              <Text variant="small" className="text-center font-medium" numberOfLines={2}>
                {item.names[lang]}
              </Text>
            </TouchableOpacity>
          );
        }}
        ListFooterComponent={
          filteredStores.length > 0 ? (
            <View className="mt-4">
              <Text variant="h3" className="mb-3 px-4">{t('stores')}</Text>
              <View className="px-4 gap-3">
                {filteredStores.map((s) => (
                  <StoreCard
                    key={s.id}
                    store={s}
                    onPress={() => navigation.navigate('StoreDetail', { id: s.id })}
                  />
                ))}
              </View>
            </View>
          ) : null
        }
      />
    </View>
  );
}
