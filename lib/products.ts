export type ProductCategory = 'jars' | 'gifts' | 'kids' | 'corporate' | 'subscription';

export interface ProductVariant {
  id: string;
  label: string;
  shortLabel: string;
  price: number;
  weight: string;
  badge?: string;
  imageUrl?: string;
}

export interface ProductItem {
  id: string;
  name: string;
  shortName: string;
  subtitle: string;
  category: ProductCategory;
  categoryLabel: string;
  isMainProduct: boolean;
  isSubscription?: boolean;
  isCustomOrder?: boolean;
  customHref?: string;
  sizeBadge?: string;
  price: number;
  maxPrice?: number;
  description: string;
  details: string[];
  variants: ProductVariant[];
  imageUrl: string;
  imagePosition?: string;
  galleryImages?: string[];
  inStock: boolean;
  allowsCustomNote?: boolean;
  customNoteLabel?: string;
  customNotePlaceholder?: string;
}

export interface CategoryMeta {
  id: ProductCategory | 'all';
  label: string;
}

export const PRODUCT_CATEGORIES: CategoryMeta[] = [
  { id: 'all', label: 'All Products' },
  { id: 'jars', label: 'Jars & Combos' },
  { id: 'gifts', label: 'Holiday & Favors' },
  { id: 'kids', label: 'Kids Bottles' },
  { id: 'corporate', label: 'Corporate Glass' },
  { id: 'subscription', label: 'Monthly Club' },
];

export function formatPrice(amount: number): string {
  return Number.isInteger(amount) ? `$${amount.toFixed(0)}` : `$${amount.toFixed(2)}`;
}

