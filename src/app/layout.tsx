import './globals.css';
import type { Metadata, Viewport } from 'next';
import { Analytics } from '@vercel/analytics/next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import BottomNav from '@/components/BottomNav';

const SITE_URL = 'https://chattogram-puja.vercel.app';
const SITE_TITLE = 'চট্টগ্রাম পূজা ম্যাপ | চট্টগ্রামের পুজো — Chattogram Puja Map';
const SITE_DESCRIPTION =
  'চট্টগ্রাম পূজা ম্যাপ — চট্টগ্রামের সব পূজামণ্ডপ, ঠিকানা, লোকেশন ও দুর্গাপূজার সময়সূচি এক জায়গায়। Chattogram Puja Map: find Durga Puja pandals, locations and schedule in Chattogram, Bangladesh.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SITE_TITLE, template: '%s · চট্টগ্রামের পুজো | Chattogram Puja' },
  description: SITE_DESCRIPTION,
  keywords: [
    'চট্টগ্রাম পূজা',
    'চট্টগ্রামের পুজো',
    'পূজামণ্ডপ',
    'চট্টগ্রাম পূজা ম্যাপ',
    'দুর্গাপূজা চট্টগ্রাম',
    'Chattogram Puja',
    'Chattogram Puja Map',
    'Durga Puja Chattogram',
    'Chittagong Puja pandal',
  ],
  applicationName: 'চট্টগ্রামের পুজো',
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
  openGraph: {
    type: 'website',
    locale: 'bn_BD',
    url: SITE_URL,
    siteName: 'চট্টগ্রামের পুজো',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [{ url: '/hero/durga-hero.webp', width: 1400, height: 788, alt: 'চট্টগ্রামের পুজো — দুর্গা মায়ের ছবি' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ['/hero/durga-hero.webp'],
  },
  icons: { icon: '/icons/icon-192.png', apple: '/icons/apple-touch-icon.png' },
  appleWebApp: { capable: true, title: 'চট্টগ্রামের পুজো', statusBarStyle: 'black-translucent' },
};

// ফোনের ব্রাউজার/অ্যাপের ওপরের বারের রং
export const viewport: Viewport = { themeColor: '#34010a' };

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: 'চট্টগ্রামের পুজো',
      alternateName: ['চট্টগ্রাম পূজা ম্যাপ', 'Chattogram Puja Map'],
      description: SITE_DESCRIPTION,
      inLanguage: 'bn',
    },
    {
      '@type': 'WebPage',
      '@id': `${SITE_URL}/#webpage`,
      url: SITE_URL,
      name: SITE_TITLE,
      description: SITE_DESCRIPTION,
      inLanguage: 'bn',
      isPartOf: { '@id': `${SITE_URL}/#website` },
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="bn">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;500;600;700&family=Noto+Serif+Bengali:wght@400;500;600;700&family=Tiro+Bangla&display=swap"
        />
        {/* শুধু বাংলা সংখ্যা (০–৯) পরিষ্কার দেখানোর জন্য: ১ যাতে ভেঙে না যায় */}
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+Bengali:wght@400;500;600;700&text=%E0%A7%A6%E0%A7%A7%E0%A7%A8%E0%A7%A9%E0%A7%AA%E0%A7%AB%E0%A7%AC%E0%A7%AD%E0%A7%AE%E0%A7%AF&display=swap"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        {/* ফোনে নিচের মেনুর জায়গা ফাঁকা রাখে, যাতে ফুটার ঢেকে না যায় */}
        <div aria-hidden="true" className="h-16" />
        <BottomNav />
        {/* Vercel Web Analytics: visitor সংখ্যা শুধু Asmit Vercel dashboard-এ দেখবে, public কিছু দেখবে না */}
        <Analytics />
      </body>
    </html>
  );
}
