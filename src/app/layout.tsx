import type { Metadata } from "next";
import { Big_Shoulders, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SITE_URL, company } from "@/lib/site";

const display = Big_Shoulders({
  subsets: ["latin"],
  weight: ["800", "900"],
  variable: "--font-big-shoulders",
  display: "swap",
  adjustFontFallback: false,
});

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const TITLE = `${company.name} – Toy, Collectible & Anime Merchandise Distributor Malaysia`;
const DEFAULT_DESC =
  "Engkodok Games is a Malaysian wholesale distributor in Bangsar South, Kuala Lumpur, supplying nanoblock, Nailoong, Kakawow, Heydolls, Letogoods, Hobbycase and Kadokawa anime merchandise to retailers nationwide.";
const OG_IMAGE = company.logo;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: TITLE, template: `%s | ${company.name}` },
  description: DEFAULT_DESC,
  openGraph: {
    title: TITLE,
    description: DEFAULT_DESC,
    url: SITE_URL,
    siteName: company.name,
    images: [{ url: OG_IMAGE, width: 200, height: 215 }],
    locale: "en_MY",
    type: "website",
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DEFAULT_DESC, images: [OG_IMAGE] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-MY" className={`${display.variable} ${sans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
