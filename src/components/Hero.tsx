import React from 'react';
import { Photo } from './Photo';
import { Ripple } from './Ripple';

const MOMENTS = [
  {
    title: 'Quero me preparar',
    desc: 'Descubra os pontos frágeis da sua empresa',
    href: '#diagnostico-de-vulnerabilidade',
  },
  {
    title: 'A crise começou',
    desc: 'Veja o que fazer nas primeiras 24 horas',
    href: '#manual-das-primeiras-24-horas',
  },
  {
    title: 'O pior já passou',
    desc: 'Entenda como reconstruir a confiança',
    href: '#recuperacao',
  },
];

export const Hero: React.FC = () => (
  <section className="hero" id="hero">
    <div className="hero-photo">
      <Photo name="coletiva" alt="" ratio="16:9" sizes="(max-width: 960px) 800px, 1600px" priority />
      <Ripple />
    </div>
    <div className="container hero-inner">
      <div className="hero-content">
        <p className="hero-kicker">Assessoria de comunicação de crise</p>
        <h1 className="hero-h1">
          A crise é inevitável. <em>O estrago, não.</em>
        </h1>
        <p className="hero-sub">
          Manuais, modelos e protocolos para você saber o que dizer, a quem e em que ordem quando a
          imagem da empresa está em jogo.
        </p>
        <div className="hero-btns">
          <a href="#gratuitos" className="btn-primary">
            Receber materiais gratuitos
          </a>
          <a href="#metodo" className="btn-ghost">
            Conhecer o método
          </a>
        </div>
      </div>
      <nav className="moments" aria-labelledby="moments-title">
        <h2 id="moments-title">Em que momento você está?</h2>
        <ul>
          {MOMENTS.map((m) => (
            <li key={m.href}>
              <a href={m.href}>
                <span className="moment-title">{m.title}</span>
                <span className="moment-desc">{m.desc}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  </section>
);
