import type { MetadataRoute } from 'next';
import { products } from '@/lib/products';

const siteUrl = 'https://grovejointindia.com';
const staticRoutes = [
  '',
  '/about',
  '/products',
  '/certificate',
  '/global-presence',
  '/contact',
  '/request-quote',
];

export default function sitemap(): MetadataRoute.Sitemap {
  const staticEntries = staticRoutes.map((route) => ({
    url: `${siteUrl}${route}`,
    changeFrequency: route === '' || route === '/products' ? 'weekly' as const : 'monthly' as const,
    priority: route === '' ? 1 : route === '/products' ? 0.9 : 0.6,
  }));

  const productEntries = products.map((product) => ({
    url: `${siteUrl}/products/${product.model.toLowerCase()}`,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  return [...staticEntries, ...productEntries];
}
