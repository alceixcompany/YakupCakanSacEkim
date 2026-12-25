import Page from '@/components/hair/Page';
import { getHairArticleCards, getHairGallery } from '@/lib/hair/content';
import { homeFaqs } from '@/data/home-faqs';

// AEO (ALCEIX): ana sayfada görünen SSS için FAQPage şeması
const faqSchema = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: homeFaqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) };
export const dynamic = 'force-dynamic';
export default async function Home() {
  const [articles, gallery] = await Promise.all([getHairArticleCards(), getHairGallery()]);
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, '\\u003c') }} /><Page articles={articles.filter(article => article.featured).slice(0, 3)} gallery={gallery} /></>;
}
