import type { Metadata, Viewport } from 'next';
import { aulenoBrand } from '@/lib/brand';
import './auleno-tokens.css';
import './auleno-motion.css';
import './globals.css';
import './auleno-premium.css';
import './auleno-final.css';
import './auleno-fidelity.css';

export const viewport: Viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover', themeColor: aulenoBrand.themeColor.dark };

export const metadata: Metadata = {
  title: aulenoBrand.title,
  description: aulenoBrand.description,
  applicationName: aulenoBrand.name,
  icons: { icon: [{url:'/brand/favicon.ico',sizes:'any'},{url:'/brand/auleno-icon.svg',type:'image/svg+xml'}], apple: '/brand/apple-touch-icon.png' },
  ...(process.env.STUDY_HUB_DESKTOP_BUILD !== '1' ? { manifest: '/auleno.webmanifest' } : {}),
  other: { 'application-version': aulenoBrand.version },
};

export default function RootLayout({ children }: Readonly<{children: React.ReactNode}>) {
  return <html lang="en" suppressHydrationWarning>
    <head><script src="/auleno-theme-init.js"/></head>
    <body suppressHydrationWarning>{children}</body>
  </html>;
}
