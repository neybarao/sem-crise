import React from 'react';
import { Footer } from './Footer';
import { Nav } from './Nav';

/** Estrutura das páginas internas: menu, conteúdo e rodapé. */
export const Shell: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <>
    <a href="#conteudo" className="skip-link">
      Ir para o conteúdo
    </a>
    <Nav />
    <main id="conteudo" tabIndex={-1}>
      {children}
    </main>
    <Footer />
  </>
);
