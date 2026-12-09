'use client';

import { useMemo, useState } from 'react';
import { eventKinds, events } from '@/lib/site';
import { Band, Container, EmptyState, EventCard, FilterGroup, PageIntro, SearchField, SectionHeading, SiteShell } from '@/components/site/ui';

type Kind = (typeof eventKinds)[number]['id'];

export default function EventsPage() {
  const [kind, setKind] = useState<Kind>('all');
  const [query, setQuery] = useState('');

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return events.filter((e) => {
      if (kind !== 'all' && e.kind !== kind) return false;
      if (!q) return true;
      return [e.title, e.venue, e.city, e.address, e.summary, e.range].join(' ').toLowerCase().includes(q);
    });
  }, [kind, query]);

  return (
    <SiteShell active="events">
      <PageIntro
        kicker="Archive"
        title="Events"
        intro={<p className="m-0">Vanguard Masters Cup stops, Bushiroad festivals and learn-to-play booths we organised across Malaysia. There are no upcoming events.</p>}
      />

      <Band>
        <Container className="flex flex-col gap-7 pb-20 pt-16">
          <SectionHeading num="01" title="Past events" />
          <div className="-mt-4 flex flex-wrap items-center gap-4">
            <SearchField id="events-search" label="Find events" value={query} onChange={setQuery} placeholder="Find events by name, venue or city" />
            <FilterGroup label="Filter events by type" options={eventKinds} value={kind} onChange={setKind} />
          </div>
          <p className="m-0 text-sm font-semibold text-muted" aria-live="polite">
            {shown.length} {shown.length === 1 ? 'event' : 'events'}{query ? ` matching “${query}”` : ''}
          </p>
          {shown.length === 0 ? (
            <EmptyState>No events match your search.</EmptyState>
          ) : (
            shown.map((e) => <EventCard key={e.slug} event={e} />)
          )}
        </Container>
      </Band>
    </SiteShell>
  );
}
