import type { Metadata, Viewport } from 'next';
import { Anybody, Archivo, JetBrains_Mono } from 'next/font/google';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SceneHost from '@/components/SceneHost';
import Effects from '@/components/Effects';
import IceScrollbar from '@/components/IceScrollbar';
import JsonLd from '@/components/JsonLd';
import { COMPANY } from '@/lib/content';
import { BRAND, HOME_DESCRIPTION, HOME_TITLE, OG_IMAGE, SITE_NAME, SITE_URL, siteJsonLd } from '@/lib/site';
import './globals.css';

const display = Anybody({ subsets: ['latin'], axes: ['wdth'], variable: '--font-display', display: 'swap' });
const body = Archivo({ subsets: ['latin'], variable: '--font-body', display: 'swap' });
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono', display: 'swap' });

// Search engine ownership tags (optional: set them in Vercel → Settings → Environment Variables).
const verification: Metadata['verification'] = {
  google: process.env.GOOGLE_SITE_VERIFICATION || undefined,
  yandex: process.env.YANDEX_VERIFICATION || undefined,
  other: process.env.BING_SITE_VERIFICATION ? { 'msvalidate.01': process.env.BING_SITE_VERIFICATION } : undefined,
};

// Site-wide defaults only. Each page sets its own title, description, canonical and Open Graph via pageMeta()
// (a canonical here would be inherited by every page and point them all at the home page).
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: HOME_TITLE, template: `%s | ${BRAND}` },
  description: HOME_DESCRIPTION,
  openGraph: { type: 'website', siteName: COMPANY.legalName, locale: 'en_US', images: [OG_IMAGE] },
  twitter: { card: 'summary_large_image', images: [OG_IMAGE.url] },
  applicationName: SITE_NAME,
  authors: [{ name: COMPANY.legalName, url: SITE_URL }],
  creator: COMPANY.legalName,
  publisher: COMPANY.legalName,
  category: 'transportation',
  // index/follow is the default; spelling it out here would leak "index" into the 404 page next to Next's "noindex"
  robots: { googleBot: { 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 } },
  verification,
  appleWebApp: { capable: true, title: 'Bipolar Bear', statusBarStyle: 'black-translucent' },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: '#020814',
  colorScheme: 'dark',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

// Runs before paint: enables reveal animations and picks a lighter effects tier on weak devices.
const BOOT = `(function(){try{var d=document.documentElement,n=navigator,m=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(!m)d.classList.add('rv');
var c=n.hardwareConcurrency||4,mem=n.deviceMemory||8,mob=/Android|iPhone|iPad|iPod|Mobile/i.test(n.userAgent),s=n.connection&&n.connection.saveData;
if(s||mem<=2||c<=2||(mob&&(c<=6||mem<=4)))d.classList.add('fx-low');}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: BOOT }} />
      </head>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <SceneHost />
        <Effects />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <IceScrollbar />
        <JsonLd data={siteJsonLd()} />
      </body>
    </html>
  );
}
