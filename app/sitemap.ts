import type { MetadataRoute } from 'next';
import { getArticles } from '@/lib/articles';
import { site } from '@/lib/site';

export const dynamic = 'force-static';
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${site.url}/` },
    { url: `${site.url}/articles/` },
    ...getArticles().map(a => ({ url: `${site.url}/articles/${a.slug}/`, lastModified: a.date })),
  ];
}
