import Link from 'next/link';
import { notFound } from 'next/navigation';
import { GuideList } from '@/src/components/GuideList';
import { JsonLd } from '@/src/components/JsonLd';
import { Photo } from '@/src/components/Photo';
import { Shell } from '@/src/components/Shell';
import { ComunicacaoDeCrise } from '@/src/guides/ComunicacaoDeCrise';
import { NotaOficial } from '@/src/guides/NotaOficial';
import { Primeiras24Horas } from '@/src/guides/Primeiras24Horas';
import { GUIDES } from '@/src/lib/guides';
import { guideGraph, pageMetadata } from '@/src/lib/seo';

const CONTENT: Record<string, React.FC> = {
  'comunicacao-de-crise': ComunicacaoDeCrise,
  'primeiras-24-horas': Primeiras24Horas,
  'nota-oficial': NotaOficial,
};

interface Props {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export const generateStaticParams = () => GUIDES.map(({ slug }) => ({ slug }));

const findGuide = async (params: Props['params']) => {
  const { slug } = await params;
  return GUIDES.find((guide) => guide.slug === slug) ?? notFound();
};

export async function generateMetadata({ params }: Props) {
  const guide = await findGuide(params);
  return pageMetadata({
    title: guide.seoTitle,
    socialTitle: guide.title,
    description: guide.description,
    path: `/guias/${guide.slug}/`,
    article: { published: guide.published, updated: guide.updated },
  });
}

const formatDate = (date: string) =>
  new Intl.DateTimeFormat('pt-BR', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(date));

export default async function GuidePage({ params }: Props) {
  const guide = await findGuide(params);
  const Content = CONTENT[guide.slug];

  return (
    <Shell>
      <JsonLd data={guideGraph(guide)} />
      <article>
        <header className="guide-head">
          <div className="container guide-head-grid">
            <div>
              <nav className="breadcrumb" aria-label="Você está em">
                <Link href="/">Início</Link>
                <span aria-hidden="true">/</span>
                <Link href="/guias/">Guias</Link>
              </nav>
              <h1 className="guide-h1">{guide.title}</h1>
              <p className="guide-answer">{guide.answer}</p>
              <p className="guide-date">
                Por Sem Crise. Atualizado em{' '}
                <time dateTime={guide.updated}>{formatDate(guide.updated)}</time>.
              </p>
            </div>
            <Photo name={guide.photo} alt="" sizes="(max-width: 960px) 92vw, 460px" priority />
          </div>
        </header>
        <div className="container">
          <div className="prose">
            <Content />
          </div>
        </div>
      </article>
      <section className="guide-next" aria-label="Próximo passo">
        <div className="container guide-next-inner">
          <p>{guide.next.text}</p>
          <a href={guide.next.href} className="btn-primary">
            {guide.next.label}
          </a>
        </div>
      </section>
      <section className="container guide-index">
        <h2 className="section-h2">Continue lendo</h2>
        <GuideList except={guide.slug} />
      </section>
    </Shell>
  );
}
