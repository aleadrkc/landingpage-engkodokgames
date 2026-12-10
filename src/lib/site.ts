// Single source of truth for the revamped site: company details, navigation and page data.

export const SITE_URL = 'https://demolandingengkodoggames.z48.web.core.windows.net';
export const INVENTORY_URL = 'https://inventory.engkodokgames.com/';
export const RETAILER_SIGNUP_URL = 'https://betobee.co/';

export const company = {
  name: 'Engkodok Games',
  legalName: 'Engkodok Games Sdn Bhd',
  tagline: 'Malaysian wholesale distributor of toys, collectibles and anime merchandise',
  addressLines: [
    'Unit 09-01, Level 9, Block A',
    'The Vertical Suites, Bangsar South',
    '59200 Kuala Lumpur, W.P. Kuala Lumpur, Malaysia',
  ],
  phone: '+603 2702 2023',
  phoneHref: 'tel:+60327022023',
  email: 'info@engkodokgames.com',
  logo: '/images/cropped-Logo-EG.png',
};

export type NavItem = { id: string; label: string; href: string; external?: boolean };

export const navItems: NavItem[] = [
  { id: 'home', label: 'Home', href: '/' },
  { id: 'product', label: 'Brands', href: '/product/' },
  { id: 'inventory', label: 'Inventory', href: INVENTORY_URL, external: true },
  { id: 'retailer', label: 'Retailer', href: '/retailer/' },
  { id: 'news', label: 'News', href: '/news/' },
  { id: 'events', label: 'Events', href: '/events/' },
  { id: 'about', label: 'About', href: '/about/' },
  { id: 'contact', label: 'Contact', href: '/contact/' },
];

export type Brand = {
  id: string;
  name: string;
  principal: string;
  category: 'building' | 'character' | 'collectibles' | 'anime';
  band: string;
  /** Drop an official brand image under public/images/brands/ and set it here. */
  image?: string;
};

export const brandCategories: { id: Brand['category'] | 'all'; label: string }[] = [
  { id: 'all', label: 'All brands' },
  { id: 'building', label: 'Building toys' },
  { id: 'character', label: 'Character goods' },
  { id: 'collectibles', label: 'Collectibles' },
  { id: 'anime', label: 'Anime merchandise' },
];

export const brands: Brand[] = [
  { id: 'nanoblock', name: 'nanoblock', principal: 'Kawada', category: 'building', band: '#CFEFFF' },
  { id: 'nailoong', name: 'Nailoong', principal: '7Impression', category: 'character', band: '#FFF3B0' },
  { id: 'kakawow', name: 'Kakawow', principal: 'Suplay', category: 'collectibles', band: '#FFD6E8' },
  { id: 'heydolls', name: 'Heydolls', principal: 'Suplay', category: 'collectibles', band: '#E9D8FF' },
  { id: 'letogoods', name: 'Letogoods', principal: 'Suplay', category: 'collectibles', band: '#D4F5E2' },
  { id: 'hobbycase', name: 'Hobbycase', principal: 'Suplay', category: 'collectibles', band: '#FFE3C7' },
  { id: 'kadokawa', name: 'Kadokawa', principal: 'Kadokawa', category: 'anime', band: '#D9D2FF' },
];

export const categoryLabel: Record<Brand['category'], string> = {
  building: 'Building toys',
  character: 'Character goods',
  collectibles: 'Collectibles',
  anime: 'Anime merchandise',
};

/* ---------- News ---------- */

export type NewsItem = {
  id: string;
  game: string;
  band: string;
  date: string;
  title: string;
  body: string;
  images: { src: string; alt: string; square?: boolean }[];
  tags: string[];
};

/** No posts yet. Add items here and the News page lists and searches them. */
export const newsItems: NewsItem[] = [];

/* ---------- Events ---------- */

export type EventItem = {
  slug: string;
  path: string;
  kindLabel: string;
  band: string;
  title: string;
  month: string;
  days: string;
  year: string;
  range: string;
  start: string;
  end: string;
  startISO: string;
  endISO: string;
  venue: string;
  city: string;
  address: string;
  image: string;
  imageContain?: boolean;
  summary: string;
  body: string[];
  facts: string[];
  stepsTitle?: string;
  steps: { n: string; t: string }[];
  links: { label: string; href: string }[];
  note?: string;
};

/** No events yet. Newest first. Each item gets its own detail page at `path`. */
export const events: EventItem[] = [];

/** Legacy WordPress slugs that now render a revamped page. */
export const routeAliases: Record<string, string> = {
  'about-publish-games': 'about',
  'contact-2': 'contact',
  'retailer-2': 'retailer',
  'news-2': 'news',
  'engkodok-games-latest-news': 'news',
  'elementor-555': 'product',
};

/** Route key (path without slashes) to event slug, derived from `events`. */
export const eventRoutes: Record<string, string> = Object.fromEntries(
  events.map((e) => [e.path.replace(/^\/+|\/+$/g, ''), e.slug]),
);

export const mainPages = ['', 'product', 'retailer', 'news', 'events', 'about', 'contact'] as const;

/** Every statically exported route, legacy WordPress aliases included. */
export const allRouteKeys: string[] = [
  ...mainPages,
  ...Object.keys(routeAliases),
  ...Object.keys(eventRoutes),
];

/* ---------- Home: hero slider ---------- */
export type HeroSlide = { img: string; game: string; band: string; kind: string; title: string; note: string };

/** The slider stays on the home page. Add slides here to fill it. */
export const heroSlides: HeroSlide[] = [
  {
    img: '/images/responsive/307033505_515019567300167_4558219091365422579_n-1280.webp',
    game: 'Engkodok Games',
    band: '#FFE100',
    kind: 'Featured',
    title: 'Welcome to Engkodok Games',
    note: 'Malaysian wholesale distributor of toys, collectibles and anime merchandise.',
  },
];
