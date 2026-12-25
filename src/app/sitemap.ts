import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/seo';
import { assertPostsReadable, getPublishedPosts } from '@/lib/publicContent';
import { regions } from '@/data/regions';
import { servicePages } from '@/data/services';
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  await assertPostsReadable();
  const posts = await getPublishedPosts();
  return [...['', '/hakkimizda', '/galeri', '/protez-sac-bakimi', '/protez-sac', '/protez-sac-merak-edilenler', '/blog', '/iletisim', '/gizlilik-politikasi'].map(path => ({ url: `${SITE_URL}${path}`, changeFrequency: 'monthly' as const, priority: path === '' ? 1 : .7 })), ...servicePages.map(service => ({ url: `${SITE_URL}/${service.slug}`, changeFrequency: 'monthly' as const, priority: .9 })), ...regions.map(region => ({ url: `${SITE_URL}/protez-sac/${region.slug}`, changeFrequency: 'monthly' as const, priority: .8 })), ...posts.map(post => ({ url: `${SITE_URL}/blog/${post.slug}`, ...(Number.isNaN(Date.parse(post.modifiedDate || post.publishedDate)) ? {} : { lastModified: new Date(post.modifiedDate || post.publishedDate) }), changeFrequency: 'monthly' as const, priority: .6 }))];
}
