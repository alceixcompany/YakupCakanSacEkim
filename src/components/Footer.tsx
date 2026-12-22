"use client";
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { FiInstagram as Instagram } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import SiteBrand from './hair/SiteBrand';
import { business, formatPhone, maps, navigation, whatsapp } from '@/data/brand';
export default function Footer() {
  const pathname = usePathname();
  if (pathname.startsWith('/admin')) return null;
  const instagram = business.instagram;
  return <div data-site-footer>
      <section className="contact section" id="iletisim"><div className="contact-top"><SiteBrand /><h2>Kadıköy’de, <em>bir kahveye bekleriz.</em></h2></div><div className="contact-grid"><div><div className="eyebrow">BİZİ ZİYARET EDİN</div><p>{business.address}</p><a href={maps} target="_blank" rel="noreferrer" className="text-link">Yol tarifi al <ArrowUpRight size={17} /></a></div><div><div className="eyebrow">İLETİŞİMDE KALALIM</div><a className="contact-tel" href={"tel:" + business.phone}>{formatPhone(business.phone)}</a><a className="contact-tel" href={"tel:" + business.secondPhone}>{formatPhone(business.secondPhone)}</a></div><div><div className="eyebrow">HİKÂYEMİZE KATILIN</div><a href={instagram} target="_blank" rel="noreferrer" className="social-link"><Instagram size={20} /> Instagram <ArrowUpRight size={18} /></a><a href={whatsapp} target="_blank" rel="noreferrer" className="social-link"><MessageCircle size={20} /> WhatsApp <ArrowUpRight size={18} /></a></div></div><div style={{ marginTop: 40, borderRadius: 16, overflow: 'hidden', border: '1px solid rgba(127,127,127,.25)' }}><iframe title="Yakup Çakan Protez Saç Merkezi Google Haritalar konumu" src={'https://www.google.com/maps?q=' + encodeURIComponent(business.fullName + ', ' + business.address) + '&hl=tr&z=16&output=embed'} width="100%" height="360" style={{ border: 0, display: 'block' }} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen /></div></section>

    <div className="footer-navigation"><div className="section">{navigation.map(item => <Link key={item.href} href={item.href}>{item.label}</Link>)}<Link href="/erkek-protez-sac">Erkek Protez Saç</Link><Link href="/kadin-protez-sac">Kadın Protez Saç</Link><Link href="/protez-sac-uygulamasi">Uygulama Süreci</Link><Link href="/protez-sac">Hizmet Bölgeleri</Link><Link href="/protez-sac-merak-edilenler">Merak Edilenler</Link></div></div>
    <footer><span>© {new Date().getFullYear()} Yakup Çakan Protez Saç Merkezi</span><span>KENDİNE YENİDEN MERHABA.</span><a href="https://www.alceix.com/" target="_blank" rel="nofollow noopener" className="privacy-link">Hakları Alceix tarafından saklıdır</a><Link href="/gizlilik-politikasi" className="privacy-link">Gizlilik</Link><a href="#icerik">Başa dön <ArrowUpRight size={14} /></a></footer>
    <a className="floating-whatsapp" href="https://wa.me/905078736383?text=Merhabalar%2C%20protez%20sa%C3%A7%20uygulamas%C4%B1%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum." target="_blank" rel="noreferrer" aria-label="WhatsApp üzerinden iletişime geç" style={{ background: '#25D366', color: '#ffffff', borderColor: '#25D366' }}><FaWhatsapp size={28} aria-hidden="true" /><span>Bir sorunuz mu var?</span></a>
</div>;
}
