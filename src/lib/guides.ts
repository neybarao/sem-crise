export interface Guide {
  slug: string;
  title: string;
  /** Título para o resultado de busca, sem a marca. */
  seoTitle: string;
  description: string;
  /** Resposta direta à pergunta do título, em até três frases. */
  answer: string;
  /** Nome do original em photos/, sem extensão. */
  photo: string;
  published: string;
  /** Mude só quando o conteúdo mudar de verdade. */
  updated: string;
  next: { text: string; label: string; href: string };
}

export const GUIDES: Guide[] = [
  {
    slug: 'comunicacao-de-crise',
    title: 'O que é comunicação de crise',
    seoTitle: 'O que é comunicação de crise e como fazer',
    description:
      'Entenda o que é comunicação de crise, como ela difere da gestão de crise e o que fazer antes, durante e depois para proteger a reputação da empresa.',
    answer:
      'Comunicação de crise é o trabalho de decidir o que a empresa diz, a quem, por quem e em que ordem quando um fato ameaça sua reputação. Começa antes do problema, com um protocolo pronto, e só termina quando a confiança volta.',
    photo: 'ondas',
    published: '2026-12-27',
    updated: '2026-12-27',
    next: {
      text: 'O Protocolo Sem Crise reúne o manual completo e 15 modelos editáveis, da árvore de decisão ao roteiro de coletiva.',
      label: 'Conhecer o protocolo',
      href: '/#protocolo-sem-crise',
    },
  },
  {
    slug: 'primeiras-24-horas',
    title: 'O que fazer nas primeiras 24 horas de uma crise de imagem',
    seoTitle: 'Crise de imagem: o que fazer nas primeiras 24h',
    description:
      'Passo a passo das primeiras 24 horas de uma crise de imagem: quem reunir, o que confirmar, quando publicar o primeiro posicionamento e o que evitar.',
    answer:
      'Reúna quem decide, separe o que está confirmado do que é suposição, escolha um único porta-voz e publique um primeiro posicionamento curto. Fale com a equipe interna antes ou ao mesmo tempo que com a imprensa. Depois, atualize sempre que houver fato novo.',
    photo: 'madrugada',
    published: '2026-12-27',
    updated: '2026-12-27',
    next: {
      text: 'O Manual das Primeiras 24 Horas detalha o que fazer hora a hora, com checklist para imprimir e modelo de nota oficial.',
      label: 'Conhecer o manual',
      href: '/#manual-das-primeiras-24-horas',
    },
  },
  {
    slug: 'nota-oficial',
    title: 'Como escrever uma nota oficial em uma crise',
    seoTitle: 'Como escrever uma nota oficial (com exemplo)',
    description:
      'Veja o que uma nota oficial precisa dizer, em que ordem, o que cortar antes de publicar e um exemplo pronto para adaptar à situação da sua empresa.',
    answer:
      'Uma nota oficial diz, nesta ordem, o que aconteceu, quem foi afetado, o que a empresa já fez, o que vai fazer e onde obter informações. Use só fatos confirmados, frases curtas e nenhuma suposição sobre culpa ou causa.',
    photo: 'lapis',
    published: '2026-12-27',
    updated: '2026-12-27',
    next: {
      text: 'A Biblioteca de Notas Oficiais tem mais de 40 modelos para adaptar, de acidente de trabalho a vazamento de dados.',
      label: 'Conhecer a biblioteca',
      href: '/#biblioteca-de-notas-oficiais',
    },
  },
];
