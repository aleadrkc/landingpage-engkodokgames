import Link from 'next/link';
import { company } from '@/lib/site';
import HeroSlider from '@/components/site/HeroSlider';
import { Container, SiteShell } from '@/components/site/ui';

export default function HomePage() {
  return (
    <SiteShell active="home">
      <HeroSlider />

      <Container className="py-20">
        <div className="flex flex-wrap gap-9 rounded-3xl border-2 border-ink bg-card p-10 shadow-ink-lg">
          <div className="flex min-w-0 flex-[1.6_1_460px] flex-col gap-[18px]">
            <h2 className="display m-0 text-[52px] leading-[0.92]">About Engkodok Games</h2>
            <p className="m-0 text-[17px] leading-[1.7] text-muted">
              Engkodok Games Sdn Bhd is a Malaysian distributor based in Bangsar South, Kuala Lumpur. We supply toys, collectibles and anime merchandise to retailers nationwide.
            </p>
            <p className="m-0 text-[17px] leading-[1.7] text-muted">
              Our range spans nanoblock from Kawada, Nailoong from 7Impression, Kakawow, Heydolls, Letogoods and Hobbycase from Suplay, and anime merchandise from Kadokawa.
            </p>
            <div className="mt-1 flex flex-wrap gap-3.5">
              <Link href="/product/" className="btn btn-pop lift">Explore our brands</Link>
              <Link href="/retailer/" className="btn btn-light lift">Become a retailer</Link>
            </div>
          </div>
          <div className="flex min-w-0 flex-[1_1_320px] flex-col gap-2.5 rounded-[18px] bg-ink p-7 text-ground">
            <span className="text-xs font-extrabold tracking-[0.1em] text-pop">OFFICE</span>
            <address className="text-[15px] not-italic leading-[1.65]">{company.addressLines.join(', ')}</address>
            <a href={company.phoneHref} className="text-base font-extrabold">{company.phone}</a>
            <Link href="/contact/" className="mt-1.5 font-extrabold text-pop underline underline-offset-4">Contact us →</Link>
          </div>
        </div>
      </Container>
    </SiteShell>
  );
}
