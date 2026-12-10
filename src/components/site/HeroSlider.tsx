'use client';

import { useEffect, useState } from 'react';
import { INVENTORY_URL, company, heroSlides } from '@/lib/site';
import { Img } from '@/components/site/Img';
import Link from 'next/link';

const INTERVAL = 6000;

function Arrow({ dir, onClick }: { dir: 'prev' | 'next'; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={dir === 'prev' ? 'Previous slide' : 'Next slide'}
      className={`absolute top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 cursor-pointer place-items-center rounded-xl border-2 border-ink bg-pop shadow-ink-sm ${dir === 'prev' ? 'left-3.5' : 'right-3.5'} max-sm:h-10 max-sm:w-10`}
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d={dir === 'prev' ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'} />
      </svg>
    </button>
  );
}

export default function HeroSlider() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = heroSlides.length;
  const go = (k: number) => setI((k + n) % n);
  const slide = heroSlides[i] as (typeof heroSlides)[number] | undefined;

  useEffect(() => {
    if (n < 2 || paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = window.setInterval(() => setI((c) => (c + 1) % n), INTERVAL);
    return () => window.clearInterval(t);
  }, [paused, n]);

  const pad = (x: number) => String(x).padStart(2, '0');

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured releases"
      className="mx-auto flex max-w-[1280px] flex-wrap items-stretch gap-7 px-6 pb-[72px] pt-6"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <h1 className="sr-only">Engkodok Games – toy, collectible and anime merchandise distributor, Malaysia</h1>

      <div className="flex min-w-0 flex-[1.55_1_560px] flex-col gap-4">
        <div className="tone-light relative aspect-[16/10] overflow-hidden rounded-3xl border-2 border-ink bg-ink shadow-ink-lg">
          {slide ? (
            <>
              {/* Blurred copy of the active slide fills any letterboxing, so banners and portrait posters both fit. */}
              <Img src={slide.img} alt="" aria-hidden="true" loading="eager" className="absolute inset-0 h-full w-full scale-[1.15] object-cover opacity-45 blur-[18px]" />
              <div className="absolute inset-0 flex items-center justify-center px-[72px] py-[22px] max-sm:px-14">
                <Img
                  key={slide.img}
                  src={slide.img}
                  alt={slide.title}
                  loading={i === 0 ? 'eager' : 'lazy'}
                  sizes="(max-width: 768px) 90vw, 720px"
                  className="max-h-full max-w-full rounded-lg object-contain shadow-[0_10px_30px_rgba(0,0,0,0.35)]"
                />
              </div>
              {n > 1 ? (
                <>
                  <Arrow dir="prev" onClick={() => go(i - 1)} />
                  <Arrow dir="next" onClick={() => go(i + 1)} />
                </>
              ) : null}
            </>
          ) : (
            <div className="absolute inset-0 grid place-items-center">
              <span className="display text-[clamp(28px,4vw,48px)] text-white/60">No slides yet</span>
            </div>
          )}
        </div>
        {n > 1 ? (
          <div role="group" aria-label="Choose slide" className="flex gap-1.5">
            {heroSlides.map((s, k) => (
              <button
                key={s.img}
                type="button"
                aria-label={`Go to slide ${k + 1}: ${s.title}`}
                aria-current={k === i}
                onClick={() => go(k)}
                className={`h-3.5 min-w-0 flex-1 cursor-pointer rounded-full border-2 border-ink p-0 ${k === i ? 'bg-pop' : 'bg-card'}`}
              />
            ))}
          </div>
        ) : null}
      </div>

      <div className="tone relative flex min-w-0 flex-[1_1_340px] flex-col gap-4 rounded-3xl border-2 border-ink bg-card p-[30px] shadow-ink-lg">
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          {slide ? <span className="rounded-full bg-ink px-3 py-1.5 text-xs font-extrabold tracking-[0.06em] text-white">{pad(i + 1)} / {pad(n)}</span> : null}
          <span className="text-xs font-extrabold tracking-[0.08em] text-muted">WHOLESALE DISTRIBUTOR · MALAYSIA</span>
        </div>
        <div className="flex flex-col gap-3.5 bg-card pr-2" aria-live="polite">
          {slide ? (
            <>
              <div className="flex flex-wrap gap-2">
                <span className="chip uppercase" style={{ background: slide.band }}>{slide.game}</span>
                <span className="chip bg-pop uppercase">{slide.kind}</span>
              </div>
              <h2 className="display m-0 text-[clamp(38px,4vw,56px)] leading-[0.92]">{slide.title}</h2>
              <p className="m-0 text-[15px] leading-[1.65] text-muted">{slide.note}</p>
            </>
          ) : (
            <>
              <h2 className="display m-0 text-[clamp(38px,4vw,56px)] leading-[0.92]">{company.name}</h2>
              <p className="m-0 text-[15px] leading-[1.65] text-muted">{company.tagline}.</p>
            </>
          )}
        </div>
        <div className="flex flex-wrap gap-3">
          <a href={INVENTORY_URL} target="_blank" rel="noopener" className="btn btn-pop lift">Check inventory ↗</a>
          <Link href="/contact/" className="btn btn-light lift">Enquire</Link>
        </div>
        <p className="m-0 mt-auto border-t-2 border-ink bg-card pt-4 text-sm leading-relaxed text-muted">
          Engkodok Games supplies toys, collectibles and anime merchandise to retailers nationwide.{' '}
          <Link href="/retailer/" className="font-extrabold text-ink underline underline-offset-4">Become a retailer</Link>
        </p>
      </div>
    </section>
  );
}
