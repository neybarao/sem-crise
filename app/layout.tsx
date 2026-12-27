import type { Metadata, Viewport } from 'next';
import { lora, geist, jetbrainsMono } from '@/src/lib/fonts';
import './globals.css';

const title = 'Sem Crise | Assessoria de comunicação de crise';
const description =
  'Manuais, modelos e protocolos de comunicação de crise para saber o que dizer, a quem e em que ordem. Comece pelos materiais gratuitos.';

export const metadata: Metadata = {
  metadataBase: new URL('https://semcrise.com.br'),
  title,
  description,
  keywords: ['comunicação de crise', 'assessoria de crise', 'gestão de crise', 'nota oficial', 'porta-voz', 'reputação corporativa'],
  authors: [{ name: 'Sem Crise' }],
  creator: 'Sem Crise',
  publisher: 'Sem Crise',
  robots: 'index, follow',
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: '/',
    siteName: 'Sem Crise',
    title: 'A crise é inevitável. O estrago, não.',
    description,
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Sem Crise. A crise é inevitável. O estrago, não.',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'A crise é inevitável. O estrago, não.',
    description,
    images: ['/og-image.png'],
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0F1B2D',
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