export const PRODUCTS: ProductItem[] = [
  // =========================================================================
  // MAIN 5 PRODUCTS (1/2 lb Jar, 1 lb Jar, 3-Jar Combo, Gift Box, Monthly Subscription)
  // =========================================================================
  {
    id: 'SB-JAR-HALF-LB',
    name: 'Raw Wildflower Honey — 1/2 lb',
    shortName: '1/2 lb Jar',
    subtitle: '8 oz (1/2 lb) Glass Jar',
    sizeBadge: '1/2 lb · 8 oz',
    category: 'jars',
    categoryLabel: 'Single Jar',
    isMainProduct: true,
    price: 8.99,
    description:
      'Pure, raw wildflower honey made from neighborhood flowers at Madisonville Apiary in Basking Ridge, NJ. Unheated, unfiltered, and bottled in a convenient 1/2 lb (8 oz) jar.',
    details: [
      '1/2 lb (8 oz) glass jar of pure raw wildflower honey',
      'Raw, unheated, and minimally strained to preserve natural enzymes',
      'Single-apiary harvest from Madisonville Apiary, Basking Ridge, NJ',
      'Great for daily tea, toast, yogurt, and tasting',
    ],
    variants: [
      {
        id: 'half-lb',
        label: '1/2 lb Jar (8 oz)',
        shortLabel: '1/2 lb',
        price: 8.99,
        weight: '8 oz (1/2 lb) net wt',
        imageUrl: '/media/products/beeproduct_0.5lbs.jpeg',
      },
    ],
    imageUrl: '/media/products/beeproduct_0.5lbs.jpeg',
    imagePosition: 'object-[50%_72%]',
    galleryImages: ['/media/products/beeproduct_0.5lbs.jpeg'],
    inStock: true,
  },
  {
    id: 'SB-JAR-ONE-LB',
    name: 'Raw Wildflower Honey — 1 lb',
    shortName: '1 lb Jar',
    subtitle: '16 oz (1 lb) Glass Jar',
    sizeBadge: '1 lb · 16 oz',
    category: 'jars',
    categoryLabel: 'Single Jar',
    isMainProduct: true,
    price: 17.99,
    description:
      'Pure, raw wildflower honey made from neighborhood flowers at Madisonville Apiary in Basking Ridge, NJ. Unheated, unfiltered, and bottled in our full-size 1 lb (16 oz) jar.',
    details: [
      '1 lb (16 oz) glass jar of pure raw wildflower honey',
      'Raw, unheated, and minimally strained to preserve natural enzymes',
      'Single-apiary harvest from Madisonville Apiary, Basking Ridge, NJ',
      'Great for family kitchens, baking, tea, and cheese boards',
    ],
    variants: [
      {
        id: 'one-lb',
        label: '1 lb Jar (16 oz)',
        shortLabel: '1 lb',
        price: 17.99,
        weight: '16 oz (1 lb) net wt',
        imageUrl: '/media/products/beeproduct_1lbs.jpeg',
      },
    ],
    imageUrl: '/media/products/beeproduct_1lbs.jpeg',
    imagePosition: 'object-[50%_72%]',
    galleryImages: ['/media/products/beeproduct_1lbs.jpeg'],
    inStock: true,
  },
  {
    id: 'SB-JAR-COMBO-3',
    name: '3-Jar Honey Combo',
    shortName: '3-Jar Combo',
    subtitle: '3 × 1/2 lb or 3 × 1 lb Bundle',
    category: 'jars',
    categoryLabel: '3-Jar Combo',
    isMainProduct: true,
    price: 24.99,
    maxPrice: 49.99,
    description:
      'Three jars of our raw New Jersey wildflower honey bundled together for family kitchens or sharing with friends and neighbors.',
    details: [
      'Choose 3 × 1/2 lb jars (1.5 lbs total) or 3 × 1 lb jars (3 lbs total)',
      'Save up to $4 compared to buying single jars',
      'Same fresh harvest from Madisonville Apiary, Basking Ridge, NJ',
      'Packed securely for local pickup in Basking Ridge, NJ',
    ],
    variants: [
      {
        id: 'combo-half-lb',
        label: '3 × 1/2 lb Jars (1.5 lbs total)',
        shortLabel: '3 × 1/2 lb',
        price: 24.99,
        weight: '3 × 8 oz (1.5 lbs total)',
        badge: 'Save $2',
        imageUrl: '/media/products/beeproduct_0.5lbs.jpeg',
      },
      {
        id: 'combo-one-lb',
        label: '3 × 1 lb Jars (3 lbs total)',
        shortLabel: '3 × 1 lb',
        price: 49.99,
        weight: '3 × 16 oz (3 lbs total)',
        badge: 'Save $4',
        imageUrl: '/media/products/beeproduct_1lbs.jpeg',
      },
    ],
    imageUrl: '/media/products/beeproduct_0.5lbs.jpeg',
    imagePosition: 'object-[50%_72%]',
    galleryImages: [
      '/media/products/beeproduct_0.5lbs.jpeg',
      '/media/products/beeproduct_1lbs.jpeg',
    ],
    inStock: true,
  },
  {
    id: 'SB-HOLIDAY-BOX',
    name: 'Holiday Special Gift Box',
    shortName: 'Gift Box',
    subtitle: 'Christmas · Thanksgiving · New Year',
    category: 'gifts',
    categoryLabel: 'Gift Box',
    isMainProduct: true,
    price: 32.99,
    maxPrice: 59.99,
    description:
      'Gift-ready seasonal raw wildflower honey dressed with festive ribbon and tags for Christmas, Thanksgiving, or New Year.',
    details: [
      'Seasonal ribbon, greenery or autumn wrap, and holiday tag for Christmas, Thanksgiving, or New Year',
      'Available in 2 × 1 lb Gift Box, 3 × 1/2 lb Holiday 3-Jar Box, or 3 × 1 lb Holiday 3-Jar Box',
      'Includes a complimentary printed holiday gift card',
      'Unpriced gift slip included when preparing for a recipient',
    ],
    variants: [
      {
        id: 'christmas-box',
        label: 'Christmas Edition (2 × 1 lb Gift Box)',
        shortLabel: 'Christmas',
        price: 41.99,
        weight: '2 × 16 oz + gift box & tag',
        imageUrl: '/media/products/beeproduct_holidayedition3.jpeg',
      },
      {
        id: 'thanksgiving-box',
        label: 'Thanksgiving Edition (2 × 1 lb Gift Box)',
        shortLabel: 'Thanksgiving',
        price: 41.99,
        weight: '2 × 16 oz + gift box & tag',
        imageUrl: '/media/products/beeproduct_holidayedition2.jpeg',
      },
      {
        id: 'newyear-box',
        label: 'New Year Edition (2 × 1 lb Gift Box)',
        shortLabel: 'New Year',
        price: 41.99,
        weight: '2 × 16 oz + gift box & tag',
        imageUrl: '/media/products/beeproduct_holidayedition4.jpeg',
      },
      {
        id: 'holiday-trio-half',
        label: 'Holiday 3-Jar Box (3 × 1/2 lb)',
        shortLabel: '3 × 1/2 lb Box',
        price: 32.99,
        weight: '3 × 8 oz + gift box & tags',
        imageUrl: '/media/products/beeproduct_holidayedition1.jpeg',
      },
      {
        id: 'holiday-trio-one',
        label: 'Holiday 3-Jar Box (3 × 1 lb)',
        shortLabel: '3 × 1 lb Box',
        price: 59.99,
        weight: '3 × 16 oz + gift box & tags',
        imageUrl: '/media/products/beeproduct_holidayedition4.jpeg',
      },
    ],
    imageUrl: '/media/products/beeproduct_holidayedition4.jpeg',
    imagePosition: 'object-center',
    galleryImages: [
      '/media/products/beeproduct_holidayedition4.jpeg',
      '/media/products/beeproduct_holidayedition3.jpeg',
      '/media/products/beeproduct_holidayedition2.jpeg',
      '/media/products/beeproduct_holidayedition1.jpeg',
    ],
    inStock: true,
    allowsCustomNote: true,
    customNoteLabel: 'Holiday Gift Card Note (Optional)',
    customNotePlaceholder: 'e.g. Warm holiday wishes from our family to yours!',
  },
  {
    id: 'SB-MONTHLY-SUB',
    name: 'Members Monthly Subscription',
    shortName: 'Monthly Club',
    subtitle: 'Fresh Honey Ready for Pickup Every Month',
    category: 'subscription',
    categoryLabel: 'Monthly Club',
    isMainProduct: true,
    isSubscription: true,
    price: 7.99,
    maxPrice: 29.99,
    description:
      'Never run out of local raw honey. Receive a fresh jar from our latest Madisonville Apiary harvest every month at member pricing. Skip, pause, or cancel anytime.',
    details: [
      'Ready monthly straight from our Basking Ridge bee yard for local pickup',
      'Member savings on every jar plus priority notice on holiday releases',
      'Flexible membership — skip a month, switch sizes, or cancel anytime',
      'Choose 1/2 lb, 1 lb, or 2 × 1 lb family monthly pickups',
    ],
    variants: [
      {
        id: 'sub-half-lb',
        label: '1/2 lb Jar · Monthly',
        shortLabel: '1/2 lb / mo',
        price: 7.99,
        weight: '8 oz monthly local pickup',
        imageUrl: '/media/products/beeproduct_0.5lbs.jpeg',
      },
      {
        id: 'sub-one-lb',
        label: '1 lb Jar · Monthly',
        shortLabel: '1 lb / mo',
        price: 15.99,
        weight: '16 oz monthly local pickup',
        badge: 'Most Popular',
        imageUrl: '/media/products/beeproduct_1lbs.jpeg',
      },
      {
        id: 'sub-family',
        label: '2 × 1 lb Family Plan · Monthly',
        shortLabel: '2 × 1 lb / mo',
        price: 29.99,
        weight: '2 × 16 oz monthly local pickup',
        imageUrl: '/media/products/beeproduct_completeproducts.jpeg',
      },
    ],
    imageUrl: '/media/products/beeproduct_completeproducts.jpeg',
    imagePosition: 'object-[50%_52%]',
    galleryImages: [
      '/media/products/beeproduct_completeproducts.jpeg',
      '/media/products/beeproduct_1lbs.jpeg',
      '/media/products/beeproduct_0.5lbs.jpeg',
    ],
    inStock: true,
  },

  // =========================================================================
  // SPECIALTY, FAMILY & CORPORATE LINEUP
  // =========================================================================
  {
    id: 'SB-FAVOR-GIFTS',
    name: 'Favor Gifts (Wedding / Party / Events)',
    shortName: 'Favor Gifts',
    subtitle: 'Custom-Tagged 1/2 lb & 1 lb Honey Favor Jars · Any Quantity',
    category: 'gifts',
    categoryLabel: 'Event Favors',
    isMainProduct: false,
    isCustomOrder: true,
    customHref: '/favors',
    price: 8.99,
    maxPrice: 17.99,
    description:
      'Glass honey favor jars filled with our raw wildflower honey and finished with wooden dippers, twine, and personalized tags for weddings, showers, parties, and celebrations.',
    details: [
      'Choose 1/2 lb ($8.99/jar) or 1 lb ($17.99/jar) glass favor jars',
      'Includes twine tie, wooden dipper, and personalized event tags',
      'Order any custom quantity your guest list requires — no fixed bulk pack',
      'Prepared fresh to order for local pickup at Madisonville Apiary, Basking Ridge, NJ',
    ],
    variants: [
      {
        id: 'favor-half-lb',
        label: '1/2 lb Personalized Favor Jar (8 oz)',
        shortLabel: '1/2 lb (8 oz)',
        price: 8.99,
        weight: '8 oz (1/2 lb) per custom favor jar',
        imageUrl: '/media/products/beeproduct_favorgifting.jpeg',
      },
      {
        id: 'favor-one-lb',
        label: '1 lb Personalized Favor Jar (16 oz)',
        shortLabel: '1 lb (16 oz)',
        price: 17.99,
        weight: '16 oz (1 lb) per custom favor jar',
        imageUrl: '/media/products/beeproduct_favorgifting.jpeg',
      },
    ],
    imageUrl: '/media/products/beeproduct_favorgifting.jpeg',
    imagePosition: 'object-center',
    galleryImages: [
      '/media/products/beeproduct_favorgifting.jpeg',
      '/media/products/beeproduct_completeproducts.jpeg',
    ],
    inStock: true,
    allowsCustomNote: true,
    customNoteLabel: 'Custom Favor Tag Text (Names & Date)',
    customNotePlaceholder: 'e.g. Sweetest Thank You · Maya & Daniel · June 14',
  },
  {
    id: 'SB-KIDS-BOTTLE',
    name: 'Kids Honey Bottles',
    shortName: 'Kids Bottles',
    subtitle: 'Easy-Squeeze Honey Bear Bottles for Kids',
    category: 'kids',
    categoryLabel: 'Kids',
    isMainProduct: false,
    price: 8.99,
    maxPrice: 16.99,
    description:
      'The exact same raw Singing Bee wildflower honey in a kid-friendly honey bear flip-cap squeeze bottle—easy to drizzle on pancakes, oatmeal, yogurt, and fruit.',
    details: [
      'Lightweight, shatter-resistant honey bear squeeze bottle with clean flip cap',
      '100% pure raw wildflower honey — zero added sugar or syrups',
      'Easy for kids and families at the breakfast table',
      'Note: Do not feed raw honey to infants under 1 year of age',
    ],
    variants: [
      {
        id: 'kids-single',
        label: 'Single Kids Bear Bottle (8 oz)',
        shortLabel: '1 Bottle',
        price: 8.99,
        weight: '8 oz squeeze bear bottle',
      },
      {
        id: 'kids-2pack',
        label: 'Kids 2-Pack (2 × 8 oz)',
        shortLabel: '2-Pack',
        price: 16.99,
        weight: '2 × 8 oz squeeze bear bottles',
        badge: 'Save $1',
      },
    ],
    imageUrl: '/media/products/beeproduct_kids.jpeg',
    imagePosition: 'object-top',
    galleryImages: [
      '/media/products/beeproduct_kids.jpeg',
      '/media/products/beeproduct_allkinds_banner.jpeg',
    ],
    inStock: true,
  },
  {
    id: 'SB-CORPORATE-GLASS',
    name: 'Personalized Corporate Gifting (Glass Bottles & Jars)',
    shortName: 'Corporate Glass',
    subtitle: 'Custom-Labeled 1/2 lb & 1 lb Glass Jars · Any Quantity',
    category: 'corporate',
    categoryLabel: 'Corporate',
    isMainProduct: false,
    isCustomOrder: true,
    customHref: '/corporate',
    price: 8.99,
    maxPrice: 17.99,
    description:
      'Memorable local honey gifts for clients, partners, and teams. Clear glass bottles or jars filled with raw wildflower honey, finished with ribbon, honey dipper, and your company name and message.',
    details: [
      'Choose 1/2 lb ($8.99/jar) or 1 lb ($17.99/jar) clear glass jars or bottles',
      'Custom front label and hanging tag with your company name, logo, and message',
      'Order any custom quantity your team or event requires — no fixed pack minimum',
      'Presentation gift boxing and scheduled local pickup at Basking Ridge, NJ',
    ],
    variants: [
      {
        id: 'corp-half-lb',
        label: '1/2 lb Personalized Glass Jar (8 oz)',
        shortLabel: '1/2 lb (8 oz)',
        price: 8.99,
        weight: '8 oz (1/2 lb) per custom glass jar',
        imageUrl: '/media/products/beeproduct_corporategifting.jpeg',
      },
      {
        id: 'corp-one-lb',
        label: '1 lb Personalized Glass Jar (16 oz)',
        shortLabel: '1 lb (16 oz)',
        price: 17.99,
        weight: '16 oz (1 lb) per custom glass jar',
        imageUrl: '/media/products/beeproduct_corporategifting.jpeg',
      },
    ],
    imageUrl: '/media/products/beeproduct_corporategifting.jpeg',
    imagePosition: 'object-[50%_52%]',
    galleryImages: [
      '/media/products/beeproduct_corporategifting.jpeg',
      '/media/products/beeproduct_completeproducts.jpeg',
    ],
    inStock: true,
    allowsCustomNote: true,
    customNoteLabel: 'Company Name & Custom Label Message',
    customNotePlaceholder: 'e.g. Thank you for a great year — Acme Studio',
  },
];

export const MAIN_PRODUCTS: ProductItem[] = PRODUCTS.filter((p) => p.isMainProduct);
export const SPECIALTY_PRODUCTS: ProductItem[] = PRODUCTS.filter((p) => !p.isMainProduct);

export function getProductById(id: string): ProductItem | undefined {
  return PRODUCTS.find((p) => p.id === id);
}

export function getRelatedProducts(product: ProductItem, limit: number = 3): ProductItem[] {
  return PRODUCTS.filter((p) => p.id !== product.id).slice(0, limit);
}
