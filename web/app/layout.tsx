import type { Metadata, Viewport } from 'next';
import { studyHubBrand } from '@/lib/brand';
import './globals.css';

export const viewport: Viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover', themeColor: studyHubBrand.themeColor.dark };

export const metadata: Metadata = {
  title: studyHubBrand.title,
  description: studyHubBrand.description,
};

export default function RootLayout({ children }: Readonly<{children: React.ReactNode}>) {
  return <html lang="en" suppressHydrationWarning><body suppressHydrationWarning>{children}</body></html>;
}
