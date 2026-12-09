'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { featuredNews, newsCategories, newsItems } from '@/lib/site';
import { Img } from '@/components/site/Img';
import { Band, Container, EmptyState, FilterGroup, PageIntro, SearchField, SectionHeading, SiteShell } from '@/components/site/ui';

type Cat = (typeof newsCategories)[number]['id'];

export default function NewsPage() {
  const [cat, setCat] = useState<Cat>('all');
  const [query, setQuery] = useState('');

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return newsItems.filter((n) => {
      if (cat !== 'all' && n.category !== cat) return false;
      if (!q) return true;
      return [n.title, n.body, n.game, n.date, ...n.tags].join(' ').toLowerCase().includes(q);
    });
  }, [cat, query]);

  return (
    <SiteShell active="news">
      <PageIntro
        kicker="Archive"
        title="News"
        intro={<p className="m-0">Release announcements from our time as Bushiroad distributor in Malaysia, kept here for reference. Selected releases may still be in limited stock.</p>}
        actions={<Link href="/product/#archive" className="btn btn-light lift">Browse the archive</Link>}
      />

      <Container className="pb-16">
        <article className="flex flex-wrap overflow-hidden rounded-3xl border-2 border-ink bg-card shadow-ink-lg">
          <Img src={featuredNews.image} alt="Cardfight!! Vanguard Bahasa Booster 01 media kit" className="aspect-video min-w-0 flex-[1.4_1_480px] border-ink object-cover md:border-r-2" />
          <div className="relative flex flex-[1_1_360px] flex-col justify-center gap-4 p-9">
            <span className="chip self-start bg-band-sky uppercase">{featuredNews.game}</span>
            <h2 className="display m-0 pr-24 text-[52px] leading-[0.9]">{featuredNews.title}</h2>
            <p className="m-0 text-base leading-relaxed text-muted">{featuredNews.body}</p>
          </div>
        </article>
      </Container>

      <Band>
        <Container className="flex flex-col gap-8 pb-20 pt-16">
          <SectionHeading num="01" title="Release log" />
          <div className="-mt-4 flex flex-wrap items-center gap-4">
            <SearchField id="news-search" label="Search news" value={query} onChange={setQuery} placeholder="Search releases, sets or nations" />
            <FilterGroup label="Filter news by game" options={newsCategories} value={cat} onChange={setCat} />
          </div>
          <p className="m-0 text-sm font-semibold text-muted" aria-live="polite">
            {shown.length} {shown.length === 1 ? 'post' : 'posts'}{query ? ` matching “${query}”` : ''}
          </p>
          {shown.length === 0 ? (
            <EmptyState>No posts match your search. Try another word or clear the filter.</EmptyState>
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
