import React from 'react';
import Link from 'next/link';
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
          <span className="guide-list-title">{guide.title}</span>
          <span className="guide-list-desc">{guide.description}</span>
        </Link>
      </li>
    ))}
  </ul>
);
