import type { MetadataRoute } from 'next';

import { getAllPolicySlugs, getAllProductSlugs } from '@/lib/mock-api';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://lattafa.ir';

  const [productSlugs, policySlugs] = await Promise.all([
    getAllProductSlugs(),
    getAllPolicySlugs(),
  ]);

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${siteUrl}/`, changeFrequency: 'daily', priority: 1 },
    { url: `${siteUrl}/shop`, changeFrequency: 'daily', priority: 0.9 },
    {
      url: `${siteUrl}/scent-finder`,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${siteUrl}/authenticity`,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${siteUrl}/track-order`,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    { url: `${siteUrl}/about`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${siteUrl}/contact`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${siteUrl}/faq`, changeFrequency: 'weekly', priority: 0.7 },
  ];

  const productRoutes: MetadataRoute.Sitemap = productSlugs.map((slug) => ({
    url: `${siteUrl}/perfumes/${slug}`,
    changeFrequency: 'weekly',
    priority: 0.9,
  }));

  const policyRoutes: MetadataRoute.Sitemap = policySlugs.map((slug) => ({
    url: `${siteUrl}/policies/${slug}`,
    changeFrequency: 'yearly',
    priority: 0.4,
  }));

  return [...staticRoutes, ...productRoutes, ...policyRoutes];
}
