import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import AboutPage from '@/components/pages/AboutPage';
import ArchiveProductPage from '@/components/pages/ArchiveProductPage';
import ContactPage from '@/components/pages/ContactPage';
import EventDetailPage from '@/components/pages/EventDetailPage';
import EventsPage from '@/components/pages/EventsPage';
import HomePage from '@/components/pages/HomePage';
import NewsPage from '@/components/pages/NewsPage';
import ProductsPage from '@/components/pages/ProductsPage';
import RetailerPage from '@/components/pages/RetailerPage';
import { SITE_URL, allRouteKeys, archiveDetails, company, eventRoutes, events, mainPages, routeAliases } from '@/lib/site';

type Params = { slug?: string[] };


function normalize(slug?: string[]) {
  return (slug ?? []).join('/').replace(/^\/+|\/+$/g, '');
}

export function generateStaticParams() {
  return allRouteKeys.map((key) => ({ slug: key ? key.split('/') : undefined }));
}

const pageMeta: Record<(typeof mainPages)[number], { title?: string; description: string }> = {
  '': {
    description:
      'Malaysian wholesale distributor in Bangsar South, Kuala Lumpur, supplying nanoblock, Nailoong, Kakawow, Heydolls, Letogoods, Hobbycase and Kadokawa anime merchandise to retailers nationwide.',
  },
  product: {
    title: 'Our Brands',
    description:
      'Brands distributed by Engkodok Games: nanoblock by Kawada, Nailoong by 7Impression, Kakawow, Heydolls, Letogoods and Hobbycase from Suplay, and Kadokawa anime merchandise. Limited Bushiroad archive stock.',
  },
  retailer: {
    title: 'Become a Retailer',
    description:
      'Stock toys, collectibles and anime merchandise as an Engkodok Games retail partner. Register on Betobee, get marketing support and join our pre-order program.',
  },
  news: {
    title: 'News Archive',
    description: 'Archived release announcements from Engkodok Games, including Cardfight!! Vanguard and Weiss Schwarz releases in Malaysia.',
  },
  events: {
    title: 'Event Archive',
    description: 'Past tournaments, learn-to-play sessions and festivals organised by Engkodok Games across Malaysia.',
  },
  about: {
    title: 'About',
    description:
      'Engkodok Games Sdn Bhd is a Malaysian distributor based in Bangsar South, Kuala Lumpur, supplying toys, collectibles and anime merchandise to retailers nationwide.',
  },
  contact: {
    title: 'Contact',
    description: `Contact Engkodok Games at The Vertical Suites, Bangsar South, Kuala Lumpur. Call ${company.phone} or send a retailer or brand enquiry.`,
  },
};

function resolve(key: string) {
  const target = routeAliases[key] ?? key;
  if ((mainPages as readonly string[]).includes(target)) return { kind: 'main' as const, key: target as (typeof mainPages)[number] };
  if (eventRoutes[key]) return { kind: 'event' as const, key: eventRoutes[key] };
  if (archiveDetails[key]) return { kind: 'archive' as const, key };
  return null;
}

function canonicalPath(key: string) {
  const r = resolve(key);
  if (r?.kind === 'main') return r.key ? `/${r.key}/` : '/';
  if (r?.kind === 'event') return events.find((e) => e.slug === r.key)!.path;
  return `/${key}/`;
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const key = normalize(slug);
  const r = resolve(key);
  if (!r) return {};

  let title: string | undefined;
  let description: string;
  let image = company.logo;

  if (r.kind === 'main') {
    ({ title, description } = pageMeta[r.key]);
  } else if (r.kind === 'event') {
    const e = events.find((ev) => ev.slug === r.key)!;
    title = `${e.title} (archive)`;
    description = e.summary;
    image = e.image;
  } else {
    const p = archiveDetails[r.key];
    title = `${p.code} (archive)`;
    description = `${p.code}, ${p.line}. Archived Bushiroad release; limited stock may remain, check inventory before ordering.`;
    image = p.image;
  }

  const url = `${SITE_URL}${canonicalPath(key)}`;
  const images = [{ url: `${SITE_URL}${image}` }];
  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: url },
    openGraph: { ...(title ? { title } : {}), description, url, siteName: company.name, type: 'website', images },
    twitter: { card: 'summary_large_image', ...(title ? { title } : {}), description, images: images.map((i) => i.url) },
  };
}

export default async function Page({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const key = normalize(slug);
  const r = resolve(key);
  if (!r) notFound();

  if (r.kind === 'event') return <EventDetailPage slug={r.key} />;
  if (r.kind === 'archive') return <ArchiveProductPage routeKey={r.key} />;

  switch (r.key) {
    case '': return <HomePage />;
    case 'product': return <ProductsPage />;
    case 'retailer': return <RetailerPage />;
    case 'news': return <NewsPage />;
    case 'events': return <EventsPage />;
    case 'about': return <AboutPage />;
    case 'contact': return <ContactPage />;
  }
}
