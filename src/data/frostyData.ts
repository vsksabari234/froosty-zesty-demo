export type MenuCategoryId =
  | 'all'
  | 'ice-cream'
  | 'falooda'
  | 'milkshakes'
  | 'mojito'
  | 'fresh-juice'
  | 'golden-fries'
  | 'chicken-specials';

export interface ContactPerson {
  name: string;
  phone: string;
  roleLabel: string;
}

export interface MenuEntry {
  id: string;
  category: Exclude<MenuCategoryId, 'all'>;
  categoryLabel: string;
  name: string;
  description: string;
  pricePlaceholder: string;
  availabilityNote: string;
  image?: string;
  imageAlt?: string;
  imageFit?: 'cover' | 'contain';
  objectPosition?: string;
  surfaceTint: string;
  accentColor: string;
  emblem:
    | 'ice-cream'
    | 'falooda'
    | 'milkshake'
    | 'mojito'
    | 'juice'
    | 'fries'
    | 'chilli-chicken'
    | 'nuggets'
    | 'lollipop';
  badgeNote?: string;
}

export interface ExperienceMoment {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image?: string;
  imageAlt?: string;
  surfaceTint: string;
  accentText: string;
}

export interface OccasionItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
}

export interface GalleryItem {
  id: string;
  image: string;
  alt: string;
  title: string;
  category: string;
  caption: string;
  aspectClass: string;
  fitMode?: 'cover' | 'contain';
  bgClass?: string;
  objectPosition?: string;
}

export const BRAND_LOGO = '/assets/brand/fz_logo.png';
export const BRAND_SIGNAGE = '/assets/brand/signage_banner.png';
export const HERO_SUNDAE_IMAGE = '/src/assets/images/hero_artisan_scoop_1798264283167.jpg';
export const INSTAGRAM_URL = 'https://www.instagram.com/frosty_zesty/';
export const INSTAGRAM_HANDLE = '@frosty_zesty';
export const LOCATION_REFERENCE = 'MPK Complex, Muniyappan Kovil';

export const BUSINESS_CONTACTS: ContactPerson[] = [
  { name: 'Prasanth', phone: '9787230381', roleLabel: 'Orders & Celebrations' },
  { name: 'Sathish', phone: '7598071520', roleLabel: 'Café & Home Delivery' },
  { name: 'Karthik', phone: '8778834895', roleLabel: 'Events & Bulk Orders' },
];

export interface MenuCategoryMeta {
  id: MenuCategoryId;
  label: string;
  thumbnail: string;
}

export interface ScrollIceCreamItem {
  id: string;
  eyebrow: string;
  title: string;
  note: string;
  image: string;
  imageAlt: string;
}

export const SPECIAL_OFFER_BANNER = {
  eyebrow: 'Special Offers & Festive Deals',
  headline: 'Seasonal Combos, Celebration Packs & Bulk Discounts',
  description:
    'From festive specials like our 10% OFF seasonal offer featured on @frosty_zesty to custom birthday, wedding, and college event packages—message us to check today’s live offer.',
  note: 'Offer dates & pricing are editable and confirmed directly on WhatsApp.',
  image: '/assets/brand/poster_christmas_chicken.png',
  imageAlt: 'Frosty Zesty seasonal offer poster showing 10% OFF ice cream, falooda, and chicken specials',
};

export const MENU_CATEGORIES: MenuCategoryMeta[] = [
  {
    id: 'all',
    label: 'All Offerings',
    thumbnail: '/src/assets/images/hero_artisan_scoop_1798264283167.jpg',
  },
  {
    id: 'ice-cream',
    label: 'Ice Cream',
    thumbnail: '/src/assets/images/flavour_strawberry_bliss_1798264286067.jpg',
  },
  {
    id: 'falooda',
    label: 'Falooda',
    thumbnail: '/src/assets/images/menu_falooda_1798266733859.jpg',
  },
  {
    id: 'milkshakes',
    label: 'Milkshakes',
    thumbnail: '/src/assets/images/menu_milkshake_1798266735941.jpg',
  },
  {
    id: 'mojito',
    label: 'Mojito',
    thumbnail: '/src/assets/images/menu_mojito_1798266736403.jpg',
  },
  {
    id: 'fresh-juice',
    label: 'Fresh Juice',
    thumbnail: '/src/assets/images/menu_fresh_juice_1798266735707.jpg',
  },
  {
    id: 'golden-fries',
    label: 'Golden Fries',
    thumbnail: '/src/assets/images/menu_golden_fries_1798266789217.jpg',
  },
  {
    id: 'chicken-specials',
    label: 'Chicken Specials',
    thumbnail: '/src/assets/images/menu_chilli_chicken_1798266790060.jpg',
  },
];

