import {
  Nav,
  Hero,
  Metodo,
  Produtos,
  Isca,
  Principio,
  Newsletter,
  Footer,
} from '@/src/components';
import { MotionProvider } from '@/src/components/MotionProvider';
import { CONTACT_EMAIL } from '@/src/lib/site';

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Sem Crise',
  description: 'Assessoria de comunicação de crise',
  url: 'https://semcrise.com.br',
  logo: 'https://semcrise.com.br/assets/LOGO-dark.svg',
  sameAs: ['https://linkedin.com/company/sem-crise'],
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'customer support',
    email: CONTACT_EMAIL,
  },
  areaServed: 'BR',
};

export default function Home() {
  return (
    <MotionProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <a href="#conteudo" className="skip-link">
        Ir para o conteúdo
      </a>
      <Nav />
      <main id="conteudo" tabIndex={-1}>
        <Hero />
        <Metodo />
        <Produtos />
        <Isca />
        <Principio />
        <Newsletter />
      </main>
      <Footer />
    </MotionProvider>
  );
}
