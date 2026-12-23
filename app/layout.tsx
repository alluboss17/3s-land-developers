import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { LanguageProvider } from '@/context/LanguageContext';
import {
  CONTACT_EMAIL,
  PRIMARY_PHONE,
  SITE_NAME,
  SITE_URL,
} from '@/lib/site';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
  display: 'swap',
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
  display: 'swap',
});

const siteUrl = SITE_URL;

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'RealEstateAgent',
  name: SITE_NAME,
  url: SITE_URL,
  image: `${SITE_URL}/images/wide.jpg`,
  description:
    'Developer of Abakash Lake View Society, a plot development in Keraniganj, Dhaka.',
  email: CONTACT_EMAIL,
  telephone: PRIMARY_PHONE.tel,
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Ati Bazar, Keraniganj Model',
    addressLocality: 'Dhaka',
    postalCode: '1312',
    addressCountry: 'BD',
  },
  areaServed: 'Keraniganj, Dhaka',
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: '3S Land Developers | Abakash Lake View Society',
    template: '%s | 3S Land Developers',
  },

  description:
    'Discover Abakash Lake View Society by 3S Land Developers. Explore the development, inquire about plot options, and arrange a site visit in Keraniganj, Dhaka.',

  applicationName: SITE_NAME,

  openGraph: {
    type: 'website',
    url: siteUrl,
    siteName: '3S Land Developers',
    title: '3S Land Developers | Abakash Lake View Society',
    description:
      'Explore Abakash Lake View Society, project progress, plot inquiries, and contact information for 3S Land Developers.',
    images: [
      {
        url: '/images/wide.jpg',
        width: 1000,
        height: 600,
        alt: 'Development area at Abakash Lake View Society',
      },
    ],
  },

  twitter: {
    card: 'summary_large_image',
    title: '3S Land Developers | Abakash Lake View Society',
    description:
      'Explore Abakash Lake View Society and contact 3S Land Developers for plot information.',
    images: ['/images/wide.jpg'],
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#020617',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-slate-950 text-slate-200`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, '\\u003c'),
          }}
        />
        <LanguageProvider>
          <Navbar />
          {children}
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
