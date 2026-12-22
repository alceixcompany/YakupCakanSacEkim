import ServiceLanding from '@/components/hair/ServiceLanding';
import { getServicePage } from '@/data/services';
import { pageMetadata } from '@/lib/seo';

const page = getServicePage('protez-sac-uygulamasi')!;
export const metadata = pageMetadata({ title: page.title, description: page.description, path: `/${page.slug}` });
export default function Page() { return <ServiceLanding page={page} />; }
