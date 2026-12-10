'use client';

import { useMemo, useState } from 'react';
import { events } from '@/lib/site';
import { Band, Container, EmptyState, EventCard, PageIntro, SearchField, SectionHeading, SiteShell } from '@/components/site/ui';

export default function EventsPage() {
  const [query, setQuery] = useState('');

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return events.filter((e) => {
      if (!q) return true;
      return [e.title, e.venue, e.city, e.address, e.summary, e.range].join(' ').toLowerCase().includes(q);
    });
  }, [query]);

  return (
    <SiteShell active="events">
      <PageIntro
        kicker="Events"
        title="Events"
        intro={<p className="m-0">There are no upcoming events.</p>}
      />

      <Band>
        <Container className="flex flex-col gap-7 pb-20 pt-16">
          <SectionHeading num="01" title="Events" />
          <div className="-mt-4 flex flex-wrap items-center gap-4">
            <SearchField id="events-search" label="Find events" value={query} onChange={setQuery} placeholder="Find events by name, venue or city" />
          </div>
          <p className="m-0 text-sm font-semibold text-muted" aria-live="polite">
            {shown.length} {shown.length === 1 ? 'event' : 'events'}{query ? ` matching “${query}”` : ''}
          </p>
          {shown.length === 0 ? (
            <EmptyState>{query ? 'No events match your search.' : 'No events yet.'}</EmptyState>
          ) : (
            shown.map((e) => <EventCard key={e.slug} event={e} />)
          )}
        </Container>
      </Band>
    </SiteShell>
  );
}
