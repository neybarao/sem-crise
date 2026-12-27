export const SITE_URL = 'https://semcrise.com.br';

export const CONTACT_EMAIL = 'contato@semcrise.com.br';

/**
 * Endereço que recebe os cadastros (POST em JSON: { email, lista }).
 * Enquanto não estiver configurado, os formulários avisam que o envio falhou
 * e indicam o e-mail de contato. Nunca confirmam um cadastro que não aconteceu.
 */
export const LEAD_ENDPOINT = process.env.NEXT_PUBLIC_LEAD_ENDPOINT ?? '';

export const NAV_LINKS = [
  { label: 'Método', href: '/#metodo' },
  { label: 'Ferramentas', href: '/#produtos' },
  { label: 'Gratuitos', href: '/#gratuitos' },
  { label: 'Guias', href: '/guias/' },
  { label: 'Newsletter', href: '/#newsletter' },
];
