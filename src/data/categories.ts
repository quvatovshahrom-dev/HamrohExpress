/**
 * Таксономияи категорияҳо — мувофиқи src/lib/categories.ts аз лоиҳаи веб.
 * Ин маълумоти статикӣ аст ва ба backend вобаста нест.
 *
 * Ҳар категория icon-и мувофиқ дар lucide-react-native дорад.
 */
import type { Category } from '@/types';

export const CATEGORIES: Category[] = [
  {
    slug: 'real-estate',
    icon: 'Building2',
    names: { en: 'Real estate', ru: 'Недвижимость', tg: 'Амволи ғайриманқул' },
    subs: [
      { slug: 'apartments', names: { en: 'Apartments', ru: 'Квартиры', tg: 'Хонаҳо' } },
      { slug: 'houses', names: { en: 'Houses', ru: 'Дома', tg: 'Ҳавлиҳо' } },
      { slug: 'commercial', names: { en: 'Commercial', ru: 'Коммерческая', tg: 'Тиҷоратӣ' } },
      { slug: 'land', names: { en: 'Land', ru: 'Земля', tg: 'Замин' } },
      { slug: 'rentals', names: { en: 'Rentals', ru: 'Аренда', tg: 'Иҷора' } },
      { slug: 'other', names: { en: 'Other', ru: 'Другое', tg: 'Дигар' } },
    ],
  },
  {
    slug: 'transport',
    icon: 'Car',
    names: { en: 'Transport', ru: 'Транспорт', tg: 'Нақлиёт' },
    subs: [
      { slug: 'cars', names: { en: 'Cars', ru: 'Легковые авто', tg: 'Мошинҳо' } },
      { slug: 'trucks', names: { en: 'Trucks & buses', ru: 'Грузовики и автобусы', tg: 'Боркашҳо ва автобусҳо' } },
      { slug: 'motorcycles', names: { en: 'Motorcycles', ru: 'Мотоциклы', tg: 'Мотосиклҳо' } },
      { slug: 'parts', names: { en: 'Parts & accessories', ru: 'Запчасти', tg: 'Эҳтиётқисмҳо' } },
      { slug: 'other', names: { en: 'Other', ru: 'Другое', tg: 'Дигар' } },
    ],
  },
  {
    slug: 'electronics',
    icon: 'Smartphone',
    names: { en: 'Electronics', ru: 'Электроника', tg: 'Электроника' },
    subs: [
      { slug: 'phones', names: { en: 'Phones', ru: 'Телефоны', tg: 'Телефонҳо' } },
      { slug: 'smartphones', names: { en: 'Smartphones', ru: 'Смартфоны', tg: 'Смартфонҳо' } },
      { slug: 'tablets', names: { en: 'Tablets', ru: 'Планшеты', tg: 'Планшетҳо' } },
      { slug: 'computers', names: { en: 'Computers', ru: 'Компьютеры', tg: 'Компютерҳо' } },
      { slug: 'laptops', names: { en: 'Laptops', ru: 'Ноутбуки', tg: 'Ноутбукҳо' } },
      { slug: 'office-tech', names: { en: 'Office tech', ru: 'Оргтехника', tg: 'Техникаи офисӣ' } },
      { slug: 'accessories', names: { en: 'Accessories', ru: 'Аксессуары', tg: 'Аксессуарҳо' } },
      { slug: 'other', names: { en: 'Other', ru: 'Другое', tg: 'Дигар' } },
    ],
  },
  {
    slug: 'appliances',
    icon: 'WashingMachine',
    names: { en: 'Appliances', ru: 'Бытовая техника', tg: 'Техникаи хона' },
    subs: [
      { slug: 'refrigerators', names: { en: 'Refrigerators', ru: 'Холодильники', tg: 'Яхдонҳо' } },
      { slug: 'tvs', names: { en: 'TVs', ru: 'Телевизоры', tg: 'Телевизорҳо' } },
      { slug: 'washing-machines', names: { en: 'Washing machines', ru: 'Стиральные машины', tg: 'Мошинҳои ҷомашӯӣ' } },
      { slug: 'air-conditioners', names: { en: 'Air conditioners', ru: 'Кондиционеры', tg: 'Кондитсионерҳо' } },
      { slug: 'vacuums', names: { en: 'Vacuum cleaners', ru: 'Пылесосы', tg: 'Чангкашакҳо' } },
      { slug: 'other', names: { en: 'Other', ru: 'Другое', tg: 'Дигар' } },
    ],
  },
  {
    slug: 'fashion',
    icon: 'Shirt',
    names: { en: 'Clothing, shoes & accessories', ru: 'Одежда, обувь и аксессуары', tg: 'Либос, пойафзол ва аксессуарҳо' },
    subs: [
      { slug: 'men-clothing', names: { en: "Men's clothing", ru: 'Мужская одежда', tg: 'Либоси мардона' } },
      { slug: 'women-clothing', names: { en: "Women's clothing", ru: 'Женская одежда', tg: 'Либоси занона' } },
      { slug: 'kids-clothing', names: { en: "Kids' clothing", ru: 'Детская одежда', tg: 'Либоси кӯдакона' } },
      { slug: 'men-shoes', names: { en: "Men's shoes", ru: 'Мужская обувь', tg: 'Пойафзоли мардона' } },
      { slug: 'women-shoes', names: { en: "Women's shoes", ru: 'Женская обувь', tg: 'Пойафзоли занона' } },
      { slug: 'kids-shoes', names: { en: "Kids' shoes", ru: 'Детская обувь', tg: 'Пойафзоли кӯдакона' } },
      { slug: 'bags', names: { en: 'Bags', ru: 'Сумки', tg: 'Сумкаҳо' } },
      { slug: 'accessories', names: { en: 'Accessories', ru: 'Аксессуары', tg: 'Аксессуарҳо' } },
      { slug: 'other', names: { en: 'Other', ru: 'Другое', tg: 'Дигар' } },
    ],
  },
  {
    slug: 'kids-world',
    icon: 'Baby',
    names: { en: "Kids' world", ru: 'Детский мир', tg: 'Олами кӯдакон' },
    subs: [
      { slug: 'toys', names: { en: 'Toys', ru: 'Игрушки', tg: 'Бозичаҳо' } },
      { slug: 'kids-clothing', names: { en: "Kids' clothing", ru: 'Детская одежда', tg: 'Либоси кӯдакона' } },
      { slug: 'strollers', names: { en: 'Strollers', ru: 'Коляски', tg: 'Аробачаҳо' } },
      { slug: 'feeding', names: { en: 'Feeding', ru: 'Кормление', tg: 'Ғизодиҳӣ' } },
      { slug: 'school', names: { en: 'School', ru: 'Школа', tg: 'Мактаб' } },
      { slug: 'other', names: { en: 'Other', ru: 'Другое', tg: 'Дигар' } },
    ],
  },
  {
    slug: 'home-garden',
    icon: 'Home',
    names: { en: 'Home & garden', ru: 'Все для дома и сада', tg: 'Ҳама чиз барои хона ва боғ' },
    subs: [
      { slug: 'furniture', names: { en: 'Furniture', ru: 'Мебель', tg: 'Мебел' } },
      { slug: 'decor', names: { en: 'Decor', ru: 'Декор', tg: 'Декор' } },
      { slug: 'kitchenware', names: { en: 'Kitchenware', ru: 'Посуда', tg: 'Асбоби ошхона' } },
      { slug: 'garden', names: { en: 'Garden', ru: 'Сад и огород', tg: 'Боғу полиз' } },
      { slug: 'tools', names: { en: 'Tools', ru: 'Инструменты', tg: 'Асбобҳо' } },
      { slug: 'other', names: { en: 'Other', ru: 'Другое', tg: 'Дигар' } },
    ],
  },
  {
    slug: 'construction',
    icon: 'Hammer',
    names: { en: 'Construction & repair', ru: 'Строительство и ремонт', tg: 'Сохтмон ва таъмир' },
    subs: [
      { slug: 'materials', names: { en: 'Materials', ru: 'Материалы', tg: 'Масолеҳ' } },
      { slug: 'tools', names: { en: 'Tools', ru: 'Инструменты', tg: 'Асбобҳо' } },
      { slug: 'plumbing', names: { en: 'Plumbing', ru: 'Сантехника', tg: 'Сантехника' } },
      { slug: 'electrical', names: { en: 'Electrical', ru: 'Электрика', tg: 'Электрика' } },
      { slug: 'other', names: { en: 'Other', ru: 'Другое', tg: 'Дигар' } },
    ],
  },
  {
    slug: 'business',
    icon: 'Briefcase',
    names: { en: 'For business', ru: 'Все для бизнеса', tg: 'Барои тиҷорат' },
    subs: [
      { slug: 'equipment', names: { en: 'Equipment', ru: 'Оборудование', tg: 'Таҷҳизот' } },
      { slug: 'office', names: { en: 'Office', ru: 'Офис', tg: 'Офис' } },
      { slug: 'ready-business', names: { en: 'Ready business', ru: 'Готовый бизнес', tg: 'Тиҷорати тайёр' } },
      { slug: 'other', names: { en: 'Other', ru: 'Другое', tg: 'Дигар' } },
    ],
  },
  {
    slug: 'services',
    icon: 'Wrench',
    names: { en: 'Services', ru: 'Услуги', tg: 'Хизматрасонӣ' },
    subs: [
      { slug: 'repair', names: { en: 'Repair', ru: 'Ремонт', tg: 'Таъмир' } },
      { slug: 'cleaning', names: { en: 'Cleaning', ru: 'Уборка', tg: 'Тозакунӣ' } },
      { slug: 'transport', names: { en: 'Transport', ru: 'Перевозки', tg: 'Боркашонӣ' } },
      { slug: 'tutoring', names: { en: 'Tutoring', ru: 'Репетиторство', tg: 'Репетиторӣ' } },
      { slug: 'beauty', names: { en: 'Beauty', ru: 'Красота', tg: 'Зебоӣ' } },
      { slug: 'other', names: { en: 'Other', ru: 'Другое', tg: 'Дигар' } },
    ],
  },
  {
    slug: 'jobs',
    icon: 'UserPlus',
    names: { en: 'Jobs', ru: 'Вакансии', tg: 'Ҷойҳои корӣ' },
    subs: [
      { slug: 'full-time', names: { en: 'Full-time', ru: 'Полная занятость', tg: 'Кори доимӣ' } },
      { slug: 'part-time', names: { en: 'Part-time', ru: 'Частичная занятость', tg: 'Кори қисман' } },
      { slug: 'remote', names: { en: 'Remote', ru: 'Удалённая работа', tg: 'Кори дурӣ' } },
      { slug: 'seasonal', names: { en: 'Seasonal', ru: 'Сезонная', tg: 'Мавсимӣ' } },
      { slug: 'other', names: { en: 'Other', ru: 'Другое', tg: 'Дигар' } },
    ],
  },
  {
    slug: 'pets-plants',
    icon: 'PawPrint',
    names: { en: 'Pets & plants', ru: 'Животные и растения', tg: 'Ҳайвонот ва растаниҳо' },
    subs: [
      { slug: 'dogs', names: { en: 'Dogs', ru: 'Собаки', tg: 'Сагҳо' } },
      { slug: 'cats', names: { en: 'Cats', ru: 'Кошки', tg: 'Гурбаҳо' } },
      { slug: 'birds', names: { en: 'Birds', ru: 'Птицы', tg: 'Паррандаҳо' } },
      { slug: 'plants', names: { en: 'Plants', ru: 'Растения', tg: 'Растаниҳо' } },
      { slug: 'feed', names: { en: 'Feed & accessories', ru: 'Корм и аксессуары', tg: 'Хӯрок ва аксессуарҳо' } },
      { slug: 'other', names: { en: 'Other', ru: 'Другое', tg: 'Дигар' } },
    ],
  },
  {
    slug: 'hobby-sport',
    icon: 'Dumbbell',
    names: { en: 'Hobby, sport & leisure', ru: 'Хобби, спорт и отдых', tg: 'Хобби, варзиш ва истироҳат' },
    subs: [
      { slug: 'sports-equipment', names: { en: 'Sports equipment', ru: 'Спортивный инвентарь', tg: 'Таҷҳизоти варзишӣ' } },
      { slug: 'bicycles', names: { en: 'Bicycles', ru: 'Велосипеды', tg: 'Дучархаҳо' } },
      { slug: 'camping', names: { en: 'Camping & tourism', ru: 'Кемпинг и туризм', tg: 'Кемпинг ва сайёҳӣ' } },
      { slug: 'musical', names: { en: 'Musical instruments', ru: 'Музыкальные инструменты', tg: 'Асбобҳои мусиқӣ' } },
      { slug: 'collectibles', names: { en: 'Collectibles', ru: 'Коллекционирование', tg: 'Коллексиякунӣ' } },
      { slug: 'other', names: { en: 'Other', ru: 'Другое', tg: 'Дигар' } },
    ],
  },
  {
    slug: 'gifts-free',
    icon: 'Gift',
    names: { en: 'Gifts & free items', ru: 'Подарки и бесплатные товары', tg: 'Тӯҳфаҳо ва молҳои ройгон' },
    subs: [
      { slug: 'gifts', names: { en: 'Gifts', ru: 'Подарки', tg: 'Тӯҳфаҳо' } },
      { slug: 'free', names: { en: 'Free items', ru: 'Бесплатно', tg: 'Ройгон' } },
      { slug: 'other', names: { en: 'Other', ru: 'Другое', tg: 'Дигар' } },
    ],
  },
  {
    slug: 'food-drinks',
    icon: 'UtensilsCrossed',
    names: { en: 'Food & drinks', ru: 'Продукты питания и напитки', tg: 'Хӯрокворӣ ва нӯшокиҳо' },
    subs: [
      { slug: 'groceries', names: { en: 'Groceries', ru: 'Продукты', tg: 'Маҳсулот' } },
      { slug: 'drinks', names: { en: 'Drinks', ru: 'Напитки', tg: 'Нӯшокиҳо' } },
      { slug: 'sweets', names: { en: 'Sweets', ru: 'Сладости', tg: 'Ширинӣ' } },
      { slug: 'other', names: { en: 'Other', ru: 'Другое', tg: 'Дигар' } },
    ],
  },
  {
    slug: 'beauty-health',
    icon: 'Sparkles',
    names: { en: 'Beauty & health', ru: 'Красота и здоровье', tg: 'Зебоӣ ва саломатӣ' },
    subs: [
      { slug: 'cosmetics', names: { en: 'Cosmetics', ru: 'Косметика', tg: 'Косметика' } },
      { slug: 'perfume', names: { en: 'Perfume', ru: 'Парфюмерия', tg: 'Атриёт' } },
      { slug: 'health', names: { en: 'Health', ru: 'Здоровье', tg: 'Саломатӣ' } },
      { slug: 'medical', names: { en: 'Medical', ru: 'Медтовары', tg: 'Молҳои тиббӣ' } },
      { slug: 'other', names: { en: 'Other', ru: 'Другое', tg: 'Дигар' } },
    ],
  },
  {
    slug: 'education-books',
    icon: 'BookOpen',
    names: { en: 'Education / Books', ru: 'Образование / Книга', tg: 'Таҳсилот / Китобҳо' },
    subs: [
      { slug: 'books', names: { en: 'Books', ru: 'Книги', tg: 'Китобҳо' } },
      { slug: 'courses', names: { en: 'Courses', ru: 'Курсы', tg: 'Курсҳо' } },
      { slug: 'stationery', names: { en: 'Stationery', ru: 'Канцелярия', tg: 'Лавозимоти хаттӣ' } },
      { slug: 'other', names: { en: 'Other', ru: 'Другое', tg: 'Дигар' } },
    ],
  },
];

