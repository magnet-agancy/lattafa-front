'use client';

import { Star } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { formatNumberFa, toPersianDigits } from '@/lib/format';
import { cn } from '@/lib/utils';
import type { ProductReview } from '@/types/domain';

interface ReviewsSectionProps {
  productNameFa: string;
  averageRating: number;
  totalReviews: number;
  initialReviews: ProductReview[];
}

type ReviewFilter = 'all' | 'photo' | 'five' | 'newest';

const FILTER_OPTIONS: Array<{ id: ReviewFilter; labelFa: string }> = [
  { id: 'all', labelFa: 'همه' },
  { id: 'photo', labelFa: 'با عکس' },
  { id: 'five', labelFa: '۵ ستاره' },
  { id: 'newest', labelFa: 'جدیدترین' },
];

const STAR_DISTRIBUTION = [
  { stars: 5, percent: 84 },
  { stars: 4, percent: 11 },
  { stars: 3, percent: 3 },
  { stars: 2, percent: 1 },
  { stars: 1, percent: 1 },
] as const;

export function ReviewsSection({
  productNameFa,
  averageRating,
  totalReviews,
  initialReviews,
}: ReviewsSectionProps) {
  const [reviews, setReviews] = useState<ProductReview[]>(initialReviews);
  const [activeFilter, setActiveFilter] = useState<ReviewFilter>('all');
  const [modalOpen, setModalOpen] = useState(false);

  // Review form state
  const [authorName, setAuthorName] = useState('');
  const [rating, setRating] = useState(5);
  const [longevity, setLongevity] = useState(5);
  const [sillage, setSillage] = useState(4);
  const [valueScore, setValueScore] = useState(5);
  const [comment, setComment] = useState('');

  const filteredReviews = reviews.filter((review) => {
    if (activeFilter === 'photo') return review.hasPhoto;
    if (activeFilter === 'five') return review.rating === 5;
    return true;
  });

  function handleSubmitReview(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!authorName.trim() || !comment.trim()) {
      toast('لطفاً نام و متن نظر خود را وارد کنید');
      return;
    }

    const created: ProductReview = {
      id: `rev_${Date.now()}`,
      authorFa: authorName.trim(),
      verifiedBuyer: true,
      dateJalali: 'امروز',
      rating,
      hasPhoto: false,
      commentFa: comment.trim(),
      subRatings: {
        longevity,
        sillage,
        value: valueScore,
      },
    };

    setReviews((prev) => [created, ...prev]);
    setAuthorName('');
    setComment('');
    setRating(5);
    setModalOpen(false);
    toast('نظر شما با موفقیت ثبت شد');
  }

  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="border-t border-line bg-cream py-14 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-16">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Rating Summary Column */}
          <div className="space-y-6 lg:col-span-4">
            <h2
              id="reviews-heading"
              className="text-2xl font-semibold text-ink lg:text-[32px]"
            >
              نظرات
            </h2>

            <div className="flex items-baseline gap-3">
              <span className="font-display text-5xl font-medium text-ink">
                {toPersianDigits(averageRating.toFixed(1))}
              </span>
              <span className="text-xs text-muted-foreground">
                از {formatNumberFa(totalReviews)} نظر
              </span>
            </div>

            <div className="space-y-2.5">
              {STAR_DISTRIBUTION.map((row) => (
                <div
                  key={row.stars}
                  className="flex items-center gap-3 text-xs text-ink-2"
                >
                  <span className="w-4 text-center font-medium">
                    {formatNumberFa(row.stars)}
                  </span>
                  <div className="h-[3px] flex-1 bg-line">
                    <div
                      className="h-full bg-ink"
                      style={{ width: `${row.percent}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="w-full cursor-pointer border border-ink bg-transparent py-3 text-xs font-medium text-ink transition-colors hover:bg-ink hover:text-cream"
            >
              نوشتن نظر (خریداران)
            </button>
          </div>

          {/* Reviews Feed Column */}
          <div className="space-y-6 lg:col-span-8">
            <div className="flex flex-wrap items-center gap-2">
              {FILTER_OPTIONS.map((option) => {
                const isSelected = activeFilter === option.id;

                return (
                  <button
                    key={option.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setActiveFilter(option.id)}
                    className={cn(
                      'cursor-pointer rounded-full border px-4 py-1.5 text-xs transition-colors',
                      isSelected
                        ? 'border-ink bg-ink text-cream'
                        : 'border-line bg-cream text-ink-2 hover:border-ink',
                    )}
                  >
                    {option.labelFa}
                  </button>
                );
              })}
            </div>

            {filteredReviews.length === 0 ? (
              <div className="border border-line bg-sand/40 p-8 text-center">
                <p className="text-sm text-ink-2">
                  هنوز نظری با این فیلتر ثبت نشده است.
                </p>
              </div>
            ) : (
              <ul className="space-y-4">
                {filteredReviews.map((review) => (
                  <li
                    key={review.id}
                    className="space-y-4 border border-line bg-white p-6"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-ink">
                          {review.authorFa}
                        </span>
                        {review.verifiedBuyer ? (
                          <span className="text-muted-foreground">
                            · خریدار تأییدشده
                          </span>
                        ) : null}
                      </div>

                      <span className="text-muted-foreground">
                        {review.dateJalali}
                      </span>
                    </div>

                    <div
                      aria-label={`امتیاز ${formatNumberFa(review.rating)} از ۵`}
                      className="flex items-center gap-0.5"
                    >
                      {Array.from({ length: 5 }).map((_, index) => (
                        <Star
                          key={index}
                          aria-hidden={true}
                          className={cn(
                            'size-3.5',
                            index < review.rating
                              ? 'fill-gold text-gold'
                              : 'text-line',
                          )}
                        />
                      ))}
                    </div>

                    <p className="text-sm leading-8 text-ink-2">
                      {review.commentFa}
                    </p>

                    <div className="flex flex-wrap items-center gap-5 border-t border-line/60 pt-3 text-[11px] text-muted-foreground">
                      <span>
                        ماندگاری {toPersianDigits(review.subRatings.longevity)}
                        /۵
                      </span>
                      <span>
                        پخش بو {toPersianDigits(review.subRatings.sillage)}/۵
                      </span>
                      <span>
                        ارزش خرید {toPersianDigits(review.subRatings.value)}/۵
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>

      {/* Write Review Dialog */}
      <Dialog open={modalOpen} onOpenChange={setModalOpen}>
        <DialogContent className="max-w-lg border border-line bg-cream p-6 shadow-[var(--shadow-floating)]">
          <DialogHeader className="space-y-1 text-start">
            <DialogTitle className="text-lg font-semibold text-ink">
              ثبت نظر برای {productNameFa}
            </DialogTitle>
            <DialogDescription className="text-xs text-muted-foreground">
              تجربه خود از ماندگاری، پخش بو و اصالت این عطر را با دیگران به
              اشتراک بگذارید.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSubmitReview} className="mt-4 space-y-4">
            <div className="space-y-1.5">
              <label
                htmlFor="review-author"
                className="text-xs font-medium text-ink"
              >
                نام شما
              </label>
              <Input
                id="review-author"
                value={authorName}
                onChange={(event) => setAuthorName(event.target.value)}
                placeholder="مثلاً سارا م."
                required={true}
                className="bg-white"
              />
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                {
                  label: 'امتیاز کلی',
                  value: rating,
                  setter: setRating,
                },
                {
                  label: 'ماندگاری',
                  value: longevity,
                  setter: setLongevity,
                },
                {
                  label: 'پخش بو',
                  value: sillage,
                  setter: setSillage,
                },
                {
                  label: 'ارزش خرید',
                  value: valueScore,
                  setter: setValueScore,
                },
              ].map((field) => (
                <label key={field.label} className="space-y-1 text-xs">
                  <span className="block font-medium text-ink">
                    {field.label}
                  </span>
                  <select
                    value={field.value}
                    onChange={(event) =>
                      field.setter(Number(event.target.value))
                    }
                    className="h-9 w-full border border-line bg-white px-2 text-xs text-ink"
                  >
                    {[5, 4, 3, 2, 1].map((score) => (
                      <option key={score} value={score}>
                        {toPersianDigits(score)} از ۵
                      </option>
                    ))}
                  </select>
                </label>
              ))}
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="review-comment"
                className="text-xs font-medium text-ink"
              >
                متن نظر
              </label>
              <Textarea
                id="review-comment"
                rows={4}
                value={comment}
                onChange={(event) => setComment(event.target.value)}
                placeholder="تجربه خود از رایحه و فصل مناسب آن را بنویسید..."
                required={true}
                className="bg-white"
              />
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="border border-line px-4 py-2.5 text-xs text-ink hover:border-ink"
              >
                انصراف
              </button>
              <button
                type="submit"
                className="bg-ink px-6 py-2.5 text-xs font-medium text-cream hover:bg-ink-2"
              >
                ثبت نظر
              </button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </section>
  );
}
