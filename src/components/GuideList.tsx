import React from 'react';
import Link from 'next/link';
import { Photo } from './Photo';
import { GUIDES } from '@/src/lib/guides';

interface GuideListProps {
  /** Guia que está aberto e não precisa aparecer na lista. */
  except?: string;
}

export const GuideList: React.FC<GuideListProps> = ({ except }) => (
  <ul className="guide-list">
    {GUIDES.filter((guide) => guide.slug !== except).map((guide) => (
      <li key={guide.slug}>
        <Link href={`/guias/${guide.slug}/`}>
          <Photo name={guide.photo} alt="" sizes="(max-width: 768px) 92vw, 280px" />
          <span>
            <span className="guide-list-title">{guide.title}</span>
            <span className="guide-list-desc">{guide.description}</span>
          </span>
        </Link>
      </li>
    ))}
  </ul>
);
