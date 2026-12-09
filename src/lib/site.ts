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

/* ---------- Trading card archive (former Bushiroad distribution) ---------- */

export type ArchiveProduct = { name: string; line: string; game: string; band: string; image: string; href?: string };

const VG = '#D9D2FF';
const WS = '#FFD6E8';
const RB = '#CFEFFF';

export const archiveLines = [
  { id: 'vg', name: 'Cardfight!! Vanguard', logo: '/images/Vg_new_logo.png' },
  { id: 'ws', name: 'Weiss Schwarz', logo: '/images/logo-ws.png' },
  { id: 'rb', name: 'Rebirth for you', logo: '/images/logo_sp.png' },
] as const;

export const archiveProducts: Record<(typeof archiveLines)[number]['id'], ArchiveProduct[]> = {
  vg: [
    { name: 'VG D-BT06', line: 'Booster pack', game: 'Cardfight!! Vanguard', band: VG, image: '/cloned-assets/wp-content/uploads/2022/06/289707958_10210060953157837_2514460781407167568_n.jpg' },
    { name: 'VG D-TD01', line: 'Trial deck', game: 'Cardfight!! Vanguard', band: VG, image: '/images/dtd01_main.jpg' },
    { name: 'VG D-TD02', line: 'Trial deck', game: 'Cardfight!! Vanguard', band: VG, image: '/images/dtd02_main.jpg' },
    { name: 'VG D-TD03', line: 'Trial deck', game: 'Cardfight!! Vanguard', band: VG, image: '/images/dtd03_main.jpg' },
    { name: 'V Clan Collection Vol.6', line: 'Clan collection', game: 'Cardfight!! Vanguard', band: VG, image: '/cloned-assets/wp-content/uploads/2022/06/dvs06_main_66v2771cl78240-4-1024x576.jpg' },
    { name: 'V Clan Collection Vol.5', line: 'Clan collection', game: 'Cardfight!! Vanguard', band: VG, image: '/cloned-assets/wp-content/uploads/2022/06/dvs05_main_66v2771cl78240-4-1024x576.jpg' },
    { name: 'VG D-BT05', line: 'Booster pack', game: 'Cardfight!! Vanguard', band: VG, image: '/cloned-assets/wp-content/uploads/2022/08/product24273-large-1.jpeg', href: '/product/vg-d-bt05/' },
    { name: 'VG D-BT04', line: 'Booster pack', game: 'Cardfight!! Vanguard', band: VG, image: '/cloned-assets/wp-content/uploads/2022/08/dlbt02_main_fj574l8m634580-1024x576.jpeg' },
  ],
  ws: [
    { name: 'Date A Live Vol.2', line: 'Booster pack', game: 'Weiss Schwarz', band: WS, image: '/cloned-assets/wp-content/uploads/2022/06/playset_date_a_live_booster_2__1652937484_b27c64da_progressive.jpg' },
    { name: 'The Quintessential Quintuplets Movie', line: 'Booster pack', game: 'Weiss Schwarz', band: WS, image: '/images/mv_5HY_bp_a.jpg' },
    { name: 'Saekano Fine', line: 'Booster pack', game: 'Weiss Schwarz', band: WS, image: '/images/saekanofine_1024x1024.webp' },
  ],
  rb: [
    { name: 'Yuru Camp', line: 'Trial deck & booster', game: 'Rebirth for you', band: RB, image: '/images/o0tosa_2000x.webp' },
  ],
};

/* ---------- News archive ---------- */

export type NewsItem = {
  id: string;
  category: 'vg' | 'vb' | 'ws';
  game: string;
  band: string;
  date: string;
  title: string;
  body: string;
  images: { src: string; alt: string; square?: boolean }[];
  tags: string[];
};

export const newsCategories = [
  { id: 'all', label: 'All' },
  { id: 'vg', label: 'Vanguard' },
  { id: 'vb', label: 'Vanguard Bahasa' },
  { id: 'ws', label: 'Weiss Schwarz' },
] as const;

export const featuredNews = {
  game: 'Vanguard Bahasa · Booster',
  title: 'Booster 01 released 7 October 2022',
  body: 'Cardfight!! Vanguard Bahasa Booster 01 was released on 7 October 2022, distributed in Malaysia by Engkodok Games.',
  image: '/images/Media-Kit-Template_-BT01_MY_v2_1980_JPG.jpg',
};

