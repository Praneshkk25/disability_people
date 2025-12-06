import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import { AuthProvider } from '@/components/providers/auth-provider';
import { I18nProvider } from '@/components/providers/i18n-provider';
import { SiteHeader } from '@/components/layout/site-header';
import { SiteFooter } from '@/components/layout/site-footer';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: {
    default: 'AccessForAll - Making the Web Accessible',
    template: '%s | AccessForAll',
  },
  description: 'An inclusive platform with accessibility features for everyone',
  applicationName: 'AccessForAll',
  keywords: ['accessibility', 'disability', 'inclusion', 'a11y', 'web accessibility', 'screen reader'],
  authors: [{ name: 'Your Name' }],
  creator: 'Your Name',
  publisher: 'AccessForAll',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://yourapp.com',
    siteName: 'AccessForAll',
    title: 'AccessForAll - Making the Web Accessible',
    description: 'An inclusive platform with accessibility features for everyone',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AccessForAll - Making the Web Accessible',
    description: 'An inclusive platform with accessibility features for everyone',
    creator: '@youraccount',
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0f172a' },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={inter.variable}>
      <body className="min-h-screen bg-background font-sans antialiased">
        <AuthProvider>
          <I18nProvider>
            <div className="relative flex min-h-screen flex-col">
              <SiteHeader />
              <main className="flex-1">{children}</main>
              <SiteFooter />
            </div>
          </I18nProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
