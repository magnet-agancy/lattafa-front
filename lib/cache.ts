export const CACHE_PROFILES = {
  home: 'hours',
  catalog: 'catalog',
  product: 'catalog',
  editorial: 'days',
  static: 'max',
} as const;

export const CACHE_TAGS = {
  home: () => 'home',
  perfumes: () => 'perfumes',
  perfume: (slug: string) => `perfume:${slug}`,
  reviews: (slug: string) => `reviews:${slug}`,
  catalogBase: () => 'catalog:base',
  catalogFacets: () => 'catalog:facets',
  collections: () => 'collections',
  collection: (slug: string) => `collection:${slug}`,
  families: () => 'families',
  family: (slug: string) => `family:${slug}`,
  season: (slug: string) => `season:${slug}`,
  giftSets: () => 'gift-sets',
  faq: () => 'faq',
  policies: () => 'policies',
  policy: (slug: string) => `policy:${slug}`,
  blog: () => 'blog',
  blogPost: (slug: string) => `blog:${slug}`,
} as const;