export const newsItems: NewsItem[] = [
  { id: 'vb-starter', category: 'vb', game: 'Vanguard Bahasa', band: RB, date: 'Starter deck', title: 'Vanguard Bahasa starter decks', body: 'Five starter decks, each featuring one nation and its fighter.', images: [{ src: '/images/FB-price-banner2.jpg', alt: 'Vanguard Bahasa starter deck price banner' }], tags: ['Yu-Yu Kondo · Dragon Empire', 'Danji Momoyama · Dark States', 'Tohya Ebata · Keter Sanctuary', 'Megumi Okura · Stoicheia', 'Tomari Seto · Brandt Gate'] },
  { id: 'vs05-06', category: 'vg', game: 'Cardfight!! Vanguard', band: VG, date: 'Release 19 Aug 2022', title: 'VGE-D-VS05 | VGE-D-VS06', body: 'Two V Clan Collection sets in English edition.', images: [{ src: '/images/vs05.png', alt: 'VGE-D-VS05 box', square: true }, { src: '/images/vs06.png', alt: 'VGE-D-VS06 box', square: true }], tags: [] },
  { id: 'dbt06', category: 'vg', game: 'Cardfight!! Vanguard', band: VG, date: 'Release 22 Jul 2022', title: 'D-BT06 featuring five nations', body: 'Booster set featuring all five nations of the D series.', images: [{ src: '/images/db06_hero.jpg', alt: 'Vanguard D-BT06 key art' }], tags: ['Dragon Empire', 'Dark States', 'Brandt Gate', 'Keter Sanctuary', 'Stoicheia'] },
  { id: 'dtd', category: 'vg', game: 'Cardfight!! Vanguard', band: VG, date: 'Trial deck', title: 'Trial decks D-TD01 to D-TD03', body: 'Ready-to-play decks for new cardfighters.', images: [{ src: '/images/dtd01_main.jpg', alt: 'D-TD01' }, { src: '/images/dtd02_main.jpg', alt: 'D-TD02' }, { src: '/images/dtd03_main.jpg', alt: 'D-TD03' }], tags: [] },
  { id: 'dal2', category: 'ws', game: 'Weiss Schwarz', band: WS, date: 'Release 5 Aug 2022', title: 'Date A Live booster 2', body: 'A Weiss Schwarz booster for Date A Live.', images: [{ src: '/images/date_a_live_booster2.jpg', alt: 'Date A Live booster 2' }], tags: [] },
];

/* ---------- Event archive ---------- */

