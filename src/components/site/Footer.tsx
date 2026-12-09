import { INVENTORY_URL, RETAILER_SIGNUP_URL, company } from '@/lib/site';
import { Img } from './Img';

const explore = [
  { label: 'Brands', href: '/product/' },
  { label: 'Inventory ↗', href: INVENTORY_URL, external: true },
  { label: 'News archive', href: '/news/' },
  { label: 'Event archive', href: '/events/' },
];
const companyLinks = [
  { label: 'About', href: '/about/' },
  { label: 'Become a retailer', href: '/retailer/' },
  { label: 'Retailer sign-up ↗', href: RETAILER_SIGNUP_URL, external: true },
  { label: 'Contact', href: '/contact/' },
];

export function Footer() {
  return (
    <footer className="bg-ink px-6 pb-7 pt-16 text-ground">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-10">
        <div className="flex flex-wrap justify-between gap-10">
          <div className="flex max-w-[360px] flex-[1_1_300px] flex-col gap-3.5">
            <span className="flex items-center gap-3">
              <Img src={company.logo} alt="" width={40} height={43} className="h-[43px] w-10" />
              <span className="display text-2xl">{company.name}</span>
            </span>
            <p className="m-0 text-sm leading-relaxed text-subtle">{company.tagline}. Supplying retailers nationwide.</p>
          </div>
          <FooterList title="Explore" links={explore} />
          <FooterList title="Company" links={companyLinks} />
          <div className="flex flex-[1_1_280px] flex-col gap-2.5 text-sm leading-relaxed text-subtle">
            <span className="text-xs font-extrabold tracking-[0.08em] text-pop">OFFICE</span>
            <address className="not-italic">
              {company.addressLines.map((line) => (
                <span key={line} className="block">{line}</span>
              ))}
            </address>
            <a href={company.phoneHref} className="font-bold text-ground">{company.phone}</a>
            <a href={`mailto:${company.email}`} className="font-bold text-ground">{company.email}</a>
          </div>
        </div>
        <span className="display text-outline text-[clamp(56px,11vw,168px)] leading-[0.85]" aria-hidden="true">{company.name}</span>
        <div className="flex flex-wrap justify-between gap-3 border-t border-muted pt-4 text-[13px] text-subtle">
          <span>© {new Date().getFullYear()} {company.legalName}</span>
          <span>Wholesale distributor · Bangsar South, Kuala Lumpur</span>
        </div>
      </div>
    </footer>
  );
}

function FooterList({ title, links }: { title: string; links: { label: string; href: string; external?: boolean }[] }) {
  return (
    <nav aria-label={title} className="flex flex-[0_1_200px] flex-col gap-2.5 text-sm">
      <span className="text-xs font-extrabold tracking-[0.08em] text-pop">{title.toUpperCase()}</span>
      {links.map((l) => (
        <a key={l.href} href={l.href} className="hover:text-pop" {...(l.external ? { target: '_blank', rel: 'noopener' } : {})}>
          {l.label}
        </a>
      ))}
    </nav>
  );
}
