import Link from 'next/link';
import { SITE_URL, events, type EventItem } from '@/lib/site';
import { Img } from '@/components/site/Img';
import { Band, Container, SiteShell } from '@/components/site/ui';

function EventJsonLd({ e }: { e: EventItem }) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: e.title,
    description: e.summary,
    startDate: e.startISO,
    endDate: e.endISO,
    eventStatus: 'https://schema.org/EventScheduled',
    location: { '@type': 'Place', name: e.venue, address: { '@type': 'PostalAddress', streetAddress: e.address, addressCountry: 'MY' } },
    image: `${SITE_URL}${e.image}`,
    url: `${SITE_URL}${e.path}`,
    organizer: { '@type': 'Organization', name: 'Engkodok Games', url: SITE_URL },
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />;
}

export default function EventDetailPage({ slug }: { slug: string }) {
  const index = events.findIndex((e) => e.slug === slug);
  const e = events[index];
  // events is newest first: the next item in the array is the earlier event.
  const earlier = events[index + 1];
  const later = events[index - 1];

  return (
    <SiteShell active="events">
      <EventJsonLd e={e} />
      <Container className="flex flex-col gap-7 pb-14 pt-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link href="/events/" className="font-extrabold underline underline-offset-4">← Event archive</Link>
          <span className="rounded-full bg-ink px-3.5 py-1.5 text-[13px] font-bold text-white">This event has passed.</span>
        </div>
        <div className="flex flex-wrap items-center gap-10">
          <div className="flex min-w-0 flex-[1.3_1_520px] flex-col gap-4">
            <div className="flex flex-wrap gap-2">
              <span className="chip uppercase" style={{ background: e.band }}>{e.kindLabel}</span>
              <span className="chip bg-card tracking-normal">{e.range}</span>
            </div>
            <h1 className="display m-0 text-[clamp(52px,7vw,104px)] leading-[0.86]">{e.title}</h1>
            <p className="m-0 text-[17px] font-bold">{e.venue}<span className="font-normal text-muted"> · {e.city}</span></p>
          </div>
          <div className="max-w-[440px] flex-[1_1_320px] rotate-2 rounded-[22px] border-2 border-ink bg-card p-2.5 shadow-ink-lg">
            <Img
              src={e.image}
              alt={`${e.title} poster`}
              loading="eager"
              className={`aspect-square w-full rounded-[14px] ${e.imageContain ? 'bg-card object-contain p-6' : 'bg-ink object-cover'}`}
            />
          </div>
        </div>
      </Container>

      <Band>
        <Container className="flex flex-wrap items-start gap-10 py-16">
          <div className="flex min-w-0 flex-[1.6_1_560px] flex-col gap-5">
            {e.body.map((p) => <p key={p} className="m-0 text-[17px] leading-[1.7] text-[#2A2640]">{p}</p>)}
            {e.facts.length ? (
              <ul className="m-0 flex list-none flex-wrap gap-2.5 p-0">
                {e.facts.map((f) => <li key={f} className="rounded-xl border-2 border-ink bg-pop px-3.5 py-2.5 text-sm font-bold">{f}</li>)}
              </ul>
            ) : null}
            {e.steps.length ? (
              <div className="overflow-hidden rounded-[20px] border-2 border-ink">
                <h2 className="display m-0 border-b-2 border-ink bg-band-violet px-5 py-3 text-[26px]">{e.stepsTitle}</h2>
                <ol className="m-0 list-none p-0">
                  {e.steps.map((s) => (
                    <li key={s.t} className="flex gap-4 border-t-[1.5px] border-line px-5 py-4 first:border-t-0">
                      <span className="grid h-[34px] w-[34px] flex-none place-items-center rounded-[10px] border-2 border-ink bg-pop font-extrabold" aria-hidden="true">{s.n}</span>
                      <span className="text-[15px] leading-relaxed">{s.t}</span>
                    </li>
                  ))}
                </ol>
              </div>
            ) : null}
            {e.links.length ? (
              <div className="flex flex-col gap-3">
                <p className="m-0 text-sm font-semibold text-muted">Registration has closed. Original forms, kept for reference:</p>
                <div className="flex flex-wrap gap-3">
                  {e.links.map((l) => <a key={l.href} href={l.href} target="_blank" rel="noopener" className="btn btn-light">{l.label} ↗</a>)}
                </div>
              </div>
            ) : null}
            {e.note ? <p className="m-0 text-sm text-muted">{e.note}</p> : null}
          </div>
          <aside className="flex min-w-0 flex-[1_1_320px] flex-col gap-4">
            <div className="overflow-hidden rounded-[20px] border-2 border-ink shadow-ink">
              <h2 className="m-0 border-b-2 border-ink bg-pop px-4 py-2.5 text-xs font-extrabold tracking-[0.08em]">DETAILS</h2>
              <dl className="m-0 grid grid-cols-[auto_1fr] gap-x-3 gap-y-2.5 p-4 text-[15px]">
                <dt className="font-bold">Start</dt><dd className="m-0">{e.start}</dd>
                <dt className="font-bold">End</dt><dd className="m-0">{e.end}</dd>
                <dt className="font-bold">Organizer</dt><dd className="m-0">Engkodok Games</dd>
              </dl>
            </div>
            <div className="overflow-hidden rounded-[20px] border-2 border-ink">
              <h2 className="m-0 border-b-2 border-ink bg-band-violet px-4 py-2.5 text-xs font-extrabold tracking-[0.08em]">VENUE</h2>
              <div className="flex flex-col gap-2 p-4 text-[15px] leading-relaxed">
                <strong>{e.venue}</strong>
                <span className="text-muted">{e.address}</span>
              </div>
            </div>
          </aside>
        </Container>
      </Band>

      <Container className="pb-[72px] pt-12">
        <nav aria-label="Other events" className="flex flex-wrap justify-between gap-4">
          {earlier ? (
            <a href={earlier.path} className="lift flex max-w-[520px] flex-[1_1_300px] flex-col gap-1 rounded-2xl border-2 border-ink bg-card px-5 py-4 shadow-ink-sm">
              <span className="text-xs font-extrabold tracking-[0.08em] text-accent">← EARLIER</span>
              <span className="text-[17px] font-extrabold">{earlier.title}</span>
            </a>
          ) : <span />}
          {later ? (
            <a href={later.path} className="lift ml-auto flex max-w-[520px] flex-[1_1_300px] flex-col gap-1 rounded-2xl border-2 border-ink bg-card px-5 py-4 text-right shadow-ink-sm">
              <span className="text-xs font-extrabold tracking-[0.08em] text-accent">LATER →</span>
              <span className="text-[17px] font-extrabold">{later.title}</span>
            </a>
          ) : null}
        </nav>
      </Container>
    </SiteShell>
  );
}
