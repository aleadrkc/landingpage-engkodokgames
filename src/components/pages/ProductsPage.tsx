import Link from 'next/link';
import { INVENTORY_URL, archiveLines, archiveProducts, brands } from '@/lib/site';
import { Img } from '@/components/site/Img';
import { ArchiveProductCard, Band, Container, PageIntro, SectionHeading, SiteShell } from '@/components/site/ui';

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

      <section id="archive" className="scroll-mt-28">
        <Container className="py-[72px]">
          <SectionHeading num="02" title="Trading card archive" />
          <p className="m-0 mb-10 max-w-[760px] text-base leading-relaxed text-muted">
            We previously distributed Bushiroad products in Malaysia and still have limited stock from selected earlier releases. Check the inventory site before ordering, as an item listed here is not a guarantee it is available.{' '}
            <Link href="/contact/?brand=bushiroad" className="font-extrabold text-ink underline underline-offset-4">Enquire about stock</Link>
          </p>
          <div className="flex flex-col gap-14">
            {archiveLines.map((l) => (
              <div key={l.id} className="flex flex-col gap-6">
                <div className="grid h-[88px] w-[240px] place-items-center rounded-2xl border-2 border-ink bg-card p-3">
                  <Img src={l.logo} alt={l.name} className="max-h-[60px] max-w-[200px] object-contain" />
                </div>
                <div className="grid grid-cols-[repeat(auto-fill,minmax(270px,1fr))] gap-7">
                  {archiveProducts[l.id].map((p) => <ArchiveProductCard key={p.name} item={p} />)}
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </SiteShell>
  );
}