export const ICE_CREAM_SCROLL_ITEMS: ScrollIceCreamItem[] = [
  {
    id: 'scroll-sundae',
    eyebrow: 'Artisan Coupe',
    title: 'Classic Sundae Bowls',
    note: 'Velvety scoops finished with chocolate shavings, fresh cream, and bright berry notes.',
    image: '/src/assets/images/hero_artisan_scoop_1798264283167.jpg',
    imageAlt: 'Close-up artisan ice cream sundae coupe with chocolate shavings and strawberries',
  },
  {
    id: 'scroll-berry',
    eyebrow: 'Swirled Fresh',
    title: 'Strawberry Bliss Scoops',
    note: 'Cool pink scoops rippled with sweet berry swirl for warm sunny afternoons.',
    image: '/src/assets/images/flavour_strawberry_bliss_1798264286067.jpg',
    imageAlt: 'Swirled pink strawberry ice cream bowl',
  },
  {
    id: 'scroll-chocolate',
    eyebrow: 'Rich & Chilled',
    title: 'Chocolate Dessert Bowls',
    note: 'Deep dark chocolate scoops served chilled in fluted café glasses.',
    image: '/src/assets/images/flavour_belgian_chocolate_1798264284110.jpg',
    imageAlt: 'Dark chocolate ice cream scoop in fluted glass',
  },
  {
    id: 'scroll-mango',
    eyebrow: 'Golden Scoop',
    title: 'Mango Cream Bowls',
    note: 'Bright, silky mango cream desserts chilled smooth for fruit lovers.',
    image: '/src/assets/images/flavour_mango_magic_1798264285522.jpg',
    imageAlt: 'Chilled golden mango ice cream dessert in ribbed bowl',
  },
  {
    id: 'scroll-falooda',
    eyebrow: 'Layered Tall',
    title: 'Royal Rose Falooda',
    note: 'Rose milk, basil seeds, vermicelli, nuts, and a chilled vanilla ice cream scoop on top.',
    image: '/src/assets/images/menu_falooda_1798266733859.jpg',
    imageAlt: 'Layered rose falooda glass topped with vanilla scoop and pistachios',
  },
  {
    id: 'scroll-waffle',
    eyebrow: 'Table Favourite',
    title: 'Layered Sundae Glasses',
    note: 'Tall layered sundaes stacked with chocolate sauce, whipped cream, and crunchy toppings.',
    image: '/src/assets/images/collection_sundae_waffle_1798264286507.jpg',
    imageAlt: 'Tall layered sundae glass beside crisp warm waffle',
  },
];

