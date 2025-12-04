import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { ThemeProvider } from '@/hooks/useTheme';
import './globals.css';
import './globals-additional.css';
import { Toaster } from 'sonner';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'HomeVisor - Your 24/7 Home Manager',
  description: 'Manage and monitor your home assets with AI-powered insights. Track HVAC systems, water heaters, furnaces, and more.',
  keywords: ['home management', 'HVAC', 'home maintenance', 'asset tracking'],
  authors: [{ name: 'HomeVisor' }],
  icons: {
    icon: '/icon.svg',
    apple: '/icon.svg',
  },
  openGraph: {
    title: 'HomeVisor - Your 24/7 Home Manager',
    description: 'Manage and monitor your home assets with AI-powered insights.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'HomeVisor - Your 24/7 Home Manager',
    description: 'Manage and monitor your home assets with AI-powered insights.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider>
          {children}
          <Toaster position="top-center" />
        </ThemeProvider>
      </body>
    </html>
  );
}

