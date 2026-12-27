import {
  Nav,
  Hero,
  Metodo,
  Produtos,
  Isca,
  Principio,
  Perguntas,
  Newsletter,
  Footer,
} from '@/src/components';
import { MotionProvider } from '@/src/components/MotionProvider';
import { JsonLd } from '@/src/components/JsonLd';
import { TIERS } from '@/src/components/Produtos';
import { homeGraph, pageMetadata } from '@/src/lib/seo';

export const metadata = pageMetadata({
  title: 'Comunicação de crise: manuais e modelos',
  socialTitle: 'A crise é inevitável. O estrago, não.',
  description:
    'Manuais, modelos e protocolos de comunicação de crise para saber o que dizer, a quem e em que ordem. Comece pelos materiais gratuitos.',
  path: '/',
});

const products = TIERS.flatMap((tier) => tier.products);

export default function Home() {
  return (
    <MotionProvider>
      <JsonLd data={homeGraph(products)} />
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
        <Perguntas />
        <Newsletter />
      </main>
      <Footer />
    </MotionProvider>
  );
}
