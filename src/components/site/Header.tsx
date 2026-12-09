'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { company, navItems } from '@/lib/site';
import { Img } from './Img';

export function Header({ active }: { active: string }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <>
      <a href="#content" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-ink focus:px-4 focus:py-2 focus:text-white">
        Skip to content
      </a>
      <header className="sticky top-0 z-40 bg-ground/95 backdrop-blur">
        <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-4 px-6 py-4">
          <Link href="/" className="flex shrink-0 items-center gap-3" aria-label={`${company.name} home`}>
            <Img src={company.logo} alt="" width={44} height={47} className="h-[47px] w-11" loading="eager" />
            <span className="display text-[26px] leading-none tracking-[0.02em]">{company.name}</span>
          </Link>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-0.5 rounded-[14px] border-2 border-ink bg-card p-[5px] text-sm font-bold">
              {navItems.map((item) => {
                const current = item.id === active;
                return (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      aria-current={current ? 'page' : undefined}
                      {...(item.external ? { target: '_blank', rel: 'noopener' } : {})}
                      className={`block rounded-[9px] px-3 py-2.5 ${current ? 'bg-ink text-white' : 'hover:bg-ground'}`}
                    >
                      {item.label}
                      {item.external ? <span aria-hidden="true"> ↗</span> : null}
                      {item.external ? <span className="sr-only"> (opens in new tab)</span> : null}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <Link href="/retailer/" className="btn btn-accent lift hidden lg:inline-flex">Become a retailer</Link>

          <button
            type="button"
            className="btn btn-light lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? 'Close' : 'Menu'}
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
              {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>

        {open ? (
          <nav id="mobile-menu" aria-label="Mobile" className="border-t-2 border-ink bg-card lg:hidden">
            <ul className="mx-auto flex max-w-[1280px] flex-col gap-1 px-6 py-4 text-base font-bold">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    aria-current={item.id === active ? 'page' : undefined}
                    {...(item.external ? { target: '_blank', rel: 'noopener' } : {})}
                    className={`block rounded-xl px-4 py-3 ${item.id === active ? 'bg-ink text-white' : 'hover:bg-ground'}`}
                  >
                    {item.label}
                    {item.external ? ' ↗' : ''}
                  </a>
                </li>
              ))}
              <li className="pt-2">
                <Link href="/retailer/" className="btn btn-pop w-full">Become a retailer</Link>
              </li>
            </ul>
          </nav>
        ) : null}
      </header>
    </>
  );
}
