export type Gender = 'men' | 'women' | 'unisex';
export type Season = 'spring' | 'summer' | 'autumn' | 'winter';
export type TimeOfDay = 'day' | 'night' | 'both';
export type ProductType = 'edp' | 'body_spray' | 'deodorant' | 'gift_set';

export interface StoreConfig {
  freeShippingThresholdToman: number;
  giftWrapPriceToman: number;
  announcements: string[];
}

export interface FragranceFamily {
  slug: string;
  nameFa: string;
  nameEn: string;
  image: string;
}

export interface CollectionSummary {
  slug: string;
  nameFa: string;
  nameEn: string;
  tagline: string;
  itemCount: number;
  image: string;
}

export interface ProductVariant {
  id: string;
  labelFa: string;
  sublabelFa: string;
  volumeMl: number;
  priceToman: number;
  compareAtPriceToman: number | null;
  inStock: boolean;
  stockCount: number;
}

export interface NoteItem {
  slug: string;
  nameFa: string;
  icon: string;
}

export interface OlfactoryStage {
  windowFa: string;
  notes: NoteItem[];
}

export interface ProductAccord {
  nameFa: string;
  strength: number;
  color: string;
}

export interface SimilarFamousPerfume {
  rank: number;
  name: string;
  house: string;
  sharedNotesFa: string;
  similarityPercent: number;
}

export interface ProductDetailSection {
  key: string;
  titleFa: string;
  visible: boolean;
  contentFa: string;
}

export interface ProductReview {
  id: string;
  authorFa: string;
  verifiedBuyer: boolean;
  dateJalali: string;
  rating: number;
  hasPhoto: boolean;
  commentFa: string;
  subRatings: {
    longevity: number;
    sillage: number;
    value: number;
  };
}

export interface PerfumeProduct {
  id: string;
  slug: string;
  nameEn: string;
  nameFa: string;
  subtitleFa: string;
  collectionSlug: string;
  collectionNameFa: string;
  gender: Gender;
  productType: ProductType;
  volumeMl: number;
  priceToman: number;
  compareAtPriceToman: number | null;
  discountPercent: number;
  inStock: boolean;
  stockCount: number;
  isBestseller: boolean;
  isNew: boolean;
  badges: string[];
  rating: {
    average: number;
    count: number;
  };
  seasons: Season[];
  timeOfDay: TimeOfDay;
  occasions: string[];
  families: string[];
  keyNotes: string[];
  images: {
    primary: string;
    hover: string;
    gallery: string[];
    videoUrl: string | null;
  };
  variants: ProductVariant[];
  olfactoryTimeline: {
    top: OlfactoryStage;
    heart: OlfactoryStage;
    base: OlfactoryStage;
  };
  accords: ProductAccord[];
  performance: {
    longevity: { level: number; labelFa: string };
    sillage: { level: number; labelFa: string };
    intensity: { level: number; labelFa: string };
  };
  similarFamous: SimilarFamousPerfume[];
  story: {
    titleFa: string;
    bodyFa: string;
  };
  detailSections: ProductDetailSection[];
  reviews: ProductReview[];
}

export interface SearchSimilarMatch {
  famousName: string;
  famousHouse: string;
  matchedProductSlug: string;
  matchedProductNameFa: string;
  similarityPercent: number;
}

export interface SearchResponsePayload {
  query: string;
  totalProducts: number;
  products: Array<{
    slug: string;
    nameEn: string;
    nameFa: string;
    gender: Gender;
    collectionNameFa: string;
    priceToman: number;
    image: string;
  }>;
  collections: CollectionSummary[];
  notes: NoteItem[];
  similarTo: SearchSimilarMatch[];
}

export interface FaqCategory {
  slug: string;
  labelFa: string;
}

export interface FaqItem {
  id: string;
  category: string;
  questionFa: string;
  answerFa: string;
}

export interface PolicyShippingRow {
  methodFa: string;
  etaFa: string;
  costToman: number;
  freeAboveThreshold: boolean;
}

export interface PolicyDocument {
  slug: string;
  titleFa: string;
  updatedAtJalali: string;
  shippingTable: PolicyShippingRow[];
  sections: Array<{
    id: string;
    headingFa: string;
    bodyFa: string;
  }>;
}