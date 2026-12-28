import type { Metadata, Viewport } from 'next';
import { lora, geist, jetbrainsMono } from '@/src/lib/fonts';
import { SITE_URL } from '@/src/lib/site';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Sem Crise',
  authors: [{ name: 'Sem Crise', url: SITE_URL }],
  creator: 'Sem Crise',
  publisher: 'Sem Crise',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#FFFFFF',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="pt-BR"
      suppressHydrationWarning
      className={`${lora.variable} ${geist.variable} ${jetbrainsMono.variable}`}
    >
      <body>
        <noscript>
          <style>{'[data-reveal]{opacity:1!important;transform:none!important}'}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
