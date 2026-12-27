import React from 'react';
import { Photo } from './Photo';
import { Reveal } from './Reveal';
import { CONTACT_EMAIL } from '@/src/lib/site';

interface Product {
  id: string;
  title: string;
  body: string;
  price: string;
  details: string;
  /** Texto do botão enquanto não há link de compra. */
  request: string;
  /** Link do checkout (Hotmart, Kiwify, Stripe). Quando existe, o botão vira "Comprar". */
  checkoutUrl?: string;
  /** Foto do cartão largo, que ocupa duas colunas. */
  photo?: string;
}

interface Tier {
  name: string;
  desc: string;
  products: Product[];
}

export const TIERS: Tier[] = [
  {
    name: 'Para começar',
    desc: 'Materiais curtos, para usar hoje.',
    products: [
      {
        id: 'manual-das-primeiras-24-horas',
        title: 'Manual das Primeiras 24 Horas',
        body: 'O que fazer hora a hora, quem acionar e o que nunca dizer. Inclui checklist para imprimir e modelo de nota oficial.',
        price: 'R$ 47',
        details: 'e-book + checklist',
        request: 'Pedir o manual',
      },
      {
        id: '50-frases-proibidas',
        title: '50 Frases Proibidas do Porta-Voz',
        body: 'As frases que pioram qualquer crise e como reformular cada uma. Leitura curta, com versão em áudio.',
        price: 'R$ 27',
        details: 'e-book + áudio',
        request: 'Pedir o e-book',
      },
      {
        id: 'diagnostico-de-vulnerabilidade',
        title: 'Diagnóstico de Vulnerabilidade',
        body: 'Responda a 60 perguntas sobre a sua empresa e descubra o tamanho do risco para a reputação dela.',
        price: 'R$ 67',
        details: 'PDF editável',
        request: 'Pedir o diagnóstico',
      },
    ],
  },
  {
    name: 'Para conduzir a resposta',
    desc: 'Manuais e modelos para a equipe trabalhar.',
    products: [
      {
        id: 'protocolo-sem-crise',
        title: 'Protocolo Sem Crise',
        body: 'O manual completo, com 15 modelos editáveis: árvore de decisão, mapa de públicos, roteiro de coletiva e plano de comunicação interna.',
        price: 'R$ 297',
        details: 'manual + modelos',
        request: 'Pedir o protocolo',
      },
      {
        id: 'biblioteca-de-notas-oficiais',
        title: 'Biblioteca de Notas Oficiais',
        body: 'Mais de 40 notas prontas para adaptar: acidente de trabalho, vazamento de dados, demissão em massa, denúncia de assédio e outras.',
        price: 'R$ 197',
        details: '40+ modelos .docx',
        request: 'Pedir a biblioteca',
      },
      {
        id: 'crise-em-redes-sociais',
        title: 'Gestão de Crise em Redes Sociais',
        body: 'Quando responder, quando ignorar e como lidar com perfis hostis. Inclui um banco de respostas para adaptar.',
        price: 'R$ 247',
        details: 'manual + respostas',
        request: 'Pedir o manual',
      },
    ],
  },
  {
    name: 'Para ter apoio contínuo',
    desc: 'Um plano só seu ou novidades todo mês.',
    products: [
      {
        id: 'plano-sob-medida',
        title: 'Plano Sob Medida',
        body: 'Você responde a um questionário detalhado e recebe o plano de gestão de crise da sua empresa em até 7 dias úteis.',
        price: 'R$ 1.497',
        details: 'em até 7 dias úteis',
        request: 'Pedir meu plano',
      },
      {
        id: 'clube-sem-crise',
        title: 'Clube Sem Crise',
        body: 'Comunidade fechada para assessores e profissionais de comunicação. Todo mês, dois materiais novos e a análise de um caso recente do noticiário, além de acesso ao arquivo completo.',
        price: 'R$ 97',
        details: 'por mês ou R$ 897 por ano',
        request: 'Pedir acesso ao clube',
        photo: 'mesa-redonda',
      },
    ],
  },
];

const requestHref = (title: string) =>
  `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`Tenho interesse: ${title}`)}`;

export const Produtos: React.FC = () => (
  <section className="products" id="produtos">
    <div className="container">
      <h2 className="section-h2">Ferramentas para cada fase da crise.</h2>
      <p className="products-sub">
        Do primeiro checklist ao plano completo. Escolha pelo que você precisa resolver agora.
      </p>
      {TIERS.map((tier) => (
        <div className="tier" key={tier.name}>
          <div className="tier-head">
            <h3>{tier.name}</h3>
            <p>{tier.desc}</p>
          </div>
          <div className="products-grid">
            {tier.products.map((product, i) => (
              <Reveal key={product.id} order={i} className={product.photo ? 'product-wide' : undefined}>
                <article className="product-card" id={product.id}>
                  {product.photo && (
                    <Photo
                      name={product.photo}
                      alt=""
                      className="product-photo"
                      sizes="(max-width: 768px) 92vw, 380px"
                    />
                  )}
                  <h4 className="product-title">{product.title}</h4>
                  <p className="product-body">{product.body}</p>
                  <p className="product-price">
                    {product.price} <span>{product.details}</span>
                  </p>
                  <a
                    className="product-link"
                    href={product.checkoutUrl ?? requestHref(product.title)}
                    aria-label={product.checkoutUrl ? `Comprar ${product.title}` : `${product.request}: ${product.title}`}
                  >
                    {product.checkoutUrl ? 'Comprar' : product.request}
                  </a>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      ))}
    </div>
  </section>
);
