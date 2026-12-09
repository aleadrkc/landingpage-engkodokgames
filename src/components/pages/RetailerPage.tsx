import Link from 'next/link';
import { RETAILER_SIGNUP_URL } from '@/lib/site';
import { Band, Container, PageIntro, SectionHeading, SiteShell } from '@/components/site/ui';

const steps = [
  { n: '1', title: 'Form', text: 'Fill in the business sign-up form directly online.', icon: 'M7 3h7l4 4v14H7zM14 3v4h4M10 12h5M10 16h5', pop: false },
  { n: '2', title: 'Confirmation', text: 'Get a confirmation from our sales team.', icon: 'M5 12l4 4 10-10', pop: false },
  { n: '3', title: 'Retailer', text: 'Start your journey as our retail partner.', icon: 'M4 10h16v10H4zM3 10l2-6h14l2 6M10 20v-5h4v5', pop: false },
  { n: '✦', title: 'Sign up now', text: 'The business sign-up form lives on Betobee.', icon: 'M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1 1M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1-1', pop: true },
];

const perks = [
  { n: '01', band: '#D9D2FF', title: 'Sell', text: 'Stock nanoblock, Nailoong, Suplay collectibles and Kadokawa anime merchandise.' },
  { n: '02', band: '#FFD6E8', title: 'Marketing', text: 'Receive marketing support to run in-store events and promotions.' },
  { n: '03', band: '#FFE100', title: 'Pre-order', text: 'Be eligible to join our pre-order program for new releases.' },
];

export default function RetailerPage() {
  return (
    <SiteShell active="retailer">
      <PageIntro
        kicker="Retail partner program"
        title="Retailer"
        intro={<p className="m-0">Engkodok Games is a Malaysian wholesale distributor supplying toys, collectibles and anime merchandise to retailers nationwide. Sign up in three steps.</p>}
        actions={<a href={RETAILER_SIGNUP_URL} target="_blank" rel="noopener" className="btn btn-accent lift">Register on Betobee ↗</a>}
      />

      <Band>
        <Container className="py-[72px]">
          <SectionHeading num="01" title="Sign-up process" />
          <ol className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-5 p-0">
            {steps.map((s) => (
              <li key={s.title} className={`flex flex-col gap-3.5 rounded-[20px] border-2 border-ink p-6 shadow-ink ${s.pop ? 'bg-pop' : 'bg-card'}`}>
                <div className="flex items-center justify-between">
                  <span className="display text-[56px] leading-[0.8]" aria-hidden="true">{s.n}</span>
                  <span className="grid h-14 w-14 place-items-center rounded-[14px] border-2 border-ink bg-card">
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#14121F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={s.icon} /></svg>
                  </span>
                </div>
                <h3 className="m-0 text-[22px] font-extrabold">{s.title}</h3>
                <p className="m-0 text-[15px] leading-relaxed text-muted">{s.text}</p>
                {s.pop ? <a href={RETAILER_SIGNUP_URL} target="_blank" rel="noopener" className="btn btn-light lift mt-auto self-start">Registration link ↗</a> : null}
              </li>
            ))}
          </ol>
        </Container>
      </Band>

      <Container className="py-[72px]">
        <SectionHeading num="02" title="Partner perks" />
        <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-6">
          {perks.map((p) => (
            <article key={p.title} className="flex flex-col overflow-hidden rounded-[20px] border-2 border-ink bg-card">
              <span className="border-b-2 border-ink px-4 py-2.5 text-xs font-extrabold uppercase tracking-[0.08em]" style={{ background: p.band }}>Perk {p.n}</span>
              <div className="flex flex-col gap-3 p-6">
                <h3 className="display m-0 text-[40px] leading-[0.9]">{p.title}</h3>
                <p className="m-0 text-[15px] leading-relaxed text-muted">{p.text}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-12 flex flex-wrap items-center justify-between gap-5 rounded-[22px] bg-ink px-9 py-8 text-ground">
          <div>
            <h3 className="m-0 mb-1.5 text-2xl font-extrabold">Ready to start?</h3>
            <p className="m-0 text-[15px] text-subtle">Fill in the business sign-up form and our sales team will confirm.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={RETAILER_SIGNUP_URL} target="_blank" rel="noopener" className="btn btn-pop">Registration link ↗</a>
            <Link href="/contact/" className="btn border-ground bg-transparent text-ground shadow-none">Ask us first</Link>
          </div>
        </div>
      </Container>
    </SiteShell>
  );
}
