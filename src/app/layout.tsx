import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import '@/styles/globals.css';
import { LanguageProvider } from '@/context/LanguageContext';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Afghan Design & Digital Services | Web Development & Digital Solutions',
  description: 'Premium digital agency providing web development, UI/UX design, software development, branding, and digital marketing solutions for businesses in Afghanistan.',
  keywords: 'web design, web development, digital marketing, UI/UX, software development, branding, Afghanistan',
  openGraph: {
    title: 'Afghan Design & Digital Services',
    description: 'Building Digital Experiences That Grow Your Business',
    url: 'https://afghanedesign.com',
    siteName: 'Afghan Design',
    images: [{
      url: 'https://afghanedesign.com/og-image.png',
      width: 1200,
      height: 630,
    }],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Afghan Design & Digital Services',
    description: 'Building Digital Experiences That Grow Your Business',
    images: ['https://afghanedesign.com/twitter-image.png'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#0a0a0a" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
      </head>
      <body className={`${inter.className} bg-dark-bg text-gray-text`} suppressHydrationWarning>
        <LanguageProvider>
          <Header />
          <main className="min-h-screen">
            {children}
          </main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
