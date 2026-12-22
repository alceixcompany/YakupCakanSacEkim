// GEO (ALCEIX): ChatGPT, Perplexity, Gemini gibi üretken arama motorları için /llms.txt.
// İçerik yalnızca sitede zaten yayınlanan bilgilerden (data/brand, data/regions, data/faqs, blog) üretilir.
import { SITE_URL, SEO_CONFIG } from '@/lib/seo';
import { business, formatPhone } from '@/data/brand';
import { regions } from '@/data/regions';
import { servicePages } from '@/data/services';
import { topFaqs } from '@/data/faqs';
import { getPublishedPosts } from '@/lib/publicContent';

export const revalidate = 86400;

export async function GET() {
  const url = (path: string) => `${SITE_URL}${path}`;
  let posts: Awaited<ReturnType<typeof getPublishedPosts>> = [];
  try { posts = await getPublishedPosts(); } catch { posts = []; }

  const body = [
    `# ${business.fullName}`,
    '',
    `> ${SEO_CONFIG.fullDescription}`,
    '',
    '## İletişim',
    `- Adres: ${business.address}`,
    `- Telefon: ${formatPhone(business.phone)}${business.secondPhone ? ` / ${formatPhone(business.secondPhone)}` : ''}`,
    `- WhatsApp: https://wa.me/${business.phone.replace(/\D/g, '')}`,
    ...(business.instagram ? [`- Instagram: ${business.instagram}`] : []),
    '',
    '## Ana sayfalar',
    `- [Ana sayfa](${url('/')}): ${SEO_CONFIG.shortDescription}`,
    `- [Protez saç hizmet bölgeleri](${url('/protez-sac')}): Kadıköy merkezimizden Anadolu Yakası'na protez saç uygulaması, kesim ve bakım.`,
    `- [Protez saç bakım rehberi](${url('/protez-sac-bakimi')})`,
    `- [En çok merak edilenler](${url('/protez-sac-merak-edilenler')})`,
    `- [Hakkımızda](${url('/hakkimizda')})`,
    `- [Galeri](${url('/galeri')})`,
    `- [Blog](${url('/blog')})`,
    `- [İletişim](${url('/iletisim')})`,
    '',
    '## Hizmetler',
    ...servicePages.map(s => `- [${s.title}](${url(`/${s.slug}`)}): ${s.description}`),
    '',
    '## Hizmet bölgeleri',
    ...regions.map(r => `- [${r.title}](${url(`/protez-sac/${r.slug}`)}): ${r.description}`),
    '',
    '## Sık sorulan sorular',
    ...topFaqs.map(f => `- [${f.q}](${url(`/protez-sac-merak-edilenler#${f.id}`)})`),
    ...(posts.length ? ['', '## Blog yazıları', ...posts.map(p => `- [${p.title}](${url(`/blog/${p.slug}`)})${p.excerpt ? `: ${p.excerpt}` : ''}`)] : []),
    '',
    '## Optional',
    `- [Sitemap](${url('/sitemap.xml')})`,
    '',
  ].join('\n');

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=3600, s-maxage=86400' },
  });
}
