'use client';

import Link from 'next/link';
import { useState } from 'react';
import { toast } from 'sonner';

import { AtelierImage } from '@/components/shared/atelier-image';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import type { AccountReview } from '@/features/account/data/mock-account';
import { MOCK_MY_REVIEWS } from '@/features/account/data/mock-account';

export default function AccountReviewsPage() {
  const [reviews, setReviews] = useState<AccountReview[]>(MOCK_MY_REVIEWS);
  const [editingReview, setEditingReview] = useState<AccountReview | null>(
    null,
  );
  const [draftComment, setDraftComment] = useState('');

  function openEdit(review: AccountReview) {
    setEditingReview(review);
    setDraftComment(review.commentFa);
  }

  function handleSaveEdit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!editingReview || !draftComment.trim()) {
      return;
    }

    setReviews((prev) =>
      prev.map((item) =>
        item.id === editingReview.id
          ? { ...item, commentFa: draftComment.trim(), status: 'pending' }
          : item,
      ),
    );
    setEditingReview(null);
    toast('ویرایش نظر ثبت و برای تأیید ارسال شد');
  }

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-semibold text-ink lg:text-[36px]">
        نظرات من
      </h1>

      <ul className="space-y-4">
        {reviews.map((review) => (
          <li
            key={review.id}
            className="flex flex-wrap items-center justify-between gap-4 border border-line/60 bg-white p-5"
          >
            <div className="flex items-center gap-4">
              <Link
                href={`/perfumes/${review.productSlug}`}
                className="relative size-16 shrink-0 overflow-hidden bg-sand"
              >
                <AtelierImage
                  src={review.image}
                  alt={review.productNameFa}
                  placeholderLabel={review.productNameEn.slice(0, 1)}
                  sizes="64px"
                />
              </Link>

              <div className="space-y-1">
                <p className="text-sm font-medium text-ink">
                  {review.commentFa}
                </p>
                <p className="text-xs text-muted-foreground">
                  {review.dateJalali} ·{' '}
                  {review.status === 'published'
                    ? 'منتشر شده'
                    : 'در انتظار تأیید'}
                </p>
              </div>
            </div>

            <div className="flex flex-col items-end gap-1.5">
              <Link
                href={`/perfumes/${review.productSlug}`}
                dir="ltr"
                className="font-display text-lg font-medium text-ink hover:text-gold-text"
              >
                {review.productNameEn}
              </Link>
              <button
                type="button"
                onClick={() => openEdit(review)}
                className="cursor-pointer text-xs font-medium text-gold-text hover:text-ink"
              >
                ویرایش
              </button>
            </div>
          </li>
        ))}
      </ul>

      {/* Incentive Banner for Delivered Product */}
      <div className="flex flex-wrap items-center justify-between gap-4 border border-dashed border-line bg-cream p-6">
        <p className="text-sm text-ink-2">
          دربارهٔ{' '}
          <span dir="ltr" className="font-display text-base text-ink">
            Asad
          </span>{' '}
          که هفتهٔ پیش تحویل گرفتید نظر بدهید و ۱۰۰ امتیاز بگیرید.
        </p>

        <Link
          href="/perfumes/asad#reviews"
          className="bg-ink px-6 py-2.5 text-xs font-medium text-cream transition-colors hover:bg-ink-2"
        >
          نوشتن نظر
        </Link>
      </div>

      <Dialog
        open={editingReview !== null}
        onOpenChange={(open) => {
          if (!open) setEditingReview(null);
        }}
      >
        <DialogContent className="max-w-md border border-line bg-cream p-6 shadow-[var(--shadow-floating)]">
          <DialogHeader className="text-start">
            <DialogTitle className="text-base font-semibold text-ink">
              ویرایش نظر دربارهٔ {editingReview?.productNameFa}
            </DialogTitle>
          </DialogHeader>

          <form onSubmit={handleSaveEdit} className="mt-4 space-y-4">
            <Textarea
              rows={4}
              value={draftComment}
              onChange={(event) => setDraftComment(event.target.value)}
              className="bg-white text-sm"
            />
            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setEditingReview(null)}
                className="cursor-pointer border border-line px-4 py-2 text-xs text-ink"
              >
                انصراف
              </button>
              <button
                type="submit"
                className="cursor-pointer bg-ink px-6 py-2 text-xs font-medium text-cream"
              >
                ذخیره
              </button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
