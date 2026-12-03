'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface CartItem {
  productId: string;
  variantId: string;
  slug: string;
  nameEn: string;
  nameFa: string;
  variantLabelFa: string;
  priceToman: number;
  image: string;
  quantity: number;
}

const VALID_COUPONS: Record<string, { percent: number; labelFa: string }> = {
  BDAY15: { percent: 15, labelFa: 'کد تخفیف تولد (۱۵٪)' },
  LATTAFA10: { percent: 10, labelFa: 'تخفیف خوش‌آمدگویی (۱۰٪)' },
};

interface CartStore {
  items: CartItem[];
  savedForLater: CartItem[];
  giftWrap: boolean;
  giftNote: string;
  couponCode: string | null;
  couponPercent: number;
  addItem: (item: Omit<CartItem, 'quantity'>, quantity?: number) => void;
  updateQuantity: (variantId: string, quantity: number) => void;
  removeItem: (variantId: string) => void;
  saveForLater: (variantId: string) => void;
  moveToCart: (variantId: string) => void;
  removeSavedItem: (variantId: string) => void;
  setGiftWrap: (enabled: boolean) => void;
  setGiftNote: (note: string) => void;
  applyCoupon: (rawCode: string) => { ok: boolean; messageFa: string };
  clearCoupon: () => void;
  clearCart: () => void;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      savedForLater: [],
      giftWrap: false,
      giftNote: '',
      couponCode: null,
      couponPercent: 0,

      addItem: (incoming, quantity = 1) =>
        set((state) => {
          const existing = state.items.find(
            (item) => item.variantId === incoming.variantId,
          );

          if (existing) {
            return {
              items: state.items.map((item) =>
                item.variantId === incoming.variantId
                  ? { ...item, quantity: item.quantity + quantity }
                  : item,
              ),
            };
          }

          return {
            items: [...state.items, { ...incoming, quantity }],
          };
        }),

      updateQuantity: (variantId, quantity) =>
        set((state) => ({
          items:
            quantity <= 0
              ? state.items.filter((item) => item.variantId !== variantId)
              : state.items.map((item) =>
                  item.variantId === variantId ? { ...item, quantity } : item,
                ),
        })),

      removeItem: (variantId) =>
        set((state) => ({
          items: state.items.filter((item) => item.variantId !== variantId),
        })),

      saveForLater: (variantId) =>
        set((state) => {
          const target = state.items.find(
            (item) => item.variantId === variantId,
          );
          if (!target) {
            return state;
          }

          const alreadySaved = state.savedForLater.some(
            (item) => item.variantId === variantId,
          );

          return {
            items: state.items.filter((item) => item.variantId !== variantId),
            savedForLater: alreadySaved
              ? state.savedForLater
              : [{ ...target, quantity: 1 }, ...state.savedForLater],
          };
        }),

      moveToCart: (variantId) => {
        const target = get().savedForLater.find(
          (item) => item.variantId === variantId,
        );
        if (!target) {
          return;
        }

        get().addItem(
          {
            productId: target.productId,
            variantId: target.variantId,
            slug: target.slug,
            nameEn: target.nameEn,
            nameFa: target.nameFa,
            variantLabelFa: target.variantLabelFa,
            priceToman: target.priceToman,
            image: target.image,
          },
          1,
        );

        set((state) => ({
          savedForLater: state.savedForLater.filter(
            (item) => item.variantId !== variantId,
          ),
        }));
      },

      removeSavedItem: (variantId) =>
        set((state) => ({
          savedForLater: state.savedForLater.filter(
            (item) => item.variantId !== variantId,
          ),
        })),

      setGiftWrap: (enabled) => set({ giftWrap: enabled }),
      setGiftNote: (note) => set({ giftNote: note }),

      applyCoupon: (rawCode) => {
        const normalized = rawCode.trim().toUpperCase();
        const match = VALID_COUPONS[normalized];

        if (!match) {
          return {
            ok: false,
            messageFa: 'کد تخفیف نامعتبر است (برای تست: BDAY15 یا LATTAFA10)',
          };
        }

        set({
          couponCode: normalized,
          couponPercent: match.percent,
        });

        return {
          ok: true,
          messageFa: `${match.labelFa} اعمال شد`,
        };
      },

      clearCoupon: () => set({ couponCode: null, couponPercent: 0 }),

      clearCart: () =>
        set({
          items: [],
          giftWrap: false,
          giftNote: '',
          couponCode: null,
          couponPercent: 0,
        }),
    }),
    {
      name: 'lattafa-iran-cart-v1',
    },
  ),
);
