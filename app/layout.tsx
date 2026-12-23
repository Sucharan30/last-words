import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

export const metadata: Metadata = {
  title: 'The Last Words: Generations Exchange | Parsi & Zoroastrian Cultural Archive',
  description:
    'A digital cultural heritage archive preserving Zoroastrian beliefs, Parsi history, customs, traditions, and community oral histories across generations. Created by Theia Ginwalla.',
  keywords: [
    'Zoroastrianism',
    'Parsi',
    'Cultural Heritage',
    'Oral History',
    'Generations Exchange',
    'Navjote',
    'Navroz',
    'Atash Behram',
    'The Last Words',
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-GB">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=EB+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Inter:wght@400;500;600&family=Oswald:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-heritage-beige text-heritage-charcoal min-h-screen flex flex-col font-sans selection:bg-heritage-gold/30 selection:text-heritage-charcoal">
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