// ─── Helpers (мувофиқи лоиҳаи веб) ────────────────────────────────────────
const CAT_BY_SLUG: Record<string, Category> = Object.fromEntries(
  CATEGORIES.map((c) => [c.slug, c]),
);

export function findCategoryBySlug(slug?: string | null): Category | undefined {
  if (!slug) return undefined;
  return CAT_BY_SLUG[slug];
}

export function findSubBySlug(
  catSlug?: string | null,
  subSlug?: string | null,
) {
  if (!catSlug || !subSlug) return undefined;
  return CAT_BY_SLUG[catSlug]?.subs.find((s) => s.slug === subSlug);
}

export function categoryName(
  cat: { slug?: string | null; name_tg?: string | null } | null | undefined,
  lang: 'en' | 'ru' | 'tg',
): string {
  if (!cat) return '';
  const entry = cat.slug ? CAT_BY_SLUG[cat.slug] : undefined;
  if (entry) return entry.names[lang];
  return cat.name_tg ?? '';
}

export function subcategoryName(
  catSlug: string | null | undefined,
  subSlug: string | null | undefined,
  lang: 'en' | 'ru' | 'tg',
): string {
  const s = findSubBySlug(catSlug, subSlug);
  if (!s) return '';
  return s.names[lang];
}

// icon-и категория барои lucide (номи component)
export function categoryIcon(slug?: string | null): string {
  if (slug && CAT_BY_SLUG[slug]) return CAT_BY_SLUG[slug].icon;
  return 'Tag';
}
