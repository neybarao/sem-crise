import React from 'react';
import { PillLink } from './PillLink';
import { Reveal } from './Reveal';

const PHASES = [
  {
    id: 'prevencao',
    when: 'Antes',
    title: 'Prevenção',
    body: 'Encontre os pontos frágeis da imagem da empresa antes que virem manchete. E deixe o protocolo pronto antes de precisar dele.',
  },
  {
    id: 'resposta',
    when: 'Primeiras 72 horas',
    title: 'Resposta',
    body: 'Assuma a narrativa. Nota oficial, preparo do porta-voz e a ordem certa para falar com imprensa, equipe e clientes.',
  },
  {
    id: 'recuperacao',
    when: 'Depois',
    title: 'Recuperação',
    body: 'Silêncio não reconstrói reputação. Acompanhe a repercussão, ajuste o posicionamento e volte a mostrar o valor da empresa.',
  },
];

export const Metodo: React.FC = () => (
  <section className="method" id="metodo">
    <div className="container">
      <div className="section-head">
        <h2 className="section-h2">Protocolo antes do pânico.</h2>
        <p className="section-lead">
          Na crise, improvisar custa caro: cada resposta apressada aumenta o estrago. O Método Sem
          Crise organiza o trabalho em três momentos, para que a próxima decisão já esteja pronta
          quando você precisar dela.
        </p>
      </div>
      <ol className="phases">
        {PHASES.map((phase, i) => (
          <li key={phase.id} id={phase.id}>
            <Reveal order={i} className="phase">
              <p className="phase-when">{phase.when}</p>
              <h3 className="phase-title">{phase.title}</h3>
              <p className="phase-body">{phase.body}</p>
            </Reveal>
          </li>
        ))}
      </ol>
      <div className="section-action">
        <PillLink href="#produtos">Ver as ferramentas</PillLink>
      </div>
    </div>
  </section>
);
