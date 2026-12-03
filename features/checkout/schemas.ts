import { z } from 'zod';

import { normalizeIranMobile } from '@/features/auth/schemas';

export const newAddressSchema = z.object({
  title: z.string().min(2, 'عنوان آدرس را وارد کنید (مثلاً خانه)'),
  recipientName: z.string().min(3, 'نام و نام خانوادگی گیرنده الزامی است'),
  mobile: z
    .string()
    .transform(normalizeIranMobile)
    .refine((val) => /^09\d{9}$/.test(val), {
      message: 'شماره موبایل باید ۱۱ رقم باشد',
    }),
  province: z.string().min(2, 'استان را انتخاب کنید'),
  city: z.string().min(2, 'شهر را وارد کنید'),
  street: z.string().min(8, 'نشانی دقیق خیابان و کوچه را وارد کنید'),
  unit: z.string().min(1, 'پلاک / واحد الزامی است'),
  postalCode: z
    .string()
    .transform((v) =>
      v
        .replace(/[۰-۹]/g, (d) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d)))
        .replace(/\D/g, ''),
    )
    .refine((val) => /^\d{10}$/.test(val), {
      message: 'کد پستی باید دقیقاً ۱۰ رقم باشد',
    }),
});

export type NewAddressFormValues = z.input<typeof newAddressSchema>;

export interface SavedAddress {
  id: string;
  title: string;
  recipientName: string;
  mobile: string;
  province: string;
  city: string;
  street: string;
  unit: string;
  postalCode: string;
}

export type ShippingMethodId = 'post' | 'tipax' | 'tehran_express';
