import Link from 'next/link';
import { company, promoGalleries } from '@/lib/site';
import { Img } from '@/components/site/Img';
import HeroSlider from '@/components/site/HeroSlider';
import { Band, Container, SectionHeading, SiteShell } from '@/components/site/ui';

function Gallery({ g, index }: { g: (typeof promoGalleries)[number]; index: number }) {
  const cols = g.cols === 2 ? 'grid-cols-[repeat(auto-fit,minmax(340px,1fr))]' : 'grid-cols-[repeat(auto-fit,minmax(280px,1fr))]';
  return (
    <>
      <SectionHeading num={String(index + 1).padStart(2, '0')} title={g.title} />
      <div className={`grid gap-6 ${cols}`}>
        {g.items.map((item, k) => (
          <div key={`${item.src}-${k}`} className="overflow-hidden rounded-[18px] border-2 border-ink bg-card shadow-ink">
            <Img
              src={item.src}
              alt={item.alt}
              sizes="(max-width: 768px) 92vw, 600px"
              className="aspect-[636/324] w-full object-cover"
            />
          </div>
        ))}
      </div>
      <div className="mt-[30px] flex justify-end">
        <Link href="/product/" className="btn btn-light lift">View more</Link>
      </div>
    </>
  );
}

export default function HomePage() {
  const [opened, closed, sale] = promoGalleries;
  return (
    <SiteShell active="home">
      <HeroSlider />

      <Band>
        <Container className="py-[72px]">
          <Gallery g={opened} index={0} />
        </Container>
      </Band>

      <Container className="py-20">
        <Gallery g={closed} index={1} />
      </Container>

      <Band>
        <Container className="py-[72px]">
          <Gallery g={sale} index={2} />
        </Container>
      </Band>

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
            <p className="m-0 text-[17px] leading-[1.7] text-muted">
              We previously distributed Bushiroad products in Malaysia and still hold limited inventory from that period. Check inventory before marking an older release as available.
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
