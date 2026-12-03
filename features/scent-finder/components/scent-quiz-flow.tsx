'use client';

import { ArrowRight, RotateCcw, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

import { ProductCard } from '@/components/shared/product-card';
import { formatNumberFa } from '@/lib/format';
import { cn } from '@/lib/utils';
import type { PerfumeProduct } from '@/types/domain';

interface QuizOption {
  value: string;
  labelFa: string;
  hintFa?: string;
}

interface QuizQuestion {
  id: 'recipient' | 'season' | 'vibe' | 'occasion' | 'intensity' | 'budget';
  promptFa: string;
  options: QuizOption[];
}

const QUESTIONS: QuizQuestion[] = [
  {
    id: 'recipient',
    promptFa: 'این عطر برای چه کسی است؟',
    options: [
      { value: 'men', labelFa: 'برای خودم (مردانه)' },
      { value: 'women', labelFa: 'برای خودم (زنانه)' },
      { value: 'gift', labelFa: 'هدیه', hintFa: 'گزینه‌های محبوب و همه‌پسند' },
      { value: 'any', labelFa: 'فرقی ندارد (یونیسکس)' },
    ],
  },
  {
    id: 'season',
    promptFa: 'بیشتر در چه فصلی استفاده می‌کنید؟',
    options: [
      { value: 'spring', labelFa: 'بهار', hintFa: 'گل‌ها و مرکبات' },
      { value: 'summer', labelFa: 'تابستان', hintFa: 'تازه و خنک' },
      { value: 'autumn', labelFa: 'پاییز', hintFa: 'چوبی و ادویه‌ای' },
      { value: 'winter', labelFa: 'زمستان', hintFa: 'گرم، عود و وانیل' },
    ],
  },
  {
    id: 'vibe',
    promptFa: 'کدام حال‌وهوای بویایی را بیشتر می‌پسندید؟',
    options: [
      {
        value: 'gourmand',
        labelFa: 'شیرین و گورمند',
        hintFa: 'وانیل، کارامل، دارچین و قهوه',
      },
      {
        value: 'woody',
        labelFa: 'عودی، چوبی و شرقی',
        hintFa: 'عود، عنبر، زعفران و تنباکو',
      },
      {
        value: 'floral',
        labelFa: 'گلی و میوه‌ای',
        hintFa: 'رز، ارکیده، میوه‌های لطیف و مشک',
      },
      {
        value: 'fresh',
        labelFa: 'تازه، خنک و مرکباتی',
        hintFa: 'برگاموت، سیب و گیاهان معطر',
      },
    ],
  },
  {
    id: 'occasion',
    promptFa: 'عطر را بیشتر برای چه موقعیتی می‌خواهید؟',
    options: [
      { value: 'daily', labelFa: 'استفاده روزمره' },
      { value: 'office', labelFa: 'محیط کار و اداری' },
      { value: 'evening', labelFa: 'مهمانی و شب' },
      { value: 'special', labelFa: 'مناسبت‌های خاص' },
    ],
  },
  {
    id: 'intensity',
    promptFa: 'پخش بو و ماندگاری چقدر برایتان مهم است؟',
    options: [
      { value: 'soft', labelFa: 'ملایم و نزدیک به پوست' },
      { value: 'balanced', labelFa: 'متعادل و خوش‌بازخورد' },
      { value: 'strong', labelFa: 'بسیار قوی و ماندگار' },
    ],
  },
  {
    id: 'budget',
    promptFa: 'محدوده بودجه مد نظرتان چقدر است؟',
    options: [
      { value: 'under_3', labelFa: 'تا ۳ میلیون تومان' },
      { value: '3_to_4', labelFa: '۳ تا ۴ میلیون تومان' },
      { value: 'over_4', labelFa: 'بالای ۴ میلیون تومان' },
      { value: 'any', labelFa: 'فرقی ندارد، بهترین انتخاب' },
    ],
  },
];

type QuizAnswers = Partial<Record<QuizQuestion['id'], string>>;

function scorePerfumes(
  products: PerfumeProduct[],
  answers: QuizAnswers,
): PerfumeProduct[] {
  const vibeMap: Record<string, string[]> = {
    gourmand: ['sweet', 'gourmand', 'spicy'],
    woody: ['woody', 'amber', 'tobacco', 'leather'],
    floral: ['floral', 'fruity', 'musky'],
    fresh: ['fresh', 'citrus', 'green', 'aromatic'],
  };

  return [...products]
    .map((product) => {
      let score = product.inStock ? 2 : 0;

      if (answers.recipient === 'men') {
        if (product.gender === 'men') score += 5;
        if (product.gender === 'unisex') score += 3;
      } else if (answers.recipient === 'women') {
        if (product.gender === 'women') score += 5;
        if (product.gender === 'unisex') score += 3;
      } else if (answers.recipient === 'gift') {
        if (product.isBestseller) score += 4;
        if (product.gender === 'unisex') score += 2;
      } else if (product.gender === 'unisex') {
        score += 4;
      }

      if (
        answers.season &&
        product.seasons.includes(
          answers.season as PerfumeProduct['seasons'][number],
        )
      ) {
        score += 4;
      }

      const desiredFamilies = answers.vibe ? (vibeMap[answers.vibe] ?? []) : [];
      const familyOverlap = product.families.filter((fam) =>
        desiredFamilies.includes(fam),
      ).length;
      score += familyOverlap * 3;

      if (answers.occasion && product.occasions.includes(answers.occasion)) {
        score += 3;
      }

      const longevityLevel = product.performance.longevity.level;
      if (answers.intensity === 'strong' && longevityLevel >= 5) score += 3;
      if (answers.intensity === 'balanced' && longevityLevel === 4) score += 3;
      if (answers.intensity === 'soft' && longevityLevel <= 3) score += 3;

      if (answers.budget === 'under_3' && product.priceToman <= 3_000_000) {
        score += 2;
      } else if (
        answers.budget === '3_to_4' &&
        product.priceToman >= 3_000_000 &&
        product.priceToman <= 4_000_000
      ) {
        score += 2;
      } else if (
        answers.budget === 'over_4' &&
        product.priceToman > 4_000_000
      ) {
        score += 2;
      }

      return { product, score };
    })
    .sort(
      (a, b) =>
        b.score - a.score ||
        b.product.rating.average - a.product.rating.average,
    )
    .slice(0, 3)
    .map((entry) => entry.product);
}

interface ScentQuizFlowProps {
  products: PerfumeProduct[];
}

export function ScentQuizFlow({ products }: ScentQuizFlowProps) {
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState<QuizAnswers>({});
  const [completed, setCompleted] = useState(false);

  const currentQuestion = QUESTIONS[stepIndex];
  const progressPercent = completed
    ? 100
    : Math.round(((stepIndex + 1) / QUESTIONS.length) * 100);

  function handleSelectOption(optionValue: string) {
    if (!currentQuestion) {
      return;
    }

    const nextAnswers: QuizAnswers = {
      ...answers,
      [currentQuestion.id]: optionValue,
    };
    setAnswers(nextAnswers);

    if (stepIndex + 1 < QUESTIONS.length) {
      setStepIndex((prev) => prev + 1);
    } else {
      setCompleted(true);
    }
  }

  function handleRestart() {
    setAnswers({});
    setStepIndex(0);
    setCompleted(false);
  }

  if (completed) {
    const recommendations = scorePerfumes(products, answers);

    return (
      <div className="space-y-10">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-6">
          <div className="space-y-2">
            <p className="inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.08em] text-gold-text">
              <Sparkles aria-hidden={true} className="size-3.5" />
              <span>نتیجه عطریاب لطافه</span>
            </p>
            <h1 className="text-2xl font-semibold text-ink lg:text-[34px]">
              سه عطر پیشنهادی متناسب با سلیقه شما
            </h1>
          </div>

          <button
            type="button"
            onClick={handleRestart}
            className="inline-flex cursor-pointer items-center gap-2 border border-ink bg-cream px-5 py-2.5 text-xs font-medium text-ink transition-colors hover:bg-ink hover:text-cream"
          >
            <RotateCcw aria-hidden={true} className="size-3.5" />
            <span>شروع مجدد عطریاب</span>
          </button>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {recommendations.map((product, index) => (
            <div key={product.id} className="space-y-3">
              <div className="flex items-center justify-between border-b border-line pb-2 text-xs">
                <span className="font-semibold text-gold-text">
                  پیشنهاد {formatNumberFa(index + 1)}
                </span>
                <span className="text-muted-foreground">
                  {product.collectionNameFa}
                </span>
              </div>
              <ProductCard product={product} eager={true} />
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border border-line bg-sand/50 p-6 text-xs">
          <p className="text-ink-2">
            مایلید گزینه‌های بیشتری با همین ویژگی‌ها ببینید؟
          </p>
          <Link
            href="/shop"
            className="font-medium text-ink underline underline-offset-4 hover:text-gold-text"
          >
            مشاهده همه عطرها در فروشگاه
          </Link>
        </div>
      </div>
    );
  }

  if (!currentQuestion) {
    return null;
  }

  const selectedValue = answers[currentQuestion.id];

  return (
    <div className="mx-auto max-w-2xl space-y-8">
      {/* Header + Progress */}
      <div className="space-y-4">
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>
            سؤال {formatNumberFa(stepIndex + 1)} از{' '}
            {formatNumberFa(QUESTIONS.length)}
          </span>

          <button
            type="button"
            onClick={handleRestart}
            className="cursor-pointer text-gold-text underline underline-offset-4 hover:text-ink"
          >
            از نو
          </button>
        </div>

        <div className="h-[3px] w-full bg-line">
          <div
            className="h-full bg-ink transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Question Card */}
      <div className="space-y-6 border border-line bg-white p-6 sm:p-10">
        <div className="space-y-2">
          <p className="text-xs font-medium tracking-[0.1em] text-gold-text">
            عطریاب
          </p>
          <h1 className="text-2xl font-semibold text-ink sm:text-[28px]">
            {currentQuestion.promptFa}
          </h1>
        </div>

        <div className="grid gap-3">
          {currentQuestion.options.map((option) => {
            const isSelected = selectedValue === option.value;

            return (
              <button
                key={option.value}
                type="button"
                onClick={() => handleSelectOption(option.value)}
                className={cn(
                  'flex cursor-pointer flex-col items-start gap-1 border p-4 text-start transition-colors',
                  isSelected
                    ? 'border-ink bg-ink text-cream'
                    : 'border-line bg-cream text-ink hover:border-ink hover:bg-sand/60',
                )}
              >
                <span className="text-sm font-medium">{option.labelFa}</span>
                {option.hintFa ? (
                  <span
                    className={cn(
                      'text-xs',
                      isSelected ? 'text-cream/75' : 'text-muted-foreground',
                    )}
                  >
                    {option.hintFa}
                  </span>
                ) : null}
              </button>
            );
          })}
        </div>

        {stepIndex > 0 ? (
          <div className="pt-2">
            <button
              type="button"
              onClick={() => setStepIndex((prev) => Math.max(0, prev - 1))}
              className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-ink"
            >
              <ArrowRight aria-hidden={true} className="size-3.5" />
              <span>سؤال قبلی</span>
            </button>
          </div>
        ) : null}
      </div>
    </div>
  );
}
