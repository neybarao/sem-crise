import React from 'react';
import Link from 'next/link';

const QUESTIONS: { question: string; answer: React.ReactNode }[] = [
  {
    question: 'O que é comunicação de crise?',
    answer: (
      <>
        É o trabalho de decidir o que a empresa diz, a quem, por quem e em que ordem quando um fato
        ameaça sua reputação. <Link href="/guias/comunicacao-de-crise/">Entenda como funciona</Link>.
      </>
    ),
  },
  {
    question: 'O que fazer primeiro quando a crise começa?',
    answer: (
      <>
        Reúna quem decide, confirme os fatos, escolha um porta-voz e publique um posicionamento
        curto. <Link href="/guias/primeiras-24-horas/">Veja o passo a passo das primeiras 24 horas</Link>.
      </>
    ),
  },
  {
    question: 'O que uma nota oficial precisa dizer?',
    answer: (
      <>
        O que aconteceu, quem foi afetado, o que a empresa já fez, o que vai fazer e onde obter
        informações. <Link href="/guias/nota-oficial/">Veja um exemplo de nota</Link>.
      </>
    ),
  },
  {
    question: 'Empresa pequena precisa de plano de crise?',
    answer:
      'Precisa, em versão curta: quem decide, quem fala, quem avisar primeiro e um modelo de nota. Em equipe pequena, a mesma pessoa acumula funções, e por isso definir antes faz mais diferença.',
  },
  {
    question: 'Para quem são as ferramentas da Sem Crise?',
    answer:
      'Para assessores de imprensa, jornalistas e profissionais de comunicação corporativa. Também servem a donos de empresa que cuidam da própria imagem.',
  },
  {
    question: 'Por qual ferramenta devo começar?',
    answer: (
      <>
        Se a crise já começou, pelo{' '}
        <Link href="/#manual-das-primeiras-24-horas">Manual das Primeiras 24 Horas</Link>. Se ainda há
        tempo para se preparar, pelo{' '}
        <Link href="/#diagnostico-de-vulnerabilidade">Diagnóstico de Vulnerabilidade</Link>.
      </>
    ),
  },
];

export const Perguntas: React.FC = () => (
  <section className="questions panel panel-light" id="perguntas">
    <div className="panel-inner">
      <h2 className="section-h2">Dúvidas comuns sobre comunicação de crise</h2>
      <div className="questions-grid">
        {QUESTIONS.map(({ question, answer }) => (
          <div key={question}>
            <h3 className="question-title">{question}</h3>
            <p className="question-answer">{answer}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);
