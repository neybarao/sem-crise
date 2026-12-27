import React from 'react';
import { EmailForm } from './EmailForm';
import { Photo } from './Photo';

export const Newsletter: React.FC = () => (
  <section className="newsletter" id="newsletter">
    <div className="container newsletter-inner">
      <div>
        <h2 className="section-h2">Uma crise analisada por semana.</h2>
        <p className="section-lead">
          Toda terça de manhã: um caso do noticiário, um princípio para guardar e uma ferramenta para
          aplicar. Cinco minutos de leitura.
        </p>
        <EmailForm
          lista="newsletter"
          submitLabel="Assinar a newsletter"
          note="Sem spam. Cancele quando quiser."
          successTitle="Inscrição feita."
          successBody="A próxima análise chega na terça de manhã."
        />
      </div>
      <Photo
        name="jornais"
        alt="Pilha de jornais dobrados ao lado de uma xícara de café."
        sizes="(max-width: 768px) 92vw, 530px"
      />
    </div>
  </section>
);
