'use client';

import { create } from 'zustand';

interface UiStore {
  searchOpen: boolean;
  miniCartOpen: boolean;
  openSearch: () => void;
  closeSearch: () => void;
  setSearchOpen: (open: boolean) => void;
  openMiniCart: () => void;
  closeMiniCart: () => void;
  setMiniCartOpen: (open: boolean) => void;
}

export const useUiStore = create<UiStore>((set) => ({
  searchOpen: false,
  miniCartOpen: false,
  openSearch: () => set({ searchOpen: true }),
  closeSearch: () => set({ searchOpen: false }),
  setSearchOpen: (open) => set({ searchOpen: open }),
  openMiniCart: () => set({ miniCartOpen: true }),
  closeMiniCart: () => set({ miniCartOpen: false }),
  setMiniCartOpen: (open) => set({ miniCartOpen: open }),
}));
