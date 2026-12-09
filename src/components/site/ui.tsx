import type { ReactNode } from 'react';
import type { ArchiveProduct, EventItem } from '@/lib/site';
import { Footer } from './Footer';
import { Header } from './Header';
import { Img } from './Img';

export function SiteShell({ active, children }: { active: string; children: ReactNode }) {
  return (
    <div className="overflow-x-clip">
      <Header active={active} />
      <main id="content">{children}</main>
      <Footer />
    </div>
  );
}

export function Container({ className = '', children }: { className?: string; children: ReactNode }) {
  return <div className={`mx-auto w-full max-w-[1280px] px-6 ${className}`}>{children}</div>;
}

/** Full-bleed white band with ink rules, used to alternate sections. */
export function Band({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <section className={`border-y-2 border-ink bg-card ${className}`}>{children}</section>;
}

export function SectionHeading({ num, title, id, children }: { num: string; title: ReactNode; id?: string; children?: ReactNode }) {
  return (
    <div className="mb-9 flex flex-wrap items-end justify-between gap-5">
      <div className="flex items-baseline gap-4">
        <span className="display text-[28px] text-accent" aria-hidden="true">{num}</span>
        <h2 id={id} className="display m-0 text-[clamp(44px,5.4vw,76px)] leading-[0.9]">{title}</h2>
      </div>
      {children}
    </div>
  );
}

export function PageIntro({ kicker, title, intro, actions, aside }: { kicker: string; title: ReactNode; intro?: ReactNode; actions?: ReactNode; aside?: ReactNode }) {
  return (
    <Container className="flex flex-wrap items-center gap-12 pb-16 pt-8">
      <div className="flex min-w-0 flex-[1.3_1_520px] flex-col gap-5">
        <span className="chip self-start bg-card text-[13px] font-bold tracking-normal">{kicker}</span>
        <h1 className="display m-0 text-[clamp(64px,9vw,132px)] leading-[0.85]">{title}</h1>
        {intro ? <div className="max-w-[580px] text-[17px] leading-[1.65] text-muted">{intro}</div> : null}
        {actions ? <div className="flex flex-wrap gap-3.5">{actions}</div> : null}
      </div>
      {aside ? <div className="relative min-w-0 flex-[1_1_380px]">{aside}</div> : null}
    </Container>
  );
}

export function Sticker({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <span className={`burst display absolute grid place-items-center text-center leading-[0.95] ${/\bbg-/.test(className) ? '' : 'bg-pop'} ${className}`} aria-hidden="true">
      {children}
    </span>
  );
}

export function FilterGroup<T extends string>({ label, options, value, onChange }: { label: string; options: readonly { id: T; label: string }[]; value: T; onChange: (v: T) => void }) {
  return (
    <div role="group" aria-label={label} className="segmented">
      {options.map((o) => (
        <button key={o.id} type="button" aria-pressed={value === o.id} onClick={() => onChange(o.id)}>
          {o.label}
        </button>
      ))}
    </div>
  );
}

export function SearchField({ id, label, value, onChange, placeholder }: { id: string; label: string; value: string; onChange: (v: string) => void; placeholder: string }) {
  return (
    <div className="relative min-w-0 flex-[1_1_280px]">
      <label htmlFor={id} className="sr-only">{label}</label>
      <svg className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-3.5-3.5" />
      </svg>
      <input id={id} type="search" value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} className="field min-h-[52px] bg-card pl-12" />
    </div>
  );
}

export function EmptyState({ children }: { children: ReactNode }) {
  return <p className="m-0 rounded-2xl border-2 border-dashed border-ink bg-ground px-6 py-10 text-center text-base font-semibold text-muted">{children}</p>;
}

export function ArchiveProductCard({ item }: { item: ArchiveProduct }) {
  const Tag = item.href ? 'a' : 'article';
  return (
    <Tag {...(item.href ? { href: item.href } : {})} className={`flex h-full flex-col overflow-hidden rounded-[18px] border-2 border-ink bg-card shadow-ink ${item.href ? 'lift' : ''}`}>
      <span className="flex items-center justify-between gap-2 border-b-2 border-ink px-3.5 py-2.5 text-xs font-extrabold uppercase tracking-[0.06em]" style={{ background: item.band }}>
        {item.game}
        <span className="whitespace-nowrap rounded-full border-[1.5px] border-ink bg-card px-2.5 py-0.5 text-[11px]">Limited stock</span>
      </span>
      <Img src={item.image} alt={item.name} className="aspect-[16/10] w-full border-b-2 border-ink object-cover" />
      <span className="flex-1 px-4 pb-1.5 pt-4 text-lg font-extrabold leading-tight">{item.name}</span>
      <span className="flex justify-between gap-2 px-4 pb-4 text-sm text-muted">
        {item.line}
        {item.href ? <span className="font-extrabold text-ink underline underline-offset-4">Details →</span> : null}
      </span>
    </Tag>
  );
}

export function EventCard({ event }: { event: EventItem }) {
  return (
    <article className="flex flex-wrap gap-6 rounded-[22px] border-2 border-ink bg-card p-5 shadow-ink">
      <div className="flex w-[112px] flex-none flex-col items-center gap-0.5 self-start rounded-2xl border-2 border-ink bg-pop px-2 py-3.5 text-center">
        <span className="text-[13px] font-extrabold tracking-[0.1em]">{event.month}</span>
        <span className="display text-[44px] leading-[0.9]">{event.days}</span>
        <span className="text-xs font-semibold">{event.year}</span>
      </div>
      <a href={event.path} className={`block aspect-square flex-[0_1_200px] overflow-hidden rounded-[14px] border-2 border-ink ${event.imageContain ? 'bg-card p-4' : 'bg-ink'}`} tabIndex={-1} aria-hidden="true">
        <Img src={event.image} alt="" className={`h-full w-full ${event.imageContain ? 'object-contain' : 'object-cover'}`} />
      </a>
      <div className="flex min-w-0 flex-[1_1_320px] flex-col gap-2.5">
        <div className="flex flex-wrap gap-2">
          <span className="chip border-[1.5px] uppercase" style={{ background: event.band }}>{event.kindLabel}</span>
          <span className="chip border-[1.5px] font-bold tracking-normal">{event.range}</span>
        </div>
        <h3 className="display m-0 text-[38px] leading-[0.92]"><a href={event.path} className="hover:underline">{event.title}</a></h3>
        <p className="m-0 text-sm font-bold">{event.venue}<span className="font-normal text-muted"> · {event.city}</span></p>
        <p className="m-0 text-sm leading-relaxed text-muted">{event.summary}</p>
        <a href={event.path} className="mt-1 self-start font-extrabold underline underline-offset-4">Read more →</a>
      </div>
    </article>
  );
}
