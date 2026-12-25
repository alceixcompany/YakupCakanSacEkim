import { cache } from 'react';
import { getPublishedGallery, getPublishedPosts } from '@/lib/publicContent';
import { photos, type BrandPhoto } from './media';
import { readingTime, type Article } from './blog';

function photoFor(src: string, title: string, type: string, id: string): BrandPhoto {
  const original = photos.find(photo => src.startsWith(`/images/editorial/${photo.id}-`));
  return original ? { ...original, recordId: id, title, type } : { id, title, type, alt: title, width: 1200, height: 1500, maxWidth: 1200, src };
}
export const getHairArticles = cache(async (): Promise<Article[]> => (await getPublishedPosts()).map(post => {
  const sections: Article['sections'] = [];
  for (const paragraph of post.paragraphs) {
    if (paragraph.length < 120 && !/[.!?]$/.test(paragraph)) sections.push({ title: paragraph, paragraphs: [] });
    else {
      if (!sections.length) sections.push({ title: 'Yazıdan notlar', paragraphs: [] });
      sections[sections.length - 1].paragraphs.push(paragraph);
    }
  }
  return { slug: post.slug, title: post.title, category: post.category, excerpt: post.excerpt, image: 0, cover: photoFor(post.image, post.title, post.category, post.slug), sections, featured: post.featured };
}));
// SEO (ALCEIX): liste/kart için yazının metnini taşımayan hali. Aksi halde her sayfanın HTML'i
// bütün yazıların tam metnini içeriyor (~465 KB) ve sayfalar Google'a birbirinin kopyası gibi görünüyor.
const toCard = (article: Article): Article => ({ ...article, sections: [], minutes: readingTime(article) });
export const getHairArticleCards = cache(async (): Promise<Article[]> => (await getHairArticles()).map(toCard));

const words = (article: Article) => new Set(article.slug.split('-').filter(word => word.length > 2 && !['protez', 'sac', 'saca', 'sacla', 'ile', 'icin', 'nasil', 'mi', 'mu'].includes(word)));
/** Yazının tam metni + ilgili 3 yazının kartı: konu olarak en yakın 2 yazı ve sıradaki yazı (her yazı en az bir iç link alır). */
export const getArticleWithRelated = cache(async (slug: string): Promise<Article[]> => {
  const all = await getHairArticles();
  const index = all.findIndex(article => article.slug === slug);
  if (index < 0) return [];
  const own = words(all[index]);
  const score = (article: Article) => [...words(article)].filter(word => own.has(word)).length * 2 + (article.category === all[index].category ? 1 : 0);
  const next = [...all.slice(index + 1), ...all.slice(0, index)];
  const related = next.slice(0, 1);
  for (const article of [...next.slice(1)].sort((a, b) => score(b) - score(a)).slice(0, 2)) related.unshift(article);
  return [all[index], ...related.map(toCard)];
});
export const getHairGallery = cache(async (): Promise<BrandPhoto[]> => (await getPublishedGallery()).map(item => photoFor(item.src, item.title, item.tag, item.id)));