export const MENU_ITEMS: MenuEntry[] = [
  {
    id: 'ice-cream-scoops',
    category: 'ice-cream',
    categoryLabel: 'Ice Cream',
    name: 'Scoops & Sundaes',
    description:
      'Creamy ice cream scoops, layered sundaes, and chilled dessert bowls topped with chocolate sauce and colourful finishes.',
    pricePlaceholder: 'Price on enquiry',
    availabilityNote: 'Confirm flavours at counter',
    image: '/src/assets/images/flavour_strawberry_bliss_1798264286067.jpg',
    imageAlt: 'Swirled pink ice cream scoop with ruby topping in a ceramic bowl',
    surfaceTint: '#F6DCE0',
    accentColor: '#9A2231',
    emblem: 'ice-cream',
    badgeNote: 'Signature Favourite',
  },
  {
    id: 'ice-cream-chocolate-bowl',
    category: 'ice-cream',
    categoryLabel: 'Ice Cream',
    name: 'Chocolate Dessert Bowls',
    description:
      'Rich chocolate scoops served chilled in fluted glasses and shareable dessert bowls for sweet cravings.',
    pricePlaceholder: 'Price on enquiry',
    availabilityNote: 'Ask about toppings & sizes',
    image: '/src/assets/images/flavour_belgian_chocolate_1798264284110.jpg',
    imageAlt: 'Dark chocolate ice cream scoop with chocolate shavings in a fluted glass',
    surfaceTint: '#EDE2D9',
    accentColor: '#2A1A14',
    emblem: 'ice-cream',
  },
  {
    id: 'ice-cream-mango-sundae',
    category: 'ice-cream',
    categoryLabel: 'Ice Cream',
    name: 'Mango Cream Bowls',
    description:
      'Sunny golden mango cream dessert served cold in ribbed glass bowls for effortless afternoon refreshment.',
    pricePlaceholder: 'Price on enquiry',
    availabilityNote: 'Seasonal availability',
    image: '/src/assets/images/flavour_mango_magic_1798264285522.jpg',
    imageAlt: 'Chilled golden mango cream ice cream bowl on café table',
    surfaceTint: '#FDF1CC',
    accentColor: '#7A540E',
    emblem: 'ice-cream',
  },
  {
    id: 'falooda-classic',
    category: 'falooda',
    categoryLabel: 'Falooda',
    name: 'Layered Falooda',
    description:
      'Colourful tall glasses layered with rose milk, basil seeds, silky vermicelli, jelly, nuts, and chilled ice cream on top.',
    pricePlaceholder: 'Price on enquiry',
    availabilityNote: 'Confirm varieties on WhatsApp',
    image: '/src/assets/images/menu_falooda_1798266733859.jpg',
    imageAlt: 'Tall glass of layered pink rose falooda with basil seeds, vermicelli, vanilla ice cream, and pistachios',
    surfaceTint: '#F6DCE0',
    accentColor: '#A0202D',
    emblem: 'falooda',
    badgeNote: 'House Favourite',
  },
  {
    id: 'milkshake-signature',
    category: 'milkshakes',
    categoryLabel: 'Milkshakes',
    name: 'Thick Milkshakes',
    description:
      'Chilled chocolate, strawberry, and café-style milkshakes blended thick and crowned with whipped cream.',
    pricePlaceholder: 'Price on enquiry',
    availabilityNote: 'Confirm flavours on WhatsApp',
    image: '/src/assets/images/menu_milkshake_1798266735941.jpg',
    imageAlt: 'Two tall glasses of rich chocolate and strawberry thick milkshakes topped with whipped cream',
    surfaceTint: '#EDE2D9',
    accentColor: '#6D470F',
    emblem: 'milkshake',
  },
  {
    id: 'mojito-refreshing',
    category: 'mojito',
    categoryLabel: 'Mojito',
    name: 'Chilled Mojito',
    description:
      'Cool mint and lime sparkling refreshers crafted to brighten warm afternoons alongside fries, chicken bites, and desserts.',
    pricePlaceholder: 'Price on enquiry',
    availabilityNote: 'Ask for flavours & sizes',
    image: '/src/assets/images/menu_mojito_1798266736403.jpg',
    imageAlt: 'Refreshing sparkling mint and lime mojito with crushed ice in a tall glass',
    surfaceTint: '#E0F1E9',
    accentColor: '#1E5B43',
    emblem: 'mojito',
    badgeNote: 'Sip Cool',
  },
  {
    id: 'fresh-juice-press',
    category: 'fresh-juice',
    categoryLabel: 'Fresh Juice',
    name: 'Fresh Juice',
    description:
      'Bright fruit juices served cold in tall café glasses. Check today’s fresh seasonal fruit picks directly with the shop.',
    pricePlaceholder: 'Price on enquiry',
    availabilityNote: 'Daily fruit picks vary',
    image: '/src/assets/images/menu_fresh_juice_1798266735707.jpg',
    imageAlt: 'Trio of fresh mango, orange, and watermelon juices in tall glasses on marble table',
    surfaceTint: '#FDF1CC',
    accentColor: '#8B5A12',
    emblem: 'juice',
  },
  {
    id: 'golden-fries-plate',
    category: 'golden-fries',
    categoryLabel: 'Golden Fries',
    name: 'Golden Fries',
    description:
      'Crispy golden fries served warm as the go-to café snack beside cold mojitos, milkshakes, and ice cream scoops.',
    pricePlaceholder: 'Price on enquiry',
    availabilityNote: 'Ask about portion sizes',
    image: '/src/assets/images/menu_golden_fries_1798266789217.jpg',
    imageAlt: 'Crispy golden french fries in a parchment-lined café bowl with red ketchup dip',
    surfaceTint: '#F5E7C6',
    accentColor: '#6F4910',
    emblem: 'fries',
  },
  {
    id: 'chilli-chicken',
    category: 'chicken-specials',
    categoryLabel: 'Chicken Specials',
    name: 'Chilli Chicken',
    description:
      'Glossy spicy chicken bites tossed with spring onions and bell peppers—featured across Frosty Zesty’s café menu.',
    pricePlaceholder: 'Price on enquiry',
    availabilityNote: 'Confirm daily timing',
    image: '/src/assets/images/menu_chilli_chicken_1798266790060.jpg',
    imageAlt: 'Spicy glossy chilli chicken bites garnished with spring onions in dark ceramic bowl',
    surfaceTint: '#F8DFDC',
    accentColor: '#9E212E',
    emblem: 'chilli-chicken',
    badgeNote: 'Hot & Savoury',
  },
  {
    id: 'chicken-nuggets',
    category: 'chicken-specials',
    categoryLabel: 'Chicken Specials',
    name: 'Chicken Nuggets',
    description:
      'Crispy golden bite-sized chicken nuggets great for sharing with friends, college hangouts, and evening snack orders.',
    pricePlaceholder: 'Price on enquiry',
    availabilityNote: 'Ask about pack sizes',
    image: '/src/assets/images/menu_chicken_nuggets_1798266789517.jpg',
    imageAlt: 'Stack of crispy golden chicken nuggets with dipping sauce on stoneware plate',
    surfaceTint: '#F5E4CA',
    accentColor: '#6E3E11',
    emblem: 'nuggets',
  },
  {
    id: 'chicken-lollipop',
    category: 'chicken-specials',
    categoryLabel: 'Chicken Specials',
    name: 'Chicken Lollipop',
    description:
      'Bold savoury glazed chicken lollipop plates listed among Frosty Zesty’s chicken specials for café diners and group orders.',
    pricePlaceholder: 'Price on enquiry',
    availabilityNote: 'Confirm availability',
    image: '/src/assets/images/menu_chicken_lollipop_1798266791289.jpg',
    imageAlt: 'Glazed spicy chicken lollipops with foil tips and dipping sauce on ceramic plate',
    surfaceTint: '#F7DFDF',
    accentColor: '#99202D',
    emblem: 'lollipop',
  },
];

