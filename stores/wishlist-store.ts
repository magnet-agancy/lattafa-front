'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface WishlistStore {
  slugs: string[];
  toggleSlug: (slug: string) => boolean;
  removeSlug: (slug: string) => void;
}

export const useWishlistStore = create<WishlistStore>()(
  persist(
    (set, get) => ({
      // Pre-seeded with the 4 demo items from the wishlist mockup
      slugs: ['khamrah-qahwa', 'badee-al-oud-amethyst', 'oud-mood', 'yara'],

      toggleSlug: (slug) => {
        const exists = get().slugs.includes(slug);
        set((state) => ({
          slugs: exists
            ? state.slugs.filter((item) => item !== slug)
            : [slug, ...state.slugs],
        }));
        return !exists;
      },

      removeSlug: (slug) =>
        set((state) => ({
          slugs: state.slugs.filter((item) => item !== slug),
        })),
    }),
    {
      name: 'lattafa-iran-wishlist-v1',
    },
  ),
);
