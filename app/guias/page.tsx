import { GuideList } from '@/src/components/GuideList';
import { JsonLd } from '@/src/components/JsonLd';
import { Shell } from '@/src/components/Shell';
import { guidesGraph, pageMetadata } from '@/src/lib/seo';

export const metadata = pageMetadata({
  title: 'Guias de comunicação de crise',
  description:
    'Guias gratuitos de comunicação de crise: o que é, o que fazer nas primeiras 24 horas e como escrever uma nota oficial, com exemplos para adaptar.',
  path: '/guias/',
});

export default function GuiasPage() {
  return (
    <Shell>
      <JsonLd data={guidesGraph()} />
      <header className="guide-head">
        <div className="container">
          <h1 className="guide-h1">Guias de comunicação de crise</h1>
          <p className="guide-answer">
            Respostas diretas para se preparar, agir nas primeiras horas e escrever o que precisa ser
            dito. Leitura livre, sem cadastro.
          </p>
        </div>
      </header>
      <div className="container guide-index">
        <GuideList />
      </div>
    </Shell>
  );
}