export const EXPERIENCE_MOMENTS: ExperienceMoment[] = [
  {
    id: 'exp-ice-cream',
    title: 'Ice Cream Moments',
    subtitle: 'Scoops, sundaes & dessert bowls',
    description: 'Stop by for chilled scoops stacked with chocolate drizzle, toppings, and a moment to unwind.',
    image: '/src/assets/images/hero_artisan_scoop_1798264283167.jpg',
    imageAlt: 'Close-up artisan ice cream sundae coupe in warm café light',
    surfaceTint: '#F6DCE0',
    accentText: '#9A2231',
  },
  {
    id: 'exp-milkshakes',
    title: 'Friends & Milkshakes',
    subtitle: 'Catch up over thick chilled glasses',
    description: 'A welcoming spot for college friends, evening chats, and sharing chocolate & strawberry shakes around the table.',
    image: '/src/assets/images/menu_milkshake_1798266735941.jpg',
    imageAlt: 'Chocolate and strawberry thick milkshakes served on sunlit café table',
    surfaceTint: '#F2E9DD',
    accentText: '#2A1A14',
  },
  {
    id: 'exp-mojitos',
    title: 'Refreshing Mojitos & Juice',
    subtitle: 'Mint, lime & bright fruit pours',
    description: 'Cool down with chilled mojitos and fresh juices that balance sweet treats and spicy bites.',
    image: '/src/assets/images/menu_mojito_1798266736403.jpg',
    imageAlt: 'Chilled sparkling mint lime mojito in tall frosted glass',
    surfaceTint: '#E0F1E9',
    accentText: '#1E5B43',
  },
  {
    id: 'exp-snacks',
    title: 'Family Treats & Crispy Bites',
    subtitle: 'Golden fries & chicken specials',
    description: 'From crispy golden fries to chilli chicken, nuggets, and lollipop—something savoury for every craving.',
    image: '/src/assets/images/menu_golden_fries_1798266789217.jpg',
    imageAlt: 'Crispy golden fries served with ketchup dip in sunlit café',
    surfaceTint: '#FDF1CC',
    accentText: '#6F4910',
  },
];

export const SPECIAL_OCCASIONS: OccasionItem[] = [
  {
    id: 'birthdays',
    number: '01',
    title: 'Birthday Celebrations',
    subtitle: 'Sweet treats for kids, friends & family',
    description: 'Enquire for ice cream scoops, falooda, milkshakes, and snack platters tailored for your birthday crowd.',
  },
  {
    id: 'weddings',
    number: '02',
    title: 'Weddings',
    subtitle: 'Ice cream & function dessert counters',
    description: 'Function orders highlighted on @frosty_zesty include wedding ice cream service and event beeda arrangements.',
  },
  {
    id: 'family',
    number: '03',
    title: 'Family Get-togethers',
    subtitle: 'Easy orders for home & gatherings',
    description: 'Share chilled desserts, refreshing drinks, golden fries, and chicken specials effortlessly with everyone.',
  },
  {
    id: 'college',
    number: '04',
    title: 'College Events',
    subtitle: 'Group orders & campus celebrations',
    description: 'Plan bulk orders for department functions, farewells, and student celebrations with advance notice.',
  },
  {
    id: 'functions',
    number: '05',
    title: 'Special Functions',
    subtitle: 'Home delivery & custom occasions',
    description: 'Call or message Prasanth, Sathish, or Karthik directly to coordinate timings, quantities, and delivery.',
  },
];

