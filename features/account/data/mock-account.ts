import type { OrderTimelineStep } from '@/components/shared/order-timeline';
import type { SavedAddress } from '@/features/checkout/schemas';

export type OrderStatus = 'processing' | 'shipped' | 'delivered' | 'cancelled';

export interface AccountOrderItem {
  productId: string;
  variantId: string;
  slug: string;
  nameEn: string;
  nameFa: string;
  variantLabelFa: string;
  priceToman: number;
  quantity: number;
  image: string;
}

export interface AccountOrder {
  id: string;
  dateJalali: string;
  itemCount: number;
  status: OrderStatus;
  statusLabelFa: string;
  totalToman: number;
  trackingCode?: string;
  shippingSummaryFa: string;
  addressSummaryFa: string;
  items: AccountOrderItem[];
  timeline: OrderTimelineStep[];
}

export interface AccountReview {
  id: string;
  productSlug: string;
  productNameEn: string;
  productNameFa: string;
  image: string;
  commentFa: string;
  dateJalali: string;
  status: 'published' | 'pending';
}

export interface AccountNotification {
  id: string;
  titleFa: string;
  dateJalali: string;
  unread: boolean;
}

export interface LoyaltyCoupon {
  code: string;
  descriptionFa: string;
}

export const MOCK_USER_PROFILE = {
  firstName: 'سارا',
  lastName: 'احمدی',
  mobile: '09123456789',
  mobileDisplay: '۰۹۱۲ ۳۴۵ ۶۷۸۹',
  email: 'sara@example.com',
  birthDateJalali: '۱۸ آذر ۱۳۷۲',
  tierLabelFa: 'سطح طلایی',
  tierShortFa: 'عضو طلایی',
  points: 2480,
  nextTierPoints: 3000,
  nextTierNameFa: 'سطح الماس',
  birthdayCoupon: {
    code: 'BDAY15',
    subtitleFa: '۱۵٪ · معتبر تا ۱۰ آذر',
  },
} as const;

