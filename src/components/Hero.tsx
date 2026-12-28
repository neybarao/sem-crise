import React from 'react';
import { HeroPhoto } from './HeroPhoto';
import { PillLink } from './PillLink';

/** Os círculos do logo em três estados: ponto isolado, ondas se espalhando, onda contida. */
const MOMENTS = [
  {
    title: 'Quero me preparar',
    href: '#diagnostico-de-vulnerabilidade',
    icon: <circle cx="12" cy="12" r="4" fill="currentColor" />,
  },
  {
    title: 'A crise começou',
    href: '#manual-das-primeiras-24-horas',
    icon: (
      <>
        <circle cx="12" cy="12" r="3" fill="currentColor" />
        <circle cx="12" cy="12" r="6.5" />
        <circle cx="12" cy="12" r="10.5" />
      </>
    ),
  },
  {
    title: 'O pior já passou',
    href: '#recuperacao',
    icon: (
      <>
        <circle cx="12" cy="12" r="3" fill="currentColor" />
        <circle cx="12" cy="12" r="10" strokeWidth="3" />
      </>
    ),
  },
];

const Shoulder: React.FC<{ side: 'left' | 'right' }> = ({ side }) => (
  <svg className={`shoulder shoulder-${side}`} viewBox="0 0 80 100" preserveAspectRatio="none" aria-hidden="true">
    <path d="M0 100C44 100 36 0 80 0V100Z" fill="currentColor" />
  </svg>
);

export const Hero: React.FC = () => (
  <section className="hero" id="hero">
    <div className="container hero-content">
      <p className="hero-kicker">Assessoria de comunicação de crise</p>
      <h1 className="hero-h1">
        <span>A crise é inevitável. </span>
        <span>O estrago, não.</span>
      </h1>
      <p className="hero-sub">
        Manuais, modelos e protocolos para você saber o que dizer, a quem e em que ordem quando a
        imagem da empresa está em jogo.
      </p>
      <PillLink href="#gratuitos">Receber materiais gratuitos</PillLink>
    </div>

    <div className="hero-panel">
      <HeroPhoto />
      <div className="hero-note hero-note-start">
        <p className="hero-figure">24h</p>
        <p>As primeiras horas definem o tamanho do estrago.</p>
      </div>
      <div className="hero-note hero-note-end">
        <p className="hero-note-title">Método Sem Crise</p>
        <p>Prevenção, resposta e recuperação em um só protocolo.</p>
      </div>
      <nav className="moments" aria-labelledby="moments-title">
        <Shoulder side="left" />
        <Shoulder side="right" />
        <h2 id="moments-title">Em que momento você está?</h2>
        <ul>
          {MOMENTS.map((moment) => (
            <li key={moment.href}>
              <a href={moment.href}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  {moment.icon}
                </svg>
                {moment.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  </section>
);
