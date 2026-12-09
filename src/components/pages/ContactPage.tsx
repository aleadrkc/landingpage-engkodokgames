'use client';

import Link from 'next/link';
import { Suspense, useState, type FormEvent } from 'react';
import { useSearchParams } from 'next/navigation';
import { RETAILER_SIGNUP_URL, brands, company } from '@/lib/site';
import { Container, SiteShell } from '@/components/site/ui';


export default function ContactPage() {
  return (
    <SiteShell active="contact">
      <Container className="flex flex-col gap-5 pb-12 pt-8">
        <span className="chip self-start bg-card text-[13px] font-bold tracking-normal">Retailers, brands and partners</span>
        <h1 className="display m-0 text-[clamp(64px,9vw,132px)] leading-[0.85]">Contact us</h1>
      </Container>

      <Container className="flex flex-wrap items-start gap-7 pb-[88px]">
        <Suspense fallback={<EnquiryForm />}>
          <PrefilledForm />
        </Suspense>

        <div className="flex min-w-0 flex-[1_1_360px] flex-col gap-5">
          <div className="tone flex flex-col gap-4 rounded-3xl border-2 border-ink bg-accent p-8 text-white">
            <h2 className="display m-0 text-[44px] leading-[0.9]">Our office</h2>
            <a href={company.phoneHref} className="flex items-center gap-3.5 rounded-[14px] border-2 border-ink bg-card px-4 py-3.5 font-extrabold text-ink">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" /></svg>
              {company.phone}
            </a>
            <a href={`mailto:${company.email}`} className="flex items-center gap-3.5 rounded-[14px] border-2 border-ink bg-card px-4 py-3.5 font-extrabold text-ink">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>
              {company.email}
            </a>
            <div className="flex items-start gap-3.5 rounded-[14px] border-2 border-ink bg-card px-4 py-3.5 font-semibold leading-normal text-ink">
              <svg className="mt-0.5 flex-none" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg>
              <address className="not-italic">
                {company.addressLines.map((l) => <span key={l} className="block">{l}</span>)}
              </address>
            </div>
            <a
              href="https://maps.google.com/?q=The+Vertical+Suites+Bangsar+South+Kuala+Lumpur"
              target="_blank"
              rel="noopener"
              className="btn btn-pop self-start"
            >
              Get directions ↗
            </a>
          </div>
          <div className="flex flex-col gap-3 rounded-3xl border-2 border-ink bg-pop px-7 py-6">
            <p className="m-0 text-base font-extrabold">Registering as a retailer?</p>
            <p className="m-0 text-[15px] text-muted">If you would like to register instead, you can fill in our online form.</p>
            <div className="flex flex-wrap gap-3">
              <a href={RETAILER_SIGNUP_URL} target="_blank" rel="noopener" className="btn btn-light lift">Register ↗</a>
              <Link href="/retailer/" className="px-1 py-3 font-extrabold underline underline-offset-4">How it works</Link>
            </div>
          </div>
        </div>
      </Container>
    </SiteShell>
  );
}


/** Reads ?brand= (static export: needs a Suspense boundary) and seeds the message. */
function PrefilledForm() {
  const param = useSearchParams().get('brand');
  let seed = '';
  if (param === 'bushiroad') seed = 'I am looking for an older Bushiroad release: ';
  else {
    const match = brands.find((b) => b.id === param);
    if (match) seed = `I would like to ask about ${match.name}: `;
  }
  return <EnquiryForm key={param ?? 'none'} initialMessage={seed} />;
}

function EnquiryForm({ initialMessage = '' }: { initialMessage?: string }) {
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const body = [`Name: ${data.get('name')}`, `Email: ${data.get('email')}`, '', String(data.get('message') ?? '')].join('\n');
    window.location.href = `mailto:${company.email}?subject=${encodeURIComponent('Website enquiry')}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <form onSubmit={onSubmit} className="flex min-w-0 flex-[1.4_1_520px] flex-col gap-5 rounded-3xl border-2 border-ink bg-card p-9 shadow-ink-lg">
      <h2 className="display m-0 text-[44px] leading-[0.9]">Send an enquiry</h2>
      <label className="flex flex-col gap-2 text-sm font-extrabold">
        Name
        <input name="name" required autoComplete="name" placeholder="Enter your name here" className="field" />
      </label>
      <label className="flex flex-col gap-2 text-sm font-extrabold">
        Email
        <input name="email" type="email" required autoComplete="email" placeholder="Enter your full email here" className="field" />
      </label>
      <label className="flex flex-col gap-2 text-sm font-extrabold">
        Message
        <textarea name="message" required rows={6} defaultValue={initialMessage} placeholder="Enter your message..." className="field resize-y" />
      </label>
      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" className="btn btn-pop lift">Send message</button>
        <p className="m-0 text-sm text-muted" aria-live="polite">
          {sent ? `Your email app should open with the message ready. If it does not, write to ${company.email}.` : 'Opens your email app with the message ready to send.'}
        </p>
      </div>
    </form>
  );
}
