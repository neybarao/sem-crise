import Link from 'next/link';
import { PillLink } from '@/src/components/PillLink';
import { Shell } from '@/src/components/Shell';

export const metadata = { title: 'Página não encontrada | Sem Crise' };

export default function NotFound() {
  return (
    <Shell>
      <header className="guide-head not-found">
        <div className="container">
          <h1 className="guide-h1">Página não encontrada</h1>
          <p className="guide-answer">
            O endereço mudou ou não existe. Volte ao início ou procure nos guias.
          </p>
          <div className="hero-btns">
            <PillLink href="/">
              Voltar ao início
            </PillLink>
            <Link href="/guias/" className="text-link">
              Ver os guias
            </Link>
          </div>
        </div>
      </header>
    </Shell>
  );
}
