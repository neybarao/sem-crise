import React from 'react';
import Link from 'next/link';

export const Primeiras24Horas: React.FC = () => (
  <>
    <h2>Primeira hora: reúna quem decide e confirme os fatos</h2>
    <ol>
      <li>Acione o comitê: direção, comunicação, jurídico e a área envolvida.</li>
      <li>
        Separe em duas listas o que está confirmado e o que é suposição. Só a primeira pode ser dita
        em público.
      </li>
      <li>Escolha um porta-voz. Todos os outros encaminham os pedidos para essa pessoa.</li>
      <li>Suspenda publicações programadas e campanhas no ar.</li>
      <li>Comece um registro com horário, fato, decisão e responsável.</li>
    </ol>
    <p>
      Se há pessoas em risco, o atendimento a elas vem antes de qualquer comunicado.
    </p>

    <h2>Até a terceira hora: publique o primeiro posicionamento</h2>
    <p>
      Você não precisa de todas as respostas para falar. Precisa mostrar que a empresa sabe do fato,
      está agindo e vai voltar com informações. Um primeiro posicionamento pode ter três frases:
    </p>
    <blockquote>
      <p>
        Tomamos conhecimento de [fato] às [hora] de hoje. Já [ação em andamento] e estamos apurando o
        que aconteceu. Vamos divulgar novas informações até [hora], neste canal.
      </p>
    </blockquote>
    <p>
      Prometa apenas o horário que você consegue cumprir. Se até lá não houver novidade, publique
      isso.
    </p>

    <h2>Em que ordem avisar cada público</h2>
    <ol>
      <li>Pessoas afetadas e suas famílias.</li>
      <li>Equipe interna, que será procurada por todos os outros.</li>
      <li>Autoridades e órgãos reguladores, quando a lei exigir.</li>
      <li>Clientes e parceiros atingidos.</li>
      <li>Imprensa e redes sociais.</li>
    </ol>
    <p>
      Na prática, o intervalo entre um aviso e outro pode ser de minutos. O que importa é que ninguém
      diretamente envolvido descubra pela imprensa.
    </p>

    <h2>Até o fim do dia: atualize e corrija</h2>
    <ul>
      <li>
        Publique a <Link href="/guias/nota-oficial/">nota oficial</Link> completa assim que os fatos
        principais estiverem confirmados.
      </li>
      <li>Responda aos jornalistas dentro do prazo deles, mesmo que seja para dizer que ainda apura.</li>
      <li>Corrija informação errada com o dado certo e a fonte, sem atacar quem publicou.</li>
      <li>Acompanhe as perguntas que se repetem. Elas mostram o que a nota não explicou.</li>
      <li>Termine o dia com uma reunião curta: o que mudou, o que falta e quem faz o quê amanhã.</li>
    </ul>

    <h2>O que evitar nas primeiras 24 horas</h2>
    <ul>
      <li>
        <strong>Dizer “nada a declarar”.</strong> Quem ouve entende que há algo a esconder.
      </li>
      <li>
        <strong>Especular sobre a causa.</strong> Uma correção no dia seguinte vira nova notícia.
      </li>
      <li>
        <strong>Culpar alguém antes da apuração.</strong> Funcionário, fornecedor ou vítima.
      </li>
      <li>
        <strong>Apagar comentários críticos.</strong> A captura de tela circula mais que o
        comentário. Remova só ofensas e dados pessoais, com regra publicada.
      </li>
      <li>
        <strong>Ter mais de uma versão.</strong> A diferença entre duas respostas passa a ser o
        assunto.
      </li>
    </ul>

    <h2>Em vazamento de dados há prazo legal</h2>
    <p>
      Quando o incidente pode causar risco ou dano relevante aos titulares, a empresa tem três dias
      úteis para comunicar a Autoridade Nacional de Proteção de Dados (ANPD) e as pessoas afetadas,
      contados de quando soube que dados pessoais foram atingidos. O prazo dobra para agentes de
      pequeno porte. A regra está na Resolução CD/ANPD nº 15, de 2024. Confirme com o jurídico como
      ela se aplica ao seu caso.
    </p>

    <h2>Fontes</h2>
    <ul>
      <li>
        <a href="https://www.normasbrasil.com.br/norma/?id=458235">
          Resolução CD/ANPD nº 15, de 24 de abril de 2024
        </a>
      </li>
      <li>
        <a href="https://ucb2.catolica.edu.br/portal/wp-content/uploads/2023/06/Guia-de-Bolso-de-Relacionamento-com-a-Imprensa-e-Crise-de-Imagem.pdf">
          Guia de Bolso de Relacionamento com a Imprensa e Crise de Imagem, no portal da Universidade
          Católica de Brasília (PDF)
        </a>
      </li>
    </ul>
  </>
);
