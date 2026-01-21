import type { Metadata } from 'next';
import './globals.css';
import { Header, Footer } from '@/components/layout';
import { OrganizationSchema } from '@/components/seo';
import { siteConfig } from '@/config';

export const metadata: Metadata = {
  title: {
    default: siteConfig.defaultSeo.title,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.defaultSeo.description,
  keywords: siteConfig.defaultSeo.keywords,
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  metadataBase: new URL(siteConfig.url),
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: siteConfig.defaultSeo.title,
    description: siteConfig.defaultSeo.description,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: siteConfig.name,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteConfig.defaultSeo.title,
    description: siteConfig.defaultSeo.description,
    images: [siteConfig.ogImage],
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
  alternates: {
    canonical: siteConfig.url,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <OrganizationSchema />
      </head>
      <body className="min-h-screen flex flex-col bg-white">
        {/* Skip Link for Accessibility */}
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        <Header />

        {/* Main content - no padding here, each page handles its own spacing */}
        <main id="main-content" className="flex-1">
          {children}
        </main>

        <Footer />
      </body>
    </html>
  );
}
