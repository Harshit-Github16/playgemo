import type { Metadata, Viewport } from 'next';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Analytics from '@/components/Analytics';
import JsonLd from '@/components/JsonLd';
import { getSiteUrl, DEFAULT_METADATA } from '@/lib/seo/config';
import { generateOrganizationSchema, generateWebSiteSchema } from '@/lib/seo/schema';

const siteBaseUrl = getSiteUrl();

export const viewport: Viewport = {
  themeColor: '#090D0C',
  colorScheme: 'dark',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteBaseUrl),
  title: {
    default: DEFAULT_METADATA.title,
    template: '%s | PlayGemo',
  },
  description: DEFAULT_METADATA.description,
  keywords: [
    'free online games',
    'html5 games',
    'browser games',
    'playgemo',
    'no download games',
    'racing games',
    'action games',
    'puzzle games',
    'shooting games',
    'arcade games',
    '3d webgl games',
    'instant play games',
  ],
  category: 'Games',
  applicationName: DEFAULT_METADATA.siteName,
  authors: [{ name: 'PlayGemo Team', url: siteBaseUrl }],
  creator: 'PlayGemo',
  publisher: 'PlayGemo',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: siteBaseUrl,
  },
  openGraph: {
    title: DEFAULT_METADATA.title,
    description: DEFAULT_METADATA.description,
    url: siteBaseUrl,
    siteName: DEFAULT_METADATA.siteName,
    images: [
      {
        url: `${siteBaseUrl}/images/og-default.jpg`,
        width: 1200,
        height: 630,
        alt: 'PlayGemo - Play Free Online Games',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: DEFAULT_METADATA.title,
    description: DEFAULT_METADATA.description,
    creator: DEFAULT_METADATA.twitterHandle,
    images: [`${siteBaseUrl}/images/og-default.jpg`],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  ...(process.env.NEXT_PUBLIC_GSC_VERIFICATION
    ? {
        verification: {
          google: process.env.NEXT_PUBLIC_GSC_VERIFICATION,
        },
      }
    : {}),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const orgSchema = generateOrganizationSchema();
  const webSiteSchema = generateWebSiteSchema();

  return (
    <html
      lang="en"
      className="dark"
      suppressHydrationWarning
    >
      <head>
        <meta name="color-scheme" content="dark light" />
        <meta name="theme-color" content="#090D0C" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var t = localStorage.getItem('playgemo-theme') || 'dark';
                  var root = document.documentElement;
                  root.classList.remove('dark', 'light');
                  root.classList.add(t);
                  root.style.colorScheme = t;
                  root.style.backgroundColor = t === 'light' ? '#F5F8F5' : '#090D0C';
                } catch (e) {}
              })();
            `,
          }}
        />
        <style
          dangerouslySetInnerHTML={{
            __html: `
              html.dark, html.dark body { background-color: #090D0C; color-scheme: dark; }
              html.light, html.light body { background-color: #F5F8F5; color-scheme: light; }
            `,
          }}
        />
        <link rel="icon" href="/favicon.ico" sizes="any" />
      </head>
      <body
        className="bg-[#F5F8F5] dark:bg-[#090D0C] text-[#080B09] dark:text-[#F5F8F5] antialiased flex flex-col min-h-screen transition-colors duration-200"
      >
        {/* Accessibility skip link */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 z-50 px-4 py-2 bg-[#58F287] text-[#090D0C] font-semibold rounded-md shadow-md focus:outline-none"
        >
          Skip to main content
        </a>

        {/* Global Structured Data */}
        <JsonLd data={orgSchema} />
        <JsonLd data={webSiteSchema} />

        {/* Nilo-style Fixed Top Header Navigation */}
        <Header />

        <main id="main-content" className="flex-grow pt-20">
          {children}
        </main>

        <Footer />

        <Analytics />
      </body>
    </html>
  );
}
