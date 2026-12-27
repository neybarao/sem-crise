'use client';

import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll } from 'framer-motion';
import { Photo } from './Photo';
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

export const Metodo: React.FC = () => {
  const ref = useRef<HTMLOListElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 55%'] });

  return (
    <section className="method" id="metodo">
      <div className="container method-grid">
        <div className="method-text">
          <h2 className="section-h2">Protocolo antes do pânico.</h2>
          <p>
            Na crise, improvisar custa caro: cada resposta apressada aumenta o estrago. O Método Sem
            Crise organiza o trabalho em três momentos, para que a próxima decisão já esteja pronta
            quando você precisar dela.
          </p>
          <a href="#produtos" className="btn-primary">
            Ver as ferramentas
          </a>
        </div>
        <ol className="phases" ref={ref}>
          <motion.span
            className="phases-progress"
            aria-hidden="true"
            style={reduceMotion ? undefined : { scaleY: scrollYProgress }}
          />
          {PHASES.map((phase) => (
            <li key={phase.id} id={phase.id} className="phase">
              <Reveal>
                <p className="phase-when">{phase.when}</p>
                <h3 className="phase-title">{phase.title}</h3>
                <p className="phase-body">{phase.body}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
      <div className="container method-photo">
        <Photo
          name="sala-de-reuniao"
          alt="Sala de reunião vazia ao amanhecer, com viva-voz, água e caderno sobre a mesa."
          sizes="(max-width: 1272px) 92vw, 1160px"
        />
      </div>
    </section>
  );
};
