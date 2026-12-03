import { z } from 'zod';

export function normalizeIranMobile(value: string): string {
  const asciiDigits = value
    .replace(/[۰-۹]/g, (d) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d)))
    .replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)))
    .replace(/\D/g, '');

  return asciiDigits;
}

export const mobileStepSchema = z.object({
  mobile: z
    .string()
    .transform(normalizeIranMobile)
    .refine((val) => /^09\d{9}$/.test(val), {
      message: 'شماره باید ۱۱ رقم باشد و با ۰۹ شروع شود',
    }),
  acceptTerms: z.boolean().refine((val) => val === true, {
    message: 'پذیرش قوانین و حریم خصوصی الزامی است',
  }),
});

export const otpStepSchema = z.object({
  code: z
    .string()
    .length(5, 'کد تأیید ۵ رقمی است')
    .regex(/^\d{5}$/, 'فقط عدد وارد کنید'),
});

export const passwordLoginSchema = z.object({
  mobile: z
    .string()
    .transform(normalizeIranMobile)
    .refine((val) => /^09\d{9}$/.test(val), {
      message: 'شماره موبایل معتبر نیست',
    }),
  password: z.string().min(6, 'رمز عبور حداقل ۶ کاراکتر است'),
});

export type MobileStepValues = z.input<typeof mobileStepSchema>;
export type PasswordLoginValues = z.input<typeof passwordLoginSchema>;
