import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

export const metadata: Metadata = {
  title: 'The Last Words – Generations Exchange | Parsi & Zoroastrian Cultural Archive',
  description: 'A digital cultural heritage platform preserving Zoroastrian beliefs, traditions, oral histories, and family memories passed down through generations.',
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
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600;700&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600&family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-parsi-ivory text-parsi-indigo min-h-screen flex flex-col font-sans selection:bg-parsi-gold/30 selection:text-parsi-indigo">
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
