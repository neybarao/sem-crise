import type { Metadata } from 'next';
import { CONTACT_EMAIL, SITE_URL } from './site';
import type { Guide } from './guides';

const OG_IMAGE = {
  url: '/og-image.png',
  width: 1200,
  height: 630,
  alt: 'Sem Crise. A crise é inevitável. O estrago, não.',
};

interface PageSeo {
  /** Título sem a marca: "| Sem Crise" entra sozinho. */
  title: string;
  description: string;
  /** Caminho com barra no fim, igual ao endereço publicado. */
  path: string;
  /** Título para redes sociais, quando for diferente do título de busca. */
  socialTitle?: string;
  article?: { published: string; updated: string };
}

export const pageMetadata = ({
  title,
  description,
  path,
  socialTitle = title,
  article,
}: PageSeo): Metadata => ({
  title: `${title} | Sem Crise`,
  description,
  alternates: { canonical: path },
  robots: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  openGraph: {
    ...(article
      ? { type: 'article', publishedTime: article.published, modifiedTime: article.updated }
      : { type: 'website' }),
    locale: 'pt_BR',
    url: path,
    siteName: 'Sem Crise',
    title: socialTitle,
    description,
    images: [OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: socialTitle,
    description,
    images: [OG_IMAGE.url],
  },
});

const ORGANIZATION_ID = `${SITE_URL}/#organizacao`;
const WEBSITE_ID = `${SITE_URL}/#site`;

/**
 * A marca assina todo o conteúdo. Não inclua aqui fundador, equipe ou
 * qualquer dado que identifique quem está por trás dela.
 * Perfis sociais entram em `sameAs` só depois de confirmados.
 */
const organization = {
  '@type': 'Organization',
  '@id': ORGANIZATION_ID,
  name: 'Sem Crise',
  description: 'Assessoria de comunicação de crise',
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/assets/LOGO-dark.svg`,
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'customer support',
    email: CONTACT_EMAIL,
    availableLanguage: 'pt-BR',
  },
  areaServed: 'BR',
  knowsAbout: ['Comunicação de crise', 'Gestão de crise', 'Nota oficial', 'Porta-voz'],
};

export interface SellableProduct {
  id: string;
  title: string;
  body: string;
  price: string;
  checkoutUrl?: string;
}

/** "R$ 1.497" vira "1497.00". */
const toDecimal = (price: string) =>
  Number(price.replace(/[^\d,]/g, '').replace(',', '.')).toFixed(2);

/** Só declara oferta de produto que já pode ser comprado (com `checkoutUrl`). */
export const homeGraph = (products: SellableProduct[]) => ({
  '@context': 'https://schema.org',
  '@graph': [
    organization,
    {
      '@type': 'WebSite',
      '@id': WEBSITE_ID,
      url: `${SITE_URL}/`,
      name: 'Sem Crise',
      inLanguage: 'pt-BR',
      publisher: { '@id': ORGANIZATION_ID },
    },
    ...products
      .filter((product) => product.checkoutUrl)
      .map((product) => ({
        '@type': 'Product',
        '@id': `${SITE_URL}/#${product.id}`,
        name: product.title,
        description: product.body,
        image: `${SITE_URL}/og-image.png`,
        brand: { '@type': 'Brand', name: 'Sem Crise' },
        offers: {
          '@type': 'Offer',
          price: toDecimal(product.price),
          priceCurrency: 'BRL',
          availability: 'https://schema.org/InStock',
          url: product.checkoutUrl,
          seller: { '@id': ORGANIZATION_ID },
        },
      })),
  ],
});

const breadcrumbs = (items: { name: string; path: string }[]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: item.name,
    item: `${SITE_URL}${item.path}`,
  })),
});

export const guidesGraph = () => ({
  '@context': 'https://schema.org',
  '@graph': [
    breadcrumbs([
      { name: 'Início', path: '/' },
      { name: 'Guias', path: '/guias/' },
    ]),
  ],
});

export const guideGraph = (guide: Guide) => {
  const url = `${SITE_URL}/guias/${guide.slug}/`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      organization,
      {
        '@type': 'Article',
        '@id': `${url}#artigo`,
        headline: guide.title,
        description: guide.description,
        image: `${SITE_URL}/fotos/${guide.photo}-1248.webp`,
        datePublished: guide.published,
        dateModified: guide.updated,
        inLanguage: 'pt-BR',
        mainEntityOfPage: url,
        author: { '@type': 'Organization', name: 'Sem Crise', url: `${SITE_URL}/` },
        publisher: { '@id': ORGANIZATION_ID },
      },
      breadcrumbs([
        { name: 'Início', path: '/' },
        { name: 'Guias', path: '/guias/' },
        { name: guide.title, path: `/guias/${guide.slug}/` },
      ]),
    ],
  };
};
