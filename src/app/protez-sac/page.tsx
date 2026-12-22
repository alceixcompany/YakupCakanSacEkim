import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { regions } from '@/data/regions';
import { servicePages } from '@/data/services';
import { pageMetadata, getBreadcrumbSchema, SITE_URL } from '@/lib/seo';

export const metadata = pageMetadata({
  // SEO (ALCEIX): 'protez saç' kümesinin merkez sayfası — başlık/meta 'protez saç' + 'Kadıköy' (görünen metin aynı)
  title: 'Protez Saç Kadıköy ve Anadolu Yakası',
  description: 'Protez saç uygulaması, kesim ve bakım: Kadıköy Hasanpaşa merkezimizden Ataşehir, Üsküdar, Maltepe, Ümraniye, Kartal ve Pendik’e. Bölgenizi seçin.',
  path: '/protez-sac',
});

export default function RegionsHub() {
  const breadcrumb = getBreadcrumbSchema([{ name: 'Protez Saç Hizmet Bölgeleri', path: '/protez-sac' }]);
  // SEO (ALCEIX): ana hizmet sayfası için Service şeması (bölgeler src/data/regions.ts'ten)
  const serviceSchema = {
    '@context': 'https://schema.org', '@type': 'Service', name: 'Protez saç uygulaması', serviceType: 'Protez saç uygulaması, kesim ve bakım', url: `${SITE_URL}/protez-sac`,
    provider: { '@id': `${SITE_URL}/#organization` },
    areaServed: regions.map(r => ({ '@type': 'Place', name: `${r.name}, İstanbul` })),
    description: 'Kadıköy merkezimizden İstanbul geneline protez saç uygulaması, kesim ve bakım.',
  };
  return <main id="icerik">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema).replace(/</g, '\\u003c') }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb).replace(/</g, '\\u003c') }} />
    <section className="page-intro section">
      <div className="breadcrumb"><Link href="/">Ana sayfa</Link><span>/</span><span>Hizmet bölgeleri</span></div>
      <div className="eyebrow"><span className="tiny-line" />İSTANBUL ANADOLU YAKASI</div>
      <h1>Protez saç,<br /><em>size en yakın yerde.</em></h1>
      <p>Merkezimiz Kadıköy Hasanpaşa’da. Anadolu Yakası’nın dört bir yanından gelen danışanlarımıza protez saç uygulaması, kesim ve düzenli bakım hizmeti veriyoruz.</p>
    </section>
    <section className="services section">
      <div className="section-heading"><div><div className="eyebrow">HİZMETLERİMİZ</div><h2>Size uygun <em>uygulama.</em></h2></div><p>İhtiyacınıza göre<br />ayrıntılı bilgi alın.</p></div>
      <div className="service-list">{servicePages.map((s, i) => <Link className="service-row" href={`/${s.slug}`} key={s.slug}><span className="service-number">{String(i + 1).padStart(2, '0')}</span><h3>{s.name}</h3><p>{s.description}</p><span className="service-tag">{s.eyebrow}</span><span className="service-arrow"><ArrowUpRight size={25} strokeWidth={1.3} /></span></Link>)}</div>
    </section>
    <section className="services section">
      <div className="section-heading"><div><div className="eyebrow">HİZMET BÖLGELERİMİZ</div><h2>Bölgenizi <em>seçin.</em></h2></div><p>Her bölge için ulaşım bilgisi<br />ve sık sorulan sorular.</p></div>
      <div className="service-list">{regions.map((r, i) => <Link className="service-row" href={`/protez-sac/${r.slug}`} key={r.slug}><span className="service-number">{String(i + 1).padStart(2, '0')}</span><h3>{r.title}</h3><p>{r.description}</p><span className="service-tag">{r.name.toLocaleUpperCase('tr')}</span><span className="service-arrow"><ArrowUpRight size={25} strokeWidth={1.3} /></span></Link>)}</div>
    </section>
  </main>;
}
