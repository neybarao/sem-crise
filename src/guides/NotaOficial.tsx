import React from 'react';
import Link from 'next/link';

export const NotaOficial: React.FC = () => (
  <>
    <h2>O que a nota precisa responder</h2>
    <ol>
      <li>
        <strong>O que aconteceu.</strong> Fato, local e data, só com o que está confirmado.
      </li>
      <li>
        <strong>Quem foi afetado.</strong> Cite as pessoas antes de citar a empresa. Preserve nomes e
        dados pessoais.
      </li>
      <li>
        <strong>O que já foi feito.</strong> Ações concretas, com horário quando possível.
      </li>
      <li>
        <strong>O que vem agora.</strong> Próximos passos e quando haverá nova informação.
      </li>
      <li>
        <strong>Onde falar com a empresa.</strong> Um canal para os afetados e outro para a imprensa.
      </li>
    </ol>

    <h2>Exemplo de nota oficial</h2>
    <p>Caso fictício. Troque os trechos entre colchetes pelos fatos da sua empresa.</p>
    <blockquote>
      <p>
        <strong>Nota oficial: acidente na unidade de [cidade]</strong>
      </p>
      <p>
        Na manhã de [data], um acidente na unidade de [cidade] feriu [número] pessoas da nossa equipe.
        Elas foram atendidas no local e levadas ao hospital. As famílias já foram avisadas e estão
        sendo acompanhadas por nós.
      </p>
      <p>
        A operação da unidade está suspensa desde as [hora]. Acionamos as autoridades e colaboramos
        com a apuração das causas.
      </p>
      <p>
        Vamos publicar uma atualização até as [hora] de hoje, nesta página. Familiares podem ligar
        para [telefone]. Jornalistas podem escrever para [e-mail].
      </p>
      <p>[Nome da empresa], [data e hora]</p>
    </blockquote>

    <h2>O que cortar antes de publicar</h2>
    <div className="table-scroll" tabIndex={0} role="region" aria-label="Frases para trocar em uma nota oficial">
      <table>
        <thead>
          <tr>
            <th scope="col">Evite</th>
            <th scope="col">Por quê</th>
            <th scope="col">Prefira</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>“Lamentamos o ocorrido.”</td>
            <td>Esconde o fato</td>
            <td>“Lamentamos o acidente que feriu duas pessoas.”</td>
          </tr>
          <tr>
            <td>“Se alguém se sentiu ofendido...”</td>
            <td>Põe a culpa em quem reclamou</td>
            <td>“Erramos ao publicar o anúncio. Ele foi retirado.”</td>
          </tr>
          <tr>
            <td>“Foi um caso isolado.”</td>
            <td>Afirma o que ainda não foi apurado</td>
            <td>“Estamos verificando se houve outros casos.”</td>
          </tr>
          <tr>
            <td>“Medidas cabíveis serão tomadas.”</td>
            <td>Não diz nada</td>
            <td>“A operação está suspensa até o fim da vistoria.”</td>
          </tr>
        </tbody>
      </table>
    </div>

    <h2>A nota deve pedir desculpas?</h2>
    <p>
      Quando o erro está confirmado, sim. Diga qual foi o erro, a quem atingiu e o que muda. Quando a
      causa ainda está em apuração, demonstre cuidado com os afetados sem atribuir culpa. Combine o
      texto com o jurídico, porque reconhecer responsabilidade pode ter efeito legal.
    </p>

    <h2>Quando não publicar uma nota</h2>
    <p>
      Se o caso atinge poucas pessoas e não saiu do canal de origem, responda ali mesmo. Uma nota
      pública pode levar o assunto a quem ainda não sabia. Deixe o texto pronto e acompanhe.
    </p>

    <h2>Revisão antes de publicar</h2>
    <ul>
      <li>Cada frase foi confirmada por quem responde pelo assunto?</li>
      <li>O fato aparece no primeiro parágrafo?</li>
      <li>Alguém de fora da empresa entende sem explicação?</li>
      <li>O jurídico e a direção leram a mesma versão?</li>
      <li>A equipe interna recebe antes ou junto com a imprensa?</li>
    </ul>
    <p>
      Se a crise acabou de começar, siga também o{' '}
      <Link href="/guias/primeiras-24-horas/">passo a passo das primeiras 24 horas</Link>.
    </p>
  </>
);
