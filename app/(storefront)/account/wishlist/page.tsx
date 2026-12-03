// app/(storefront)/account/wishlist/page.tsx
import { WishlistGridClient } from '@/features/account/components/wishlist-grid-client';
import { getAllProducts } from '@/lib/mock-api';

export default async function AccountWishlistPage() {
  const products = await getAllProducts();
  return <WishlistGridClient allProducts={products} />;
}