export type EventItem = {
  slug: string;
  path: string;
  kind: 'cup' | 'l2p' | 'fest';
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

const registerSteps = [
  { n: '1', t: 'Click the link of the tournament you wish to participate in.' },
  { n: '2', t: 'Complete the registration form and you will receive a confirmation of your slot from events@engkodokgames.com.' },
  { n: '3', t: 'Come to the event during check-in time to confirm your attendance. Bring your IC or show your mySejahtera for verification.' },
];

export const eventKinds = [
  { id: 'all', label: 'All' },
  { id: 'cup', label: 'Tournaments' },
  { id: 'l2p', label: 'Learn 2 Play' },
  { id: 'fest', label: 'Festivals' },
] as const;

/** Newest first. */
export const events: EventItem[] = [
  {
    slug: 'vmc-kl', path: '/event/vmc-kuala-lumpur-tagcc/', kind: 'cup', kindLabel: 'Tournament', band: VG,
    title: 'VMC Kuala Lumpur @ TAGCC', month: 'OCT', days: '22–23', year: '2022', range: 'Oct 22–23, 2022',
    start: 'October 22, 2022 @ 10:00 am', end: 'October 23, 2022 @ 7:00 pm', startISO: '2022-10-22T10:00:00+08:00', endISO: '2022-10-23T19:00:00+08:00',
    venue: 'Tropicana Gardens Mall', city: 'Petaling Jaya', address: '29 No, Unit CC, 2A, Persiaran Surian, Tropicana Indah, 47810 Petaling Jaya, Selangor',
    image: '/images/CARDFIGHT-VG-JAPAN.png',
    summary: 'Online pre-registration was open until 16 October 2022. Players needed a TAGCC ticket to enter the venue.',
    body: [
      'Attention to all cardfighters!! The online pre-registration for VMC Kuala Lumpur was open until 16 October 2022.',
      'In conjunction with TAGCC, players needed a TAGCC ticket to enter the venue. Pre-registered players could purchase a 1-day TAGCC ticket for RM15.00 from Engkodok Games.',
    ],
    facts: ['22–23 October 2022', 'Walk-ins subject to availability', 'Japanese edition cards only', 'Open to Malaysians only'],
    stepsTitle: 'How registration worked', steps: registerSteps,
    links: [{ label: 'Vanguard Standard form', href: 'https://forms.office.com/r/19ggX4C5QY' }, { label: 'Vanguard V-Premium form', href: 'https://forms.office.com/r/s4tneV1cen' }],
    note: '#cardfightvanguard #bushiroad #jommain #cardfightvanguardmalaysia #engkodokgames',
  },
  {
    slug: 'vmc-johor', path: '/event/vanguard-masters-cup-2022-south-malaysia-johor-bahru/', kind: 'cup', kindLabel: 'Tournament', band: VG,
    title: 'VMC 2022 South Malaysia (Johor Bahru)', month: 'AUG', days: '27–28', year: '2022', range: 'Aug 27–28, 2022',
    start: 'August 27, 2022', end: 'August 28, 2022', startISO: '2022-08-27', endISO: '2022-08-28',
    venue: 'KOMTAR JBCC', city: 'Johor Bahru', address: 'Atrium (Ground Floor), KOMTAR JBCC, City Centre, 80000 Johor Bahru, Johor',
    image: '/images/Poster_VMC22_Johor-Bahru_V7.png',
    summary: 'Registration closed 22 August 2022, 11:59 pm. Japanese edition cards only; open to Malaysians only.',
    body: ['Cardfight!! Vanguard Malaysia presented the Vanguard Masters Cup 2022 (Johor Bahru), 27–28 August 2022 at KOMTAR JBCC, Atrium (Ground Floor).'],
    facts: ['Registration closed 22 Aug 2022, 11:59 pm', 'Walk-ins subject to availability', 'Japanese edition cards only', 'Open to Malaysians only'],
    stepsTitle: 'How registration worked', steps: registerSteps,
    links: [{ label: 'Vanguard Standard form', href: 'https://forms.office.com/r/hzVHcgSHRV' }, { label: 'Vanguard V Premium form', href: 'https://forms.office.com/r/z6fBzwBWBk' }],
  },
  {
    slug: 'vmc-spring', path: '/event/vanguard-masters-cup-2022-spring/', kind: 'cup', kindLabel: 'Tournament', band: VG,
    title: 'Vanguard Masters Cup 2022 Spring', month: 'JUL', days: '9–10', year: '2022', range: 'Jul 9–10, 2022',
    start: 'July 9, 2022', end: 'July 10, 2022', startISO: '2022-07-09', endISO: '2022-07-10',
    venue: 'Prangin Mall', city: 'George Town, Penang', address: 'No 33, Jalan Dr Lim Chwee Leong, 10100 George Town, Pulau Pinang',
    image: '/images/Poster_VMC22_2-01-1.png',
    summary: 'Players brought their best decks to Prangin Mall, Penang.',
    body: ['The Vanguard Masters Cup 2022 Spring was held at Prangin Mall, Penang on 9–10 July 2022.', 'Players brought their best decks and battled their opponents to the very end.'],
    facts: ['9–10 July 2022', 'Prangin Mall, Penang'], steps: [], links: [],
  },
  {
    slug: 'learn2play', path: '/events/lean-2-play-cardfight-vanguard/', kind: 'l2p', kindLabel: 'Learn 2 Play', band: '#FFE100',
    title: 'Learn 2 Play: Cardfight!! Vanguard', month: 'JUL', days: '2–3', year: '2022', range: 'Jul 2–3, 2022',
    start: 'July 2, 2022 @ 10:00 am', end: 'July 3, 2022 @ 10:00 pm', startISO: '2022-07-02T10:00:00+08:00', endISO: '2022-07-03T22:00:00+08:00',
    venue: 'Pavilion Bukit Jalil', city: 'Kuala Lumpur', address: '3rd Floor, Main Atrium, Pavilion Bukit Jalil',
    image: '/cloned-assets/wp-content/uploads/2022/06/FBJOMBELAJAR_July2022-01.png',
    summary: 'GameOn Expo 2022 booth teaching the basics of Cardfight!! Vanguard Bahasa.',
    body: ['GameOn Expo 2022. Learn To Play: Cardfight!! Vanguard Bahasa. Jom belajar!', 'Players came down to our booth at Pavilion Bukit Jalil (3rd Floor, Main Atrium) to learn the basics of Cardfight!! Vanguard.'],
    facts: ['2–3 July 2022 (Sat & Sun)', '10 am – 10 pm', 'Pavilion Bukit Jalil, 3rd Floor'], steps: [], links: [],
  },
  {
    slug: 'spring-fest', path: '/events/bushiroad-spring-fest/', kind: 'fest', kindLabel: 'Festival', band: WS,
    title: 'Bushiroad Spring Fest', month: 'JUN', days: '11–12', year: '2022', range: 'Jun 11–12, 2022',
    start: 'June 11, 2022 @ 8:00 am', end: 'June 12, 2022 @ 5:00 pm', startISO: '2022-06-11T08:00:00+08:00', endISO: '2022-06-12T17:00:00+08:00',
    venue: 'Regional Championship', city: 'Malaysia', address: 'Team tournament format for VGE and WSE',
    image: '/images/bushiroad-spring-fest.svg', imageContain: true,
    summary: 'Regional Championship team tournament format, with team rules for VGE-S, VGE-V, VGE-P and WSE.',
    body: [
      'There was one level of tournament: the Regional Championship.',
      'The Regional Championship ran a team tournament format, except some locations with a smaller player base held individual tournaments instead. Prizes were the same for team and individual tournaments, including the top prizes.',
      'For Regional Championships, players of VGE and WSE participated in teams of 3, unless otherwise stated.',
    ],
    facts: [], stepsTitle: 'Team formation rules',
    steps: [
      { n: 'S', t: 'VGE-S: each team member had to have a unique Grade 3 unit in their ride deck.' },
      { n: 'V', t: 'VGE-V / VGE-P: all 3 players in a team had to use different clans.' },
      { n: 'W', t: 'WSE: all 3 players in a team had to use different titles.' },
    ],
    links: [],
  },
];

/* ---------- Archived product pages (legacy URLs kept alive) ---------- */

export const archiveDetails: Record<string, { code: string; line: string; image: string }> = {
  'product/vge-d-vs04': { code: 'VGE-D-VS04', line: 'Cardfight!! Vanguard English edition', image: '/cloned-assets/wp-content/uploads/2022/03/1920-x-1080-px.jpg' },
  'product/vge-v-vs03': { code: 'VGE-V-VS03', line: 'Cardfight!! Vanguard V series', image: '/cloned-assets/wp-content/uploads/2022/03/1920-x-1080-px-2.jpg' },
  'product/vge-d-lbt02': { code: 'VGE-D-LBT02', line: 'Cardfight!! Vanguard Lyrical Booster', image: '/cloned-assets/wp-content/uploads/2022/03/1920-x-1080px.jpg' },
  'product/vg-d-bt05': { code: 'VG-D-BT05', line: 'Cardfight!! Vanguard booster', image: '/cloned-assets/wp-content/uploads/2022/03/dbt05_main_04256400p3774.jpg' },
};

/** Legacy WordPress slugs that now render a revamped page. */
export const routeAliases: Record<string, string> = {
  'about-publish-games': 'about',
  'contact-2': 'contact',
  'retailer-2': 'retailer',
  'news-2': 'news',
  'engkodok-games-latest-news': 'news',
  'elementor-555': 'product',
};

/** Every route key that renders an event detail, including legacy aliases. */
export const eventRoutes: Record<string, string> = {
  'event/vmc-kuala-lumpur-tagcc': 'vmc-kl',
  'event/vanguard-masters-cup-2022-south-malaysia-johor-bahru': 'vmc-johor',
  'event/vanguard-masters-cup-2022-spring': 'vmc-spring',
  'events/lean-2-play-cardfight-vanguard': 'learn2play',
  'event/learn-2-play-cardfight-vanguard': 'learn2play',
  'events/bushiroad-spring-fest': 'spring-fest',
  'event/bushiroad-spring-fest': 'spring-fest',
};

export const mainPages = ['', 'product', 'retailer', 'news', 'events', 'about', 'contact'] as const;

/** Every statically exported route, legacy WordPress aliases included. */
export const allRouteKeys: string[] = [
  ...mainPages,
  ...Object.keys(routeAliases),
  ...Object.keys(eventRoutes),
  ...Object.keys(archiveDetails),
];

/* ---------- Home: hero slides and promo galleries (same assets as the original site) ---------- */
export type HeroSlide = { img: string; game: string; band: string; kind: string; title: string; note: string };

const ARCHIVE_NOTE = 'Archive release from our Bushiroad distribution years. Limited stock may remain.';

export const heroSlides: HeroSlide[] = [
  { img: '/images/307033505_515019567300167_4558219091365422579_n.jpeg', game: 'Announcement', band: '#CFEFFF', kind: 'Update', title: 'Latest from Engkodok Games', note: 'Event and release news from our archive. Open News for the full list.' },
  { img: '/images/SD01-05_Kini_Di_Pasaran.jpeg', game: 'Cardfight!! Vanguard', band: VG, kind: 'Starter decks', title: 'Starter decks in stores', note: 'Bahasa starter decks released for the Malaysian market. Archive release, limited stock may remain.' },
  { img: '/images/Media-Kit-Template_-BT01_MY_v2_1980_JPG.jpg', game: 'Cardfight!! Vanguard', band: VG, kind: 'Booster pack', title: 'BT01 Malaysia edition', note: ARCHIVE_NOTE },
  { img: '/images/bt11.jpg', game: 'Cardfight!! Vanguard', band: VG, kind: 'Booster pack', title: 'Vanguard BT11', note: ARCHIVE_NOTE },
  { img: '/images/dbt10.jpg', game: 'Cardfight!! Vanguard', band: VG, kind: 'Booster pack', title: 'Vanguard D-BT10', note: ARCHIVE_NOTE },
  { img: '/images/dss05.jpg', game: 'Cardfight!! Vanguard', band: VG, kind: 'Special series', title: 'Vanguard D-SS05', note: ARCHIVE_NOTE },
  { img: '/images/dpv01.jpg', game: 'Cardfight!! Vanguard', band: VG, kind: 'Premium', title: 'Vanguard D-PV01', note: ARCHIVE_NOTE },
  { img: '/images/wstd-PD.jpg', game: 'Weiss Schwarz', band: WS, kind: 'Trial deck', title: 'Weiss Schwarz trial deck', note: ARCHIVE_NOTE },
  { img: '/images/wsbp-pd.jpg', game: 'Weiss Schwarz', band: WS, kind: 'Booster pack', title: 'Weiss Schwarz booster pack', note: ARCHIVE_NOTE },
  { img: '/images/wstd-lycoris.png', game: 'Weiss Schwarz', band: WS, kind: 'Trial deck', title: 'Lycoris Recoil trial deck', note: ARCHIVE_NOTE },
  { img: '/images/wsbp-Lycoris.png', game: 'Weiss Schwarz', band: WS, kind: 'Booster pack', title: 'Lycoris Recoil booster pack', note: ARCHIVE_NOTE },
  { img: '/images/ws-uma-td01.jpg', game: 'Weiss Schwarz', band: WS, kind: 'Trial deck', title: 'Uma Musume trial deck 1', note: ARCHIVE_NOTE },
  { img: '/images/ws-uma-td2.jpg', game: 'Weiss Schwarz', band: WS, kind: 'Trial deck', title: 'Uma Musume trial deck 2', note: ARCHIVE_NOTE },
  { img: '/images/WSBP-Uma.jpg', game: 'Weiss Schwarz', band: WS, kind: 'Booster pack', title: 'Uma Musume booster pack', note: ARCHIVE_NOTE },
];

export type PromoImage = { src: string; alt: string; href?: string };

export const promoGalleries: { id: string; title: string; cols: 2 | 3; items: PromoImage[] }[] = [
  {
    id: 'opened', title: 'Pre-order opened', cols: 2,
    items: [
      { src: '/images/VG-D-BT08-2-1024x576.webp', alt: 'Cardfight!! Vanguard D-BT08 pre-order' },
      { src: '/images/topheader_782_440_dtb06_01.jpeg', alt: 'Cardfight!! Vanguard D-TB06 Monster Strike pre-order' },
    ],
  },
  {
    id: 'closed', title: 'Pre-order closed', cols: 3,
    items: [
      { src: '/images/o0tosa_2000x.webp', alt: 'Rebirth for you Yuru Camp' },
      { src: '/images/saekanofine_1024x1024.webp', alt: 'Weiss Schwarz booster' },
      { src: '/images/mv_5HY_bp_a.jpg', alt: 'Weiss Schwarz The Quintessential Quintuplets Movie' },
    ],
  },
  {
    id: 'sale', title: 'Product on sale', cols: 3,
    items: [
      { src: '/images/DTB02_mediakit_banner-1.jpg', alt: 'Cardfight!! Vanguard D-TB02 Record of Ragnarok, on sale July 15' },
      { src: '/images/mv_5HY_bp_a.jpg', alt: 'Weiss Schwarz The Quintessential Quintuplets Movie' },
      { src: '/images/topheader_782_440_dtb06_01.jpeg', alt: 'Cardfight!! Vanguard D-TB06 Monster Strike, on sale October 21' },
    ],
  },
];
