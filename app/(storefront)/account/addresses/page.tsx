'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { Plus } from 'lucide-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { MOCK_SAVED_ADDRESSES } from '@/features/account/data/mock-account';
import type {
  NewAddressFormValues,
  SavedAddress,
} from '@/features/checkout/schemas';
import { newAddressSchema } from '@/features/checkout/schemas';
import { toPersianDigits } from '@/lib/format';

export default function AccountAddressesPage() {
  const [addresses, setAddresses] =
    useState<SavedAddress[]>(MOCK_SAVED_ADDRESSES);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const form = useForm<NewAddressFormValues>({
    resolver: zodResolver(newAddressSchema),
    defaultValues: {
      title: '',
      recipientName: '',
      mobile: '',
      province: 'تهران',
      city: 'تهران',
      street: '',
      unit: '',
      postalCode: '',
    },
  });

  function openNewDialog() {
    setEditingId(null);
    form.reset({
      title: '',
      recipientName: '',
      mobile: '',
      province: 'تهران',
      city: 'تهران',
      street: '',
      unit: '',
      postalCode: '',
    });
    setDialogOpen(true);
  }

  function openEditDialog(addr: SavedAddress) {
    setEditingId(addr.id);
    form.reset(addr);
    setDialogOpen(true);
  }

  function handleSaveAddress(values: NewAddressFormValues) {
    const parsed = newAddressSchema.parse(values);

    if (editingId) {
      setAddresses((prev) =>
        prev.map((item) =>
          item.id === editingId ? { id: editingId, ...parsed } : item,
        ),
      );
      toast('آدرس ویرایش شد');
    } else {
      const nextNum =
        addresses.reduce(
          (max, item) => Math.max(max, Number(item.id.replace(/\D/g, '')) || 0),
          0,
        ) + 1;
      setAddresses((prev) => [{ id: `addr_${nextNum}`, ...parsed }, ...prev]);
      toast('آدرس جدید ثبت شد');
    }

    setDialogOpen(false);
  }

  function handleDelete(id: string) {
    setAddresses((prev) => prev.filter((item) => item.id !== id));
    toast('آدرس حذف شد');
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold text-ink lg:text-[36px]">
          آدرس‌ها
        </h1>

        <button
          type="button"
          onClick={openNewDialog}
          className="inline-flex cursor-pointer items-center gap-1.5 border border-ink bg-cream px-5 py-2.5 text-xs font-medium text-ink transition-colors hover:bg-ink hover:text-cream"
        >
          <Plus aria-hidden={true} className="size-3.5" />
          <span>آدرس جدید</span>
        </button>
      </div>

      {addresses.length === 0 ? (
        <div className="border border-line bg-white p-10 text-center text-sm text-muted-foreground">
          هنوز آدرسی ثبت نکرده‌اید.
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2">
          {addresses.map((addr) => (
            <article
              key={addr.id}
              className="flex flex-col justify-between gap-4 border border-line/60 bg-white p-6"
            >
              <div className="flex items-start justify-between gap-4">
                <h2 className="text-sm font-semibold text-ink">{addr.title}</h2>
                <div className="flex items-center gap-3 text-xs">
                  <button
                    type="button"
                    onClick={() => openEditDialog(addr)}
                    className="cursor-pointer font-medium text-gold-text hover:text-ink"
                  >
                    ویرایش
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(addr.id)}
                    className="cursor-pointer font-medium text-sale hover:opacity-75"
                  >
                    حذف
                  </button>
                </div>
              </div>

              <p className="text-sm leading-7 text-ink-2">
                {addr.province}، {addr.street}، {addr.unit}
              </p>

              <p className="text-xs text-muted-foreground">
                {addr.recipientName} · {toPersianDigits(addr.mobile)} · کد پستی{' '}
                {toPersianDigits(addr.postalCode)}
              </p>
            </article>
          ))}
        </div>
      )}

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-lg border border-line bg-cream p-6 shadow-[var(--shadow-floating)]">
          <DialogHeader className="text-start">
            <DialogTitle className="text-base font-semibold text-ink">
              {editingId ? 'ویرایش آدرس' : 'افزودن آدرس جدید'}
            </DialogTitle>
          </DialogHeader>

          <form
            onSubmit={(event) => {
              void form.handleSubmit(handleSaveAddress)(event);
            }}
            className="mt-4 space-y-4"
          >
            <div className="grid gap-3 sm:grid-cols-2">
              <Input
                placeholder="عنوان (خانه، محل کار...)"
                className="h-11 bg-white text-xs"
                {...form.register('title')}
              />
              <Input
                placeholder="نام و نام خانوادگی گیرنده"
                className="h-11 bg-white text-xs"
                {...form.register('recipientName')}
              />
              <Input
                placeholder="استان"
                className="h-11 bg-white text-xs"
                {...form.register('province')}
              />
              <Input
                placeholder="شهر"
                className="h-11 bg-white text-xs"
                {...form.register('city')}
              />
            </div>

            <Input
              placeholder="نشانی دقیق (خیابان، کوچه)"
              className="h-11 bg-white text-xs"
              {...form.register('street')}
            />

            <div className="grid gap-3 sm:grid-cols-3">
              <Input
                placeholder="پلاک / واحد"
                className="h-11 bg-white text-xs"
                {...form.register('unit')}
              />
              <Input
                dir="ltr"
                inputMode="numeric"
                placeholder="کد پستی ۱۰ رقمی"
                className="h-11 bg-white text-start text-xs"
                {...form.register('postalCode')}
              />
              <Input
                dir="ltr"
                inputMode="tel"
                placeholder="شماره موبایل"
                className="h-11 bg-white text-start text-xs"
                {...form.register('mobile')}
              />
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setDialogOpen(false)}
                className="cursor-pointer border border-line px-4 py-2 text-xs text-ink"
              >
                انصراف
              </button>
              <button
                type="submit"
                className="cursor-pointer bg-ink px-6 py-2 text-xs font-medium text-cream hover:bg-ink-2"
              >
                ذخیره آدرس
              </button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
