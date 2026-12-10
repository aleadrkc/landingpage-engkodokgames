'use client';

import { useMemo, useState } from 'react';
import { newsItems } from '@/lib/site';
import { Img } from '@/components/site/Img';
import { Band, Container, EmptyState, PageIntro, SearchField, SectionHeading, SiteShell } from '@/components/site/ui';

export default function NewsPage() {
  const [query, setQuery] = useState('');

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return newsItems.filter((n) => {
      if (!q) return true;
      return [n.title, n.body, n.game, n.date, ...n.tags].join(' ').toLowerCase().includes(q);
    });
  }, [query]);

  return (
    <SiteShell active="news">
      <PageIntro
        kicker="News"
        title="News"
        intro={<p className="m-0">Latest news from Engkodok Games.</p>}
      />

      <Band>
        <Container className="flex flex-col gap-8 pb-20 pt-16">
          <SectionHeading num="01" title="Latest news" />
          <div className="-mt-4 flex flex-wrap items-center gap-4">
            <SearchField id="news-search" label="Search news" value={query} onChange={setQuery} placeholder="Search news" />
          </div>
          <p className="m-0 text-sm font-semibold text-muted" aria-live="polite">
            {shown.length} {shown.length === 1 ? 'post' : 'posts'}{query ? ` matching “${query}”` : ''}
          </p>
          {shown.length === 0 ? (
            <EmptyState>{query ? 'No posts match your search. Try another word.' : 'No news yet.'}</EmptyState>
          ) : (
            shown.map((n) => (
              <article key={n.id} className="flex flex-wrap gap-7 rounded-[22px] border-2 border-ink bg-card p-5 shadow-ink">
                <div className="grid min-w-0 flex-[1_1_360px] grid-cols-[repeat(auto-fit,minmax(150px,1fr))] content-start gap-2.5">
                  {n.images.map((im) => (
                    <Img key={im.src} src={im.src} alt={im.alt} className={`w-full rounded-xl border-2 border-ink bg-ground object-cover ${im.square ? 'aspect-square' : 'aspect-video'}`} />
                  ))}
                </div>
                <div className="flex min-w-0 flex-[1.2_1_380px] flex-col gap-3 px-1 py-2">
                  <div className="flex flex-wrap gap-2">
                    <span className="chip uppercase" style={{ background: n.band }}>{n.game}</span>
                    <span className="chip bg-pop tracking-normal">{n.date}</span>
                  </div>
                  <h3 className="display m-0 text-[40px] leading-[0.92]">{n.title}</h3>
                  <p className="m-0 text-[15px] leading-relaxed text-muted">{n.body}</p>
                  {n.tags.length ? (
                    <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
                      {n.tags.map((t) => <li key={t} className="rounded-lg border-[1.5px] border-ink px-2.5 py-1 text-[13px] font-semibold">{t}</li>)}
                    </ul>
                  ) : null}
                </div>
              </article>
            ))
          )}
        </Container>
      </Band>
    </SiteShell>
  );
}
