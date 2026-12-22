import Link from 'next/link';
import { ArrowUpRight, MapPin, MessageCircle, Phone } from 'lucide-react';
import { business, formatPhone, maps, whatsappLink } from '@/data/brand';
import { servicePages, type ServicePage } from '@/data/services';
import { regions } from '@/data/regions';
import { SITE_URL, getBreadcrumbSchema } from '@/lib/seo';

const json = (data: unknown) => ({ __html: JSON.stringify(data).replace(/</g, '\\u003c') });

export default function ServiceLanding({ page }: { page: ServicePage }) {
  const url = `${SITE_URL}/${page.slug}`;
  const schema = [
    { '@context': 'https://schema.org', '@type': 'Service', name: page.name, serviceType: 'Protez saç uygulaması', url, description: page.description, provider: { '@id': `${SITE_URL}/#organization` }, areaServed: { '@type': 'City', name: 'İstanbul' } },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: page.faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
    getBreadcrumbSchema([{ name: 'Protez Saç', path: '/protez-sac' }, { name: page.name, path: `/${page.slug}` }]),
  ];
  return <main id="icerik">
    <script type="application/ld+json" dangerouslySetInnerHTML={json(schema)} />
    <section className="page-intro section">
      <div className="breadcrumb"><Link href="/">Ana sayfa</Link><span>/</span><Link href="/protez-sac">Protez saç</Link><span>/</span><span>{page.name}</span></div>
      <div className="eyebrow"><span className="tiny-line" />{page.eyebrow}</div>
      <h1>{page.h1[0]}<br /><em>{page.h1[1]}</em></h1>
      <p>{page.intro}</p>
      <div className="hero-actions"><a className="button primary" href={whatsappLink(page.message)} target="_blank" rel="noreferrer">WhatsApp’tan randevu al <ArrowUpRight size={20} /></a><a className="text-link" href={'tel:' + business.phone}>{formatPhone(business.phone)} <Phone size={17} /></a></div>
    </section>
    <section className="about section">
      <div className="about-copy">
        {page.sections.map(section => <div key={section.title} style={{ marginBottom: 44 }}>
          <h2 style={{ fontSize: 'clamp(1.6rem, 3vw, 2.2rem)', lineHeight: 1.2, marginBottom: 14 }}>{section.title}</h2>
          {section.paragraphs.map(text => <p key={text}>{text}</p>)}
          {section.list && <ul style={{ listStyle: 'disc', paddingLeft: 20, marginTop: 14, lineHeight: 1.9 }}>{section.list.map(item => <li key={item}>{item}</li>)}</ul>}
        </div>)}
        <p><MapPin size={16} /> {business.address}</p>
        <a href={maps} target="_blank" rel="noreferrer" className="text-link">Yol tarifi al <ArrowUpRight size={18} /></a>
      </div>
    </section>
    <section className="faq-section section">
      <div className="faq-intro"><div className="eyebrow">SIK SORULANLAR</div><h2>{page.name} <em>hakkında.</em></h2><p>Aklınızdaki diğer sorular için bize yazın.</p><a href={whatsappLink(page.message)} target="_blank" rel="noreferrer" className="text-link">Bize bir soru sorun <MessageCircle size={18} /></a></div>
      <div className="faq-list">{page.faqs.map(([q, a]) => <details className="faq-item" key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
    </section>
    <ProtezSacLinks current={page.slug} />
  </main>;
}

/** Hizmet ve bölge sayfalarına iç linkler; hizmet sayfalarında ve blog yazılarının altında kullanılır. */
export function ProtezSacLinks({ current }: { current?: string }) {
  return <section className="home-care-banner section">
    <div><div className="eyebrow">PROTEZ SAÇ HİZMETLERİ</div><h2>Size uygun olanı <em>birlikte bulalım.</em></h2>
      <p>{servicePages.filter(s => s.slug !== current).map((s, i) => <span key={s.slug}>{i > 0 && ' · '}<Link href={`/${s.slug}`}>{s.name}</Link></span>)} · <Link href="/protez-sac">Protez saç Kadıköy</Link> · <Link href="/protez-sac-bakimi">Protez saç bakım rehberi</Link></p>
      <p>{regions.map((r, i) => <span key={r.slug}>{i > 0 && ' · '}<Link href={`/protez-sac/${r.slug}`}>{r.name}</Link></span>)}</p></div>
    <a className="button primary" href={'tel:' + business.phone}><Phone size={18} /> {formatPhone(business.phone)}</a>
  </section>;
}