export const MOCK_ACCOUNT_ORDERS: AccountOrder[] = [
  {
    id: 'LT-4817',
    dateJalali: '۲۹ آبان ۱۴۰۵',
    itemCount: 2,
    status: 'processing',
    statusLabelFa: 'در حال پردازش',
    totalToman: 6405000,
    shippingSummaryFa: 'آماده‌سازی در انبار تهران · ارسال با تیپاکس',
    addressSummaryFa: 'تهران، سعادت‌آباد، خیابان سرو غربی، پلاک ۱۲، واحد ۴',
    items: [
      {
        productId: 'prd_khamrah_100',
        variantId: 'var_khamrah_100',
        slug: 'khamrah',
        nameEn: 'Khamrah',
        nameFa: 'خمره',
        variantLabelFa: '۱۰۰ میل · ادو پرفیوم',
        priceToman: 3345000,
        quantity: 1,
        image: '/images/products/khamrah-bottle.webp',
      },
      {
        productId: 'prd_yara_100',
        variantId: 'var_yara_100',
        slug: 'yara',
        nameEn: 'Yara',
        nameFa: 'یارا',
        variantLabelFa: '۱۰۰ میل · ادو پرفیوم',
        priceToman: 2950000,
        quantity: 1,
        image: '/images/products/yara-bottle.webp',
      },
    ],
    timeline: [
      {
        id: 'placed',
        titleFa: 'ثبت سفارش',
        subtitleFa: '۲۹ آبان · ۱۱:۱۵',
        status: 'completed',
      },
      {
        id: 'paid',
        titleFa: 'پرداخت موفق · زرین‌پال',
        subtitleFa: '۲۹ آبان · ۱۱:۱۷',
        status: 'completed',
      },
      {
        id: 'packed',
        titleFa: 'آماده‌سازی و بسته‌بندی',
        subtitleFa: 'در حال بسته‌بندی و ثبت کد اصالت',
        status: 'current',
      },
      {
        id: 'shipped',
        titleFa: 'تحویل به تیپاکس',
        subtitleFa: 'به‌زودی',
        status: 'upcoming',
      },
      {
        id: 'delivered',
        titleFa: 'تحویل به گیرنده',
        subtitleFa: 'در انتظار ارسال',
        status: 'upcoming',
      },
    ],
  },
  {
    id: 'LT-4720',
    dateJalali: '۱۲ آبان ۱۴۰۵',
    itemCount: 1,
    status: 'shipped',
    statusLabelFa: 'ارسال شده',
    totalToman: 3465000,
    trackingCode: '7284190355',
    shippingSummaryFa: 'در مسیر شیراز · تحویل تا ۱۵ آبان',
    addressSummaryFa: 'تهران، سعادت‌آباد، خیابان سرو غربی، پلاک ۱۲، واحد ۴',
    items: [
      {
        productId: 'prd_amethyst_100',
        variantId: 'var_amethyst_100',
        slug: 'badee-al-oud-amethyst',
        nameEn: 'Badee Al Oud Amethyst',
        nameFa: 'بدیع العود آمیتیست',
        variantLabelFa: '۱۰۰ میل · ادو پرفیوم',
        priceToman: 3480000,
        quantity: 1,
        image: '/images/products/amethyst-bottle.webp',
      },
    ],
    timeline: [
      {
        id: 'placed',
        titleFa: 'ثبت سفارش',
        subtitleFa: '۱۲ آبان · ۱۰:۲۴',
        status: 'completed',
      },
      {
        id: 'paid',
        titleFa: 'پرداخت موفق · زرین‌پال',
        subtitleFa: '۱۲ آبان · ۱۰:۲۶',
        status: 'completed',
      },
      {
        id: 'packed',
        titleFa: 'آماده‌سازی و بسته‌بندی',
        subtitleFa: '۱۲ آبان · ۱۶:۴۰',
        status: 'completed',
      },
      {
        id: 'shipped',
        titleFa: 'تحویل به تیپاکس',
        subtitleFa: '۱۳ آبان · کد رهگیری ۷۲۸۴۱۹۰۳۵۵',
        status: 'completed',
      },
      {
        id: 'transit',
        titleFa: 'در مسیر شیراز',
        subtitleFa: 'تخمین تحویل: ۱۵ آبان',
        status: 'current',
      },
      {
        id: 'delivered',
        titleFa: 'تحویل به گیرنده',
        subtitleFa: 'در انتظار تحویل',
        status: 'upcoming',
      },
    ],
  },
  {
    id: 'LT-4511',
    dateJalali: '۳ مهر ۱۴۰۵',
    itemCount: 3,
    status: 'delivered',
    statusLabelFa: 'تحویل شده',
    totalToman: 9810000,
    trackingCode: '7198401204',
    shippingSummaryFa: 'تحویل‌شده در ۶ مهر ۱۴۰۵',
    addressSummaryFa: 'تهران، ونک، خیابان ملاصدرا، پلاک ۸۸، طبقه ۳',
    items: [
      {
        productId: 'prd_asad_100',
        variantId: 'var_asad_100',
        slug: 'asad',
        nameEn: 'Asad',
        nameFa: 'اسد',
        variantLabelFa: '۱۰۰ میل · ادو پرفیوم',
        priceToman: 2709000,
        quantity: 1,
        image: '/images/products/asad-bottle.webp',
      },
    ],
    timeline: [
      {
        id: 'placed',
        titleFa: 'ثبت سفارش',
        subtitleFa: '۳ مهر · ۰۹:۱۲',
        status: 'completed',
      },
      {
        id: 'paid',
        titleFa: 'پرداخت موفق · زرین‌پال',
        subtitleFa: '۳ مهر · ۰۹:۱۵',
        status: 'completed',
      },
      {
        id: 'packed',
        titleFa: 'آماده‌سازی و بسته‌بندی',
        subtitleFa: '۳ مهر · ۱۵:۰۰',
        status: 'completed',
      },
      {
        id: 'shipped',
        titleFa: 'تحویل به تیپاکس',
        subtitleFa: '۴ مهر · کد رهگیری ۷۱۹۸۴۰۱۲۰۴',
        status: 'completed',
      },
      {
        id: 'delivered',
        titleFa: 'تحویل به گیرنده',
        subtitleFa: '۶ مهر · تحویل شد',
        status: 'completed',
      },
    ],
  },
  {
    id: 'LT-4402',
    dateJalali: '۲۰ شهریور ۱۴۰۵',
    itemCount: 1,
    status: 'cancelled',
    statusLabelFa: 'لغو شده',
    totalToman: 2950000,
    shippingSummaryFa: 'لغوشده توسط کاربر پیش از ارسال',
    addressSummaryFa: 'تهران، سعادت‌آباد، خیابان سرو غربی، پلاک ۱۲، واحد ۴',
    items: [
      {
        productId: 'prd_yara_100',
        variantId: 'var_yara_100',
        slug: 'yara',
        nameEn: 'Yara',
        nameFa: 'یارا',
        variantLabelFa: '۱۰۰ میل · ادو پرفیوم',
        priceToman: 2950000,
        quantity: 1,
        image: '/images/products/yara-bottle.webp',
      },
    ],
    timeline: [
      {
        id: 'placed',
        titleFa: 'ثبت سفارش',
        subtitleFa: '۲۰ شهریور · ۱۴:۰۵',
        status: 'completed',
      },
      {
        id: 'cancelled',
        titleFa: 'لغو سفارش',
        subtitleFa: '۲۰ شهریور · ۱۴:۳۰',
        status: 'current',
      },
    ],
  },
  {
    id: 'LT-4388',
    dateJalali: '۱ شهریور ۱۴۰۵',
    itemCount: 1,
    status: 'delivered',
    statusLabelFa: 'تحویل شده',
    totalToman: 4650000,
    trackingCode: '7102938471',
    shippingSummaryFa: 'تحویل‌شده در ۳ شهریور ۱۴۰۵',
    addressSummaryFa: 'تهران، سعادت‌آباد، خیابان سرو غربی، پلاک ۱۲، واحد ۴',
    items: [
      {
        productId: 'prd_khamrah_100',
        variantId: 'var_khamrah_gift',
        slug: 'khamrah',
        nameEn: 'Khamrah',
        nameFa: 'ست هدیه خمره',
        variantLabelFa: 'ست هدیه · عطر ۱۰۰ میل + اسپری بدن',
        priceToman: 4650000,
        quantity: 1,
        image: '/images/products/khamrah-bottle.webp',
      },
    ],
    timeline: [
      {
        id: 'placed',
        titleFa: 'ثبت سفارش',
        subtitleFa: '۱ شهریور · ۱۲:۱۰',
        status: 'completed',
      },
      {
        id: 'paid',
        titleFa: 'پرداخت موفق · زرین‌پال',
        subtitleFa: '۱ شهریور · ۱۲:۱۲',
        status: 'completed',
      },
      {
        id: 'delivered',
        titleFa: 'تحویل به گیرنده',
        subtitleFa: '۳ شهریور · تحویل شد',
        status: 'completed',
      },
    ],
  },
];

