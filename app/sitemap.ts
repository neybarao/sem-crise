import type { MetadataRoute } from 'next';
import { GUIDES } from '@/src/lib/guides';
import { SITE_URL } from '@/src/lib/site';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/` },
    { url: `${SITE_URL}/guias/` },
    ...GUIDES.map((guide) => ({
      url: `${SITE_URL}/guias/${guide.slug}/`,
      lastModified: guide.updated,
    })),
  ];
}
