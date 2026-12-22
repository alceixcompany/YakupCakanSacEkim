import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowUpRight, MapPin, Phone, MessageCircle } from 'lucide-react';
import { regions, getRegion } from '@/data/regions';
import { business, formatPhone, maps, whatsapp, whatsappLink } from '@/data/brand';
import { SITE_URL, pageMetadata, getBreadcrumbSchema } from '@/lib/seo';

export const dynamicParams = false;
export function generateStaticParams() { return regions.map(r => ({ bolge: r.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ bolge: string }> }) {
  const region = getRegion((await params).bolge);
  if (!region) return {};
  return pageMetadata({ title: region.title, description: region.description, path: `/protez-sac/${region.slug}` });
}

const services: [string, string][] = [
  ['Protez saç uygulaması', 'Saç yapınıza, yüzünüze ve beklentinize göre planlanan kişisel bir uygulama süreci.'],
  ['Kesim ve şekillendirme', 'Saç sisteminizle bütünleşen, günlük stilinize uyan bir kesim.'],
  ['Protez saç bakımı', 'Saç sisteminizin düzenli temizliği, bakımı ve yenilenmesi için planlı takip.'],
];

const json = (data: unknown) => ({ __html: JSON.stringify(data).replace(/</g, '\\u003c') });

export default async function RegionPage({ params }: { params: Promise<{ bolge: string }> }) {
  const region = getRegion((await params).bolge);
  if (!region) notFound();
  const url = `${SITE_URL}/protez-sac/${region.slug}`;
  const serviceSchema = {
    '@context': 'https://schema.org', '@type': 'Service', name: `${region.name} protez saç uygulaması`, serviceType: 'Protez saç uygulaması ve bakımı', url,
    provider: { '@id': `${SITE_URL}/#organization` },
    areaServed: { '@type': 'Place', name: `${region.name}, İstanbul` },
    description: region.description,
  };
  const faqSchema = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: region.faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) };
  const breadcrumb = getBreadcrumbSchema([{ name: 'Protez Saç Hizmet Bölgeleri', path: '/protez-sac' }, { name: region.title, path: `/protez-sac/${region.slug}` }]);
  const near = region.neighbours.map(getRegion).filter(Boolean);
  return <main id="icerik">
    <script type="application/ld+json" dangerouslySetInnerHTML={json(serviceSchema)} />
    <script type="application/ld+json" dangerouslySetInnerHTML={json(faqSchema)} />
    <script type="application/ld+json" dangerouslySetInnerHTML={json(breadcrumb)} />
    <section className="page-intro section">
      <div className="breadcrumb"><Link href="/">Ana sayfa</Link><span>/</span><Link href="/protez-sac">Hizmet bölgeleri</Link><span>/</span><span>{region.name}</span></div>
      <div className="eyebrow"><span className="tiny-line" />{region.name.toLocaleUpperCase('tr')} / İSTANBUL</div>
      <h1>{region.name} protez saç,<br /><em>size özel.</em></h1>
      <p>{region.intro}</p>
      <div className="hero-actions"><a className="button primary" href={whatsappLink(`Merhaba Yakup Bey, ${region.from} geliyorum, protez saç için randevu almak istiyorum.`)} target="_blank" rel="noreferrer">WhatsApp’tan randevu al <ArrowUpRight size={20} /></a><a className="text-link" href={whatsapp} target="_blank" rel="noreferrer">WhatsApp’tan sorun <MessageCircle size={17} /></a></div>
    </section>

    <section className="about section">
      <div className="about-copy">
        <div className="eyebrow">{region.from.toLocaleUpperCase('tr')} GELENLER İÇİN</div>
        <h2>{region.title}</h2>
        <p className="lead">{region.detail}</p>
        <h3>{region.from} merkezimize ulaşım</h3>
        <p>{region.route}</p>
        <p><MapPin size={16} /> {business.address}</p>
        <a href={maps} target="_blank" rel="noreferrer" className="text-link">Yol tarifi al <ArrowUpRight size={18} /></a>
      </div>
    </section>

    <section className="services section">
      <div className="section-heading"><div><div className="eyebrow">HİZMETLERİMİZ</div><h2>{region.name} için <em>protez saç hizmetleri.</em></h2></div><p>İlk görüşmeden düzenli bakıma,<br />her adımda yanınızdayız.</p></div>
      <div className="service-list">{services.map(([title, text], i) => <a className="service-row" href={whatsappLink(`Merhaba Yakup Bey, ${region.from} geliyorum, protez saç için randevu almak istiyorum.`)} target="_blank" rel="noreferrer" key={title}><span className="service-number">0{i + 1}</span><h3>{title}</h3><p>{text}</p><span className="service-tag">{region.name.toLocaleUpperCase('tr')}</span><span className="service-arrow"><ArrowUpRight size={25} strokeWidth={1.3} /></span></a>)}</div>
    </section>

    <section className="faq-section section">
      <div className="faq-intro"><div className="eyebrow">SIK SORULANLAR</div><h2>{region.name} protez saç <em>hakkında.</em></h2><p>Aklınızdaki diğer sorular için bize yazın.</p><a href={whatsapp} target="_blank" rel="noreferrer" className="text-link">Bize bir soru sorun <MessageCircle size={18} /></a></div>
      <div className="faq-list">{region.faqs.map(([q, a]) => <details className="faq-item" key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
    </section>

    <section className="home-care-banner section">
      <div><div className="eyebrow">YAKIN BÖLGELER</div><h2>Diğer <em>hizmet bölgelerimiz.</em></h2><p>{near.map((r, i) => <span key={r!.slug}>{i > 0 && ' · '}<Link href={`/protez-sac/${r!.slug}`}>{r!.name} protez saç</Link></span>)} · <Link href="/erkek-protez-sac">Erkek protez saç</Link> · <Link href="/kadin-protez-sac">Kadın protez saç</Link> · <Link href="/protez-sac-bakimi">Protez saç bakım rehberi</Link></p></div>
      <a className="button primary" href={'tel:' + business.phone}><Phone size={18} /> {formatPhone(business.phone)}</a>
    </section>
  </main>;
}
