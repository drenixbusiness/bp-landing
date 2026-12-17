import type { MetadataRoute } from 'next';
import { abs } from '@/lib/site';

const PAGES: { path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'] }[] = [
  { path: '/', priority: 1, changeFrequency: 'weekly' },
  { path: '/owner-operators', priority: 0.9, changeFrequency: 'weekly' },
  { path: '/service', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/catalog', priority: 0.8, changeFrequency: 'daily' },
  { path: '/about', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/apply-now', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/privacy-policy', priority: 0.2, changeFrequency: 'yearly' },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map((p) => ({ url: abs(p.path), changeFrequency: p.changeFrequency, priority: p.priority }));
}
