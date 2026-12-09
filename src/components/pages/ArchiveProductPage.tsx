import Link from 'next/link';
import { INVENTORY_URL, archiveDetails } from '@/lib/site';
import { Img } from '@/components/site/Img';
import { Container, SiteShell } from '@/components/site/ui';

export default function ArchiveProductPage({ routeKey }: { routeKey: string }) {
  const p = archiveDetails[routeKey];
  return (
    <SiteShell active="product">
      <Container className="flex flex-col gap-7 pb-20 pt-6">
        <Link href="/product/#archive" className="self-start font-extrabold underline underline-offset-4">← Trading card archive</Link>
        <div className="flex flex-wrap items-center gap-10">
          <div className="flex min-w-0 flex-[1_1_440px] flex-col gap-4">
            <span className="chip self-start bg-band-violet uppercase">{p.line}</span>
            <h1 className="display m-0 text-[clamp(56px,8vw,112px)] leading-[0.86]">{p.code}</h1>
            <p className="m-0 max-w-[560px] text-[17px] leading-[1.7] text-muted">
              A release from our time as Bushiroad distributor in Malaysia. We still hold limited stock from selected earlier releases, so check the inventory site or ask our team before ordering.
            </p>
            <div className="flex flex-wrap gap-3.5">
              <a href={INVENTORY_URL} target="_blank" rel="noopener" className="btn btn-pop lift">Check inventory ↗</a>
              <Link href="/contact/?brand=bushiroad" className="btn btn-light lift">Enquire</Link>
            </div>
          </div>
          <div className="min-w-0 flex-[1.2_1_480px] rounded-[22px] border-2 border-ink bg-card p-2.5 shadow-ink-lg">
            <Img src={p.image} alt={`${p.code} product art`} loading="eager" className="aspect-video w-full rounded-[14px] object-cover" />
          </div>
        </div>
      </Container>
    </SiteShell>
  );
}
