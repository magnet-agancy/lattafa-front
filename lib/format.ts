const persianNumberFormatter = new Intl.NumberFormat('fa-IR');

export function toPersianDigits(value: number | string): string {
  const str = String(value);
  return str.replace(/\d/g, (digit) => '۰۱۲۳۴۵۶۷۸۹'[Number(digit)] ?? digit);
}

export function formatToman(amount: number): string {
  return `${persianNumberFormatter.format(amount)} تومان`;
}

export function formatNumberFa(value: number): string {
  return persianNumberFormatter.format(value);
}

export function normalizeSearchText(input: string): string {
  return input
    .trim()
    .toLowerCase()
    .replace(/ي/g, 'ی')
    .replace(/ك/g, 'ک')
    .replace(/[أإآ]/g, 'ا')
    .replace(/\u200c/g, ' ')
    .replace(/\s+/g, ' ');
}
