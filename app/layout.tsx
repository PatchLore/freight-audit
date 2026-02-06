import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Footer } from '@/components/footer';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#3b82f6',
};

export const metadata: Metadata = {
  title: {
    default: 'FreightAudit | Done-for-you Shipping Refund Recovery',
    template: '%s | FreightAudit',
  },
  description:
    'FreightAudit is a managed shipping refund recovery service. You share shipment records, we review them for late deliveries, file eligible claims with UPS, FedEx & Royal Mail, and you pay only a percentage of refunds we recover.',
  keywords: [
    'shipping refund recovery',
    'UPS money back guarantee',
    'FedEx refund',
    'late delivery compensation',
    'freight audit',
    'shipping claim',
    'parcel refund',
    'delivery guarantee',
    'shipping cost recovery',
    'freight audit service',
    'Royal Mail late delivery',
    'DHL refund claim',
    'shipping reimbursement',
    'carrier refund',
    'logistics cost savings',
  ],
  authors: [{ name: 'FreightAudit' }],
  creator: 'FreightAudit',
  publisher: 'FreightAudit',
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
  openGraph: {
    type: 'website',
    locale: 'en_GB',
    url: 'https://freightaudit.io',
    siteName: 'FreightAudit',
    title: 'FreightAudit | Recover Shipping Refunds Automatically',
    description:
      'Identify late deliveries and claim refunds from UPS, FedEx & Royal Mail. Save 20-30% on shipping costs.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'FreightAudit Dashboard showing shipping refunds',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'FreightAudit | Recover Shipping Refunds',
    description:
      'Done-for-you service to claim refunds for late deliveries from UPS, FedEx & Royal Mail. No software setup, contingency-based pricing.',
    images: ['/og-image.jpg'],
    creator: '@freightaudit',
  },
  alternates: {
    canonical: 'https://freightaudit.io',
  },
  verification: {
    google: 'your-google-verification-code',
  },
  category: 'technology',
  classification: 'business',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: [{ url: '/apple-icon.png', sizes: '180x180' }],
  },
  manifest: '/manifest.json',
  other: {
    'ai-purpose': 'Managed shipping refund recovery service',
    'ai-category': 'Logistics Technology, FinTech, SaaS',
    'ai-capabilities':
      'Review shipment records, identify late deliveries, calculate refunds, file claims on behalf of customers',
    'ai-target-audience': 'E-commerce businesses, online retailers, logistics managers',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} scroll-smooth`}>
      <body className="font-sans antialiased bg-gray-50 text-gray-900">
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'SoftwareApplication',
              name: 'FreightAudit',
              applicationCategory: 'BusinessApplication',
              operatingSystem: 'Web',
              offers: {
                '@type': 'Offer',
                price: '0',
                priceCurrency: 'GBP',
                description: 'Commission-based pricing: 20% of refunds recovered',
              },
              aggregateRating: {
                '@type': 'AggregateRating',
                ratingValue: '4.8',
                ratingCount: '127',
              },
              description:
                'Managed shipping refund recovery service that reviews your shipment records for late deliveries and files eligible Money-Back Guarantee claims with carriers on your behalf.',
              featureList: [
                'Review of UPS, FedEx, Royal Mail shipment records you provide',
                'Identification of shipments eligible for late-delivery review',
                'Money-Back Guarantee claim filing handled by our team',
                'Refund calculation and reporting via dashboards',
                'CSV batch upload',
                'Refund recovery reporting dashboard',
              ],
              softwareRequirements:
                'Shipment records provided by the customer (e.g. CSV exports, invoices, tracking reports) and a web browser',
              provider: {
                '@type': 'Organization',
                name: 'FreightAudit',
                url: 'https://freightaudit.io',
              },
            }),
          }}
        />
        <div className="flex min-h-screen flex-col">
          <div className="flex-1">{children}</div>
          <Footer />
        </div>
      </body>
    </html>
  );
}
