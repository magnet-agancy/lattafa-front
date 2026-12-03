import { Heart, User } from 'lucide-react';
import Link from 'next/link';

import { FragranceFamilyMenu } from '@/components/layout/fragrance-family-menu';
import { HeaderCartTrigger } from '@/components/layout/header-cart-trigger';
import { HeaderSearchTrigger } from '@/components/layout/header-search-trigger';
import { LattafaLogo } from '@/components/layout/lattafa-logo';
import { MobileNavSheet } from '@/components/layout/mobile-nav-sheet';
import { MiniCartSheet } from '@/features/cart/components/mini-cart-sheet';
import { GlobalSearchModal } from '@/features/search/components/global-search-modal';
import {
  getAllProducts,
  getFragranceFamilies,
  getStoreConfig,
  getTrendingSearchQueries,
} from '@/lib/mock-api';

const PRIMARY_NAV_BEFORE_FAMILIES = [
  { href: '/shop', label: 'فروشگاه' },
  { href: '/shop?gender=men', label: 'مردانه' },
  { href: '/shop?gender=women', label: 'زنانه' },
  { href: '/shop?gender=unisex', label: 'یونیسکس' },
];

const PRIMARY_NAV_AFTER_FAMILIES = [
  { href: '/scent-finder', label: 'عطریاب' },
  { href: '/blog', label: 'بلاگ' },
  { href: '/about', label: 'درباره ما' },
];

export async function SiteHeader() {
  const [families, trendingQueries, storeConfig, allProducts] =
    await Promise.all([
      getFragranceFamilies(),
      getTrendingSearchQueries(),
      getStoreConfig(),
      getAllProducts(),
    ]);
  const upsellProducts = allProducts
    .filter((product) => product.isBestseller)
    .slice(0, 4);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-cream/95 backdrop-blur-xs">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-16">
        {/* Desktop Header */}
        <div className="hidden h-20 grid-cols-[1fr_auto_1fr] items-center gap-6 lg:grid">
          <nav
            aria-label="ناوبری اصلی"
            className="flex items-center gap-4 xl:gap-5"
          >
            {PRIMARY_NAV_BEFORE_FAMILIES.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="py-2 text-[13px] whitespace-nowrap text-ink transition-colors hover:text-gold-text"
              >
                {item.label}
              </Link>
            ))}

            <FragranceFamilyMenu families={families} />

            {PRIMARY_NAV_AFTER_FAMILIES.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="py-2 text-[13px] whitespace-nowrap text-ink transition-colors hover:text-gold-text"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <LattafaLogo />

          <div className="flex items-center justify-end gap-5 text-[13px] text-ink">
            <HeaderSearchTrigger variant="desktop" />

            <Link
              href="/account/wishlist"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-gold-text"
            >
              <Heart aria-hidden={true} className="size-4" />
              <span>علاقه‌مندی</span>
            </Link>

            <Link
              href="/account"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-gold-text"
            >
              <User aria-hidden={true} className="size-4" />
              <span>حساب</span>
            </Link>

            <HeaderCartTrigger variant="desktop" />
          </div>
        </div>

        {/* Mobile Header */}
        <div className="grid h-16 grid-cols-[1fr_auto_1fr] items-center lg:hidden">
          <div className="flex items-center justify-start">
            <MobileNavSheet families={families} />
          </div>

          <LattafaLogo compact={true} />

          <div className="flex items-center justify-end gap-2">
            <HeaderSearchTrigger variant="mobile" />
            <HeaderCartTrigger variant="mobile" />
          </div>
        </div>
      </div>

      <GlobalSearchModal trendingQueries={trendingQueries} />

      <MiniCartSheet
        freeShippingThresholdToman={storeConfig.freeShippingThresholdToman}
        giftWrapPriceToman={storeConfig.giftWrapPriceToman}
        upsellProducts={upsellProducts}
      />
    </header>
  );
}