export const MOCK_SAVED_ADDRESSES: SavedAddress[] = [
  {
    id: 'addr_1',
    title: 'خانه',
    recipientName: 'سارا احمدی',
    mobile: '09123456789',
    province: 'تهران',
    city: 'تهران',
    street: 'سعادت‌آباد، خیابان سرو غربی',
    unit: 'پلاک ۱۲، واحد ۴',
    postalCode: '1998765432',
  },
  {
    id: 'addr_2',
    title: 'محل کار',
    recipientName: 'سارا احمدی',
    mobile: '09123456789',
    province: 'تهران',
    city: 'تهران',
    street: 'ونک، خیابان ملاصدرا',
    unit: 'پلاک ۸۸، طبقه ۳',
    postalCode: '1991145678',
  },
];

export const MOCK_MY_REVIEWS: AccountReview[] = [
  {
    id: 'myrev_1',
    productSlug: 'yara',
    productNameEn: 'Yara',
    productNameFa: 'یارا',
    image: '/images/products/yara-bottle.webp',
    commentFa: 'رایحهٔ شیرین و لطیف، برای بهار عالی است.',
    dateJalali: '۲۸ مهر ۱۴۰۵',
    status: 'published',
  },
  {
    id: 'myrev_2',
    productSlug: 'khamrah',
    productNameEn: 'Khamrah',
    productNameFa: 'خمره',
    image: '/images/products/khamrah-bottle.webp',
    commentFa: 'ماندگاری فوق‌العاده روی لباس.',
    dateJalali: '۵ مهر ۱۴۰۵',
    status: 'pending',
  },
];

export const MOCK_NOTIFICATIONS: AccountNotification[] = [
  {
    id: 'notif_1',
    titleFa: 'سفارش LT-۴۷۲۰ تحویل تیپاکس شد',
    dateJalali: '۱۳ آبان',
    unread: true,
  },
  {
    id: 'notif_2',
    titleFa: 'خمره قهوه دوباره موجود شد',
    dateJalali: '۱۰ آبان',
    unread: true,
  },
  {
    id: 'notif_3',
    titleFa: 'کد تخفیف تولد شما فعال شد: BDAY15',
    dateJalali: '۲ آبان',
    unread: false,
  },
  {
    id: 'notif_4',
    titleFa: 'نظر شما دربارهٔ یارا منتشر شد',
    dateJalali: '۲۸ مهر',
    unread: false,
  },
];

export const MOCK_LOYALTY_COUPONS: LoyaltyCoupon[] = [
  {
    code: 'BDAY15',
    descriptionFa: '۱۵٪ · تا ۱۰ آذر',
  },
  {
    code: 'GOLD200',
    descriptionFa: '۲۰۰ هزار تومان · خرید بالای ۵ میلیون',
  },
];
