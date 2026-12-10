import Link from 'next/link';
import { INVENTORY_URL, brands } from '@/lib/site';
import { Band, Container, PageIntro, SectionHeading, SiteShell } from '@/components/site/ui';

export default function ProductsPage() {
  return (
    <SiteShell active="product">
      <PageIntro
        kicker="Wholesale range"
        title="Products"
        intro={<p className="m-0">Our range spans nanoblock from Kawada, Nailoong from 7Impression, Kakawow, Heydolls, Letogoods and Hobbycase from Suplay, and anime merchandise from Kadokawa.</p>}
        actions={
          <>
            <a href={INVENTORY_URL} target="_blank" rel="noopener" className="btn btn-pop lift">Check live stock ↗</a>
            <Link href="/retailer/" className="btn btn-light lift">Become a retailer</Link>
          </>
        }
      />

      <Band>
        <Container className="py-[72px]">
          <SectionHeading num="01" title="Brands we supply" />
          <ul className="m-0 grid list-none p-0">
            {brands.map((b) => (
              <li key={b.id} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-t-2 border-ink py-4 last:border-b-2">
                <span className="display text-[34px] leading-none">{b.name}</span>
                <span className="text-[15px] font-semibold text-muted">
                  {b.principal === b.name ? 'Anime merchandise' : `From ${b.principal}`}
                </span>
                <Link href={`/contact/?brand=${b.id}`} className="text-sm font-extrabold underline underline-offset-4">Enquire →</Link>
              </li>
            ))}
          </ul>
        </Container>
      </Band>

    </SiteShell>
  );
}