export const INSTAGRAM_GALLERY: GalleryItem[] = [
  {
    id: 'ig-signage',
    image: '/assets/brand/signage_banner.png',
    alt: 'Official Frosty Zesty storefront signage showing Ice Cream, Mojito, Falooda, Milkshake, and Fresh Juice',
    title: 'Frosty Zesty Signage',
    category: 'Café Branding',
    caption: 'Our signature storefront identity showcasing Ice Cream, Mojito, Falooda, Milkshake & Fresh Juice.',
    aspectClass: 'aspect-[16/9]',
    fitMode: 'contain',
    bgClass: 'bg-[#000000]',
  },
  {
    id: 'ig-functions-beeda',
    image: '/assets/brand/poster_functions_beeda.png',
    alt: 'All functions orders accepted poster featuring ice cream and beeda',
    title: 'Ice Cream & Event Orders',
    category: 'Events',
    caption: 'Custom orders for birthdays, weddings, family gatherings & special functions.',
    aspectClass: 'aspect-[16/9]',
    fitMode: 'cover',
    bgClass: 'bg-[#0C0A09]',
    objectPosition: 'center center',
  },
  {
    id: 'ig-falooda',
    image: '/assets/brand/poster_falooda.png',
    alt: 'Frosty Zesty Falooda poster at MPK Complex',
    title: 'Falooda & Cold Treats',
    category: 'Menu Poster',
    caption: 'Welcome to @frosty_zesty — Falooda, Ice Cream, Milkshake, Fresh Juice, Mojito & Golden Fries at MPK Complex.',
    aspectClass: 'aspect-square',
    fitMode: 'contain',
    bgClass: 'bg-[#12161E]',
    objectPosition: 'center center',
  },
  {
    id: 'ig-functions-rain',
    image: '/assets/brand/poster_functions_rain.png',
    alt: 'Frosty Zesty All Functions Orders Accepted poster with contact numbers',
    title: 'All Functions Accepted',
    category: 'Celebrations',
    caption: 'Birthdays, Weddings, Family Get-togethers & All Special Occasions — Home delivery & college orders available.',
    aspectClass: 'aspect-square',
    fitMode: 'cover',
    objectPosition: 'center center',
  },
  {
    id: 'ig-chicken-christmas',
    image: '/assets/brand/poster_christmas_chicken.png',
    alt: 'Frosty Zesty seasonal offer poster highlighting Ice Creams, Falooda, Chilli Chicken, Chicken Nuggets, and Chicken Lollipop',
    title: 'Desserts & Chicken Specials',
    category: 'Seasonal Post',
    caption: 'SIP • SCOOP • SMILE! Ice Creams, Falooda, Chilli Chicken, Chicken Nuggets & Chicken Lollipop.',
    aspectClass: 'aspect-square',
    fitMode: 'cover',
    objectPosition: 'center center',
  },
  {
    id: 'ig-opening-diwali',
    image: '/assets/brand/poster_opening_diwali.png',
    alt: 'Frosty Zesty grand opening and festive greeting poster',
    title: 'Festive Greeting & Launch',
    category: 'Brand Post',
    caption: 'Celebrating sweet beginnings with Ice Cream, Milkshake, Fresh Juice, Mojito & Golden Fries.',
    aspectClass: 'aspect-square',
    fitMode: 'cover',
    objectPosition: 'center center',
  },
  {
    id: 'ig-beeda-prep',
    image: '/assets/brand/photo_event_beeda.png',
    alt: 'Fresh beeda preparation for a Frosty Zesty event order',
    title: 'Event Preparation',
    category: 'Behind the Scenes',
    caption: 'Hands-on preparation from one of our @frosty_zesty event orders.',
    aspectClass: 'aspect-square',
    fitMode: 'cover',
    objectPosition: 'center 58%',
  },
  {
    id: 'ig-editorial-scoop',
    image: '/src/assets/images/flavour_strawberry_bliss_1798264286067.jpg',
    alt: 'Chilled strawberry ice cream bowl',
    title: 'Sweet Scoop Highlight',
    category: 'Ice Cream',
    caption: 'Creamy pink scoops swirled bright and served chilled.',
    aspectClass: 'aspect-square',
    fitMode: 'cover',
    objectPosition: 'center center',
  },
];
