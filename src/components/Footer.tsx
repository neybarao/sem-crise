import React from 'react';
import { Logo } from './Logo';
import { NAV_LINKS } from '@/src/lib/site';

export const Footer: React.FC = () => (
  <footer className="footer">
    <div className="container footer-inner">
      <Logo size="md" />
      <nav className="footer-links" aria-label="Rodapé">
        {NAV_LINKS.map((link) => (
          <a key={link.href} href={link.href}>
            {link.label}
          </a>
        ))}
      </nav>
      <p className="footer-copy">© 2026 Sem Crise. Assessoria de comunicação de crise.</p>
    </div>
  </footer>
);
