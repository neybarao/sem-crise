import React from 'react';
import { EmailForm } from './EmailForm';
import { Photo } from './Photo';
import { Reveal } from './Reveal';

const MATERIALS = [
  {
    kind: 'Checklist',
    title: '10 sinais de que sua empresa está perto de uma crise',
    desc: 'Diagnóstico rápido, em 3 minutos de leitura.',
  },
  {
    kind: 'Guia',
    title: 'O que dizer nas primeiras 2 horas',
    desc: 'O essencial do manual completo, pronto para aplicar.',
  },
  {
    kind: 'Modelo',
    title: 'Nota oficial com as 7 seções obrigatórias',
    desc: 'Arquivo .docx editável. Você só preenche.',
  },
  {
    kind: 'Quiz',
    title: 'Sua empresa está preparada?',
    desc: 'Teste de 5 minutos que mostra seu risco de reputação.',
  },
];

export const Isca: React.FC = () => (
  <section className="isca" id="gratuitos">
    <div className="container isca-inner">
      <div className="isca-text">
        <h2 className="section-h2">Comece com o que você precisa agora.</h2>
        <p className="section-lead">
          Quatro materiais gratuitos para usar hoje. Deixe seu e-mail e receba todos de uma vez.
        </p>
        <EmailForm
          lista="materiais"
          submitLabel="Receber os materiais"
          note="Sem spam. Cancele quando quiser."
          successTitle="Tudo certo."
          successBody="Os quatro materiais chegam ao seu e-mail em instantes. Se não aparecerem, confira o spam."
        />
      </div>
      <div>
        <Photo
          name="documentos"
          alt="Documentos impressos presos por um clipe, com uma página marcada em laranja."
          className="isca-photo"
          sizes="(max-width: 768px) 92vw, 530px"
        />
        <ul className="materials">
          {MATERIALS.map((item, i) => (
            <li key={item.title}>
              <Reveal order={i} className="material">
                <span className="material-kind">{item.kind}</span>
                <div>
                  <h3 className="material-title">{item.title}</h3>
                  <p className="material-desc">{item.desc}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);
