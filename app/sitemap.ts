import { MetadataRoute } from 'next';
import { SERVICES_DATA, PROJECTS_DATA } from '@/lib/data/initial-data';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://gardon.com.co';

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1.0,
    },
  ];

  return staticPages;
}
