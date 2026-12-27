import React from 'react';
import { Photo } from './Photo';
import { Reveal } from './Reveal';

export const Principio: React.FC = () => (
  <section className="principle" aria-label="Nosso princípio">
    <div className="principle-photo">
      <Photo name="bastidores" alt="" ratio="16:9" sizes="(max-width: 768px) 800px, 1248px" />
    </div>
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
