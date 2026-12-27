import React from 'react';
import Link from 'next/link';

export const ComunicacaoDeCrise: React.FC = () => (
  <>
    <h2>Quando um problema vira crise</h2>
    <p>
      Nem todo problema é crise. Uma reclamação isolada se resolve no atendimento. A crise começa
      quando o fato sai da rotina, atrai atenção de fora e põe em dúvida a capacidade ou a
      honestidade da empresa.
    </p>
    <p>Três perguntas ajudam a separar uma coisa da outra:</p>
    <ul>
      <li>Alguém foi ou pode ser prejudicado?</li>
      <li>O assunto já saiu do canal em que começou?</li>
      <li>O silêncio da empresa pode ser lido como confissão ou descaso?</li>
    </ul>
    <p>Se a resposta for sim para qualquer uma delas, trate o caso como crise.</p>

    <h2>Comunicação de crise e gestão de crise são a mesma coisa?</h2>
    <p>
      Não. A gestão de crise resolve o fato: conter o vazamento, atender as vítimas, retomar a
      operação. A comunicação de crise explica o fato e o que está sendo feito. As duas andam juntas,
      porque nenhuma nota oficial sustenta uma empresa que não agiu.
    </p>
    <div className="table-scroll" tabIndex={0} role="region" aria-label="Gestão e comunicação de crise">
      <table>
        <thead>
          <tr>
            <td />
            <th scope="col">Gestão de crise</th>
            <th scope="col">Comunicação de crise</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">Pergunta central</th>
            <td>O que fazer?</td>
            <td>O que dizer, a quem e quando?</td>
          </tr>
          <tr>
            <th scope="row">Quem conduz</th>
            <td>Direção, operação e jurídico</td>
            <td>Comunicação e porta-voz</td>
          </tr>
          <tr>
            <th scope="row">Entrega</th>
            <td>Contenção, reparo e prevenção</td>
            <td>Nota oficial, entrevistas e avisos internos</td>
          </tr>
        </tbody>
      </table>
    </div>

    <h2>As três fases da comunicação de crise</h2>
    <h3>Antes: prevenção</h3>
    <p>
      Liste os riscos mais prováveis do seu negócio. Defina quem decide, quem fala e quem precisa ser
      avisado primeiro. Deixe modelos de nota aprovados pelo jurídico. É o trabalho que mais poupa
      tempo quando a crise chega.
    </p>
    <h3>Primeiras 72 horas: resposta</h3>
    <p>
      Confirme os fatos, publique um posicionamento e mantenha uma só versão em todos os canais. O{' '}
      <Link href="/guias/primeiras-24-horas/">guia das primeiras 24 horas</Link> detalha essa etapa.
    </p>
    <h3>Depois: recuperação</h3>
    <p>
      Cumpra em público o que foi prometido em público. Acompanhe a repercussão, registre o que
      funcionou e corrija o protocolo.
    </p>

    <h2>O que entra em um plano de comunicação de crise</h2>
    <ul>
      <li>Lista dos riscos mais prováveis e do impacto de cada um.</li>
      <li>Comitê de crise, com nomes, telefones e substitutos.</li>
      <li>Porta-voz titular e reserva, ambos treinados.</li>
      <li>Mapa de públicos: equipe, clientes, imprensa, órgãos reguladores e parceiros.</li>
      <li>
        Modelos de <Link href="/guias/nota-oficial/">nota oficial</Link>, comunicado interno e resposta
        para redes sociais.
      </li>
      <li>Rotina de monitoramento e critério para encerrar a crise.</li>
    </ul>

    <h2>Quem deve ser o porta-voz</h2>
    <p>
      Alguém que conheça os fatos, tenha autoridade para responder por eles e mantenha a calma sob
      pressão. Nem sempre é o presidente. Em assunto técnico, um especialista treinado costuma
      responder melhor. Quando há vítimas, a presença da liderança pesa mais.
    </p>

    <h2>Para saber mais</h2>
    <ul>
      <li>
        <a href="https://www.uesb.br/wp-content/uploads/dlm_uploads/2021/09/Manual-de-Gestao-de-Crises-2021.pdf">
          Manual de Gestão de Crises, da Universidade Estadual do Sudoeste da Bahia (PDF)
        </a>
      </li>
    </ul>
  </>
);
