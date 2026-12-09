import Link from 'next/link';
import { archiveLines, company } from '@/lib/site';
import { Img } from '@/components/site/Img';
import { Container, SectionHeading, SiteShell } from '@/components/site/ui';

export default function AboutPage() {
  return (
    <SiteShell active="about">
      <Container className="flex flex-wrap items-center gap-12 pb-[72px] pt-8">
        <div className="flex min-w-0 flex-[1_1_520px] flex-col gap-5">
          <span className="chip self-start bg-card text-[13px] font-bold tracking-normal">{company.legalName}</span>
          <h1 className="display m-0 text-[clamp(60px,8vw,120px)] leading-[0.86]">About <span className="highlight">Engkodok</span> Games</h1>
          <p className="m-0 max-w-[580px] text-[17px] leading-[1.7] text-muted">
            Engkodok Games Sdn Bhd is a Malaysian distributor based in Bangsar South, Kuala Lumpur. We supply toys, collectibles and anime merchandise to retailers nationwide.
          </p>
          <div className="flex flex-wrap gap-3.5">
            <Link href="/product/" className="btn btn-pop lift">Explore our brands</Link>
            <Link href="/retailer/" className="btn btn-light lift">Become a retailer</Link>
          </div>
        </div>
        <div className="relative min-w-0 flex-[1_1_420px]">
          <div className="rotate-2 rounded-[22px] border-2 border-ink bg-card p-2.5 shadow-ink-lg">
            <Img src="/images/AboutUsPic-1024x682.png" alt="Engkodok Games team at an event" className="aspect-[3/2] w-full rounded-[14px] object-cover" />
          </div>
        </div>
      </Container>

      <Container className="py-[72px]">
        <h2 className="display m-0 mb-4 text-[44px] leading-[0.92]">Our range</h2>
        <p className="m-0 max-w-[760px] text-[17px] leading-[1.7] text-muted">
          Our range spans nanoblock from Kawada, Nailoong from 7Impression, Kakawow, Heydolls, Letogoods and Hobbycase from Suplay, and anime merchandise from Kadokawa.
        </p>
      </Container>

      <Container className="flex flex-wrap items-center gap-10 py-[72px]">
        <div className="flex min-w-0 flex-[1.2_1_480px] flex-col">
          <SectionHeading num="02" title="Our trading card history" />
          <p className="m-0 max-w-[620px] text-[17px] leading-[1.7] text-muted">
            Some retailers first knew us through Cardfight!! Vanguard and Weiss Schwarz. We previously distributed Bushiroad products in Malaysia and still hold limited inventory from that period. Retailers looking for an older release are welcome to enquire.
          </p>
          <div className="mt-6 flex flex-wrap gap-3.5">
            <Link href="/product/" className="btn btn-pop lift">Explore our brands</Link>
            <Link href="/retailer/" className="btn btn-light lift">Become a retailer</Link>
          </div>
        </div>
        <div className="grid min-w-0 flex-[1_1_320px] gap-4">
          {archiveLines.map((l) => (
            <div key={l.id} className="grid h-[104px] place-items-center rounded-[18px] border-2 border-ink bg-card p-4">
              <Img src={l.logo} alt={`${l.name} logo`} className="max-h-[68px] max-w-[200px] object-contain" />
            </div>
          ))}
        </div>
      </Container>
    </SiteShell>
  );
}
