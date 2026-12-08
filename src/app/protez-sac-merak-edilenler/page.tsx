import Link from 'next/link';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { topFaqs } from '@/data/faqs';
import { whatsappLink } from '@/data/brand';
import { pageMetadata, getBreadcrumbSchema } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Protez Saç Hakkında En Çok Merak Edilenler',
  description: 'Protez saç nasıl kullanılır, duşta ne yapılmalı, bakımı nasıl yapılır, denize girilir mi? Protez saç hakkında en çok sorulan soruların yanıtları.',
  path: '/protez-sac-merak-edilenler',
});

const json = (data: unknown) => ({ __html: JSON.stringify(data).replace(/</g, '\\u003c') });

export default function TopQuestions() {
  const faqSchema = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: topFaqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a.join(' ') } })) };
  const breadcrumb = getBreadcrumbSchema([{ name: 'En Çok Merak Edilenler', path: '/protez-sac-merak-edilenler' }]);
  return <main id="icerik">
    <script type="application/ld+json" dangerouslySetInnerHTML={json(faqSchema)} />
    <script type="application/ld+json" dangerouslySetInnerHTML={json(breadcrumb)} />
    <section className="page-intro section">
      <div className="breadcrumb"><Link href="/">Ana sayfa</Link><span>/</span><span>En çok merak edilenler</span></div>
      <div className="eyebrow"><span className="tiny-line" />PROTEZ SAÇ REHBERİ</div>
      <h1>Protez saç hakkında<br /><em>en çok merak edilenler.</em></h1>
      <p>Kullanımdan duşa, bakımdan denize kadar danışanlarımızın bize en sık sorduğu soruları tek sayfada topladık. Sorunuzun yanıtı burada yoksa WhatsApp’tan yazın, hemen yanıtlayalım.</p>
      <div className="hero-actions"><a className="button primary" href={whatsappLink('Merhaba, protez saç hakkında bir sorum var.')} target="_blank" rel="noreferrer">WhatsApp’tan sor <MessageCircle size={19} /></a></div>
    </section>

    <section className="services section">
      <div className="section-heading"><div><div className="eyebrow">SORULAR</div><h2>Hızlıca <em>bulun.</em></h2></div><p>Bir soruya dokunun,<br />yanıtına gidin.</p></div>
      <div className="service-list">{topFaqs.map((f, i) => <a className="service-row" href={'#' + f.id} key={f.id}><span className="service-number">{String(i + 1).padStart(2, '0')}</span><h3>{f.q}</h3><span className="service-arrow"><ArrowUpRight size={25} strokeWidth={1.3} /></span></a>)}</div>
    </section>

    {topFaqs.map((f, i) => <section className="about section" id={f.id} key={f.id} style={{ scrollMarginTop: '96px' }}>
      <div className="about-copy">
        <div className="eyebrow">{String(i + 1).padStart(2, '0')} — MERAK EDİLENLER</div>
        <h2>{f.q}</h2>
        {f.a.map((p, j) => <p key={j} className={j === 0 ? 'lead' : undefined}>{p}</p>)}
        <a className="text-link" href={whatsappLink('Merhaba, "' + f.q + '" konusunda bilgi almak istiyorum.')} target="_blank" rel="noreferrer">Bu konuyu WhatsApp’tan sorun <MessageCircle size={17} /></a>
      </div>
    </section>)}

    <section className="home-care-banner section">
      <div><div className="eyebrow">İLK ADIM</div><h2>Size uygun sistemi <em>birlikte seçelim.</em></h2><p>Kadıköy’deki merkezimizde ücretsiz ön görüşme için WhatsApp’tan yazın. <Link href="/protez-sac-bakimi">Bakım rehberi</Link> · <Link href="/protez-sac">Hizmet bölgeleri</Link> · <Link href="/blog">Blog</Link></p></div>
      <a className="button primary" href={whatsappLink('Merhaba Yakup Bey, protez saç için ön görüşme randevusu almak istiyorum.')} target="_blank" rel="noreferrer">WhatsApp’tan randevu al <ArrowUpRight size={20} /></a>
    </section>
  </main>;
}
