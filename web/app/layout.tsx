import type { Metadata, Viewport } from 'next';
import { aulenoBrand } from '@/lib/brand';
import './globals.css';

export const viewport: Viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover', themeColor: aulenoBrand.themeColor.dark };

export const metadata: Metadata = {
  title: aulenoBrand.title,
  description: aulenoBrand.description,
  applicationName: aulenoBrand.name,
  icons: { icon: '/brand/auleno-icon.svg', apple: '/brand/apple-touch-icon.png' },
  other: { 'application-version': aulenoBrand.version },
};

export default function RootLayout({ children }: Readonly<{children: React.ReactNode}>) {
  return <html lang="en" suppressHydrationWarning><body suppressHydrationWarning>{children}</body></html>;
}
