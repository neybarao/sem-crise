import React from 'react';
import { Reveal } from './Reveal';

export const Principio: React.FC = () => (
  <section className="principle" aria-label="Nosso princípio">
    <div className="container">
      <Reveal>
        <p>
          <span>A marca é a protagonista. </span>
          <span>O porta-voz, o instrumento. </span>
          <em>Nós ficamos nos bastidores.</em>
        </p>
      </Reveal>
    </div>
  </section>
);
