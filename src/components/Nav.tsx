'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Logo } from './Logo';
import { NAV_LINKS } from '@/src/lib/site';

export const Nav: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setIsOpen(false);
      toggleRef.current?.focus();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen]);

  const close = () => setIsOpen(false);

  return (
    <header className={`nav ${isScrolled || isOpen ? 'scrolled' : ''}`}>
      <div className="container nav-inner">
        <a href="#hero" className="nav-logo" aria-label="Sem Crise, voltar ao início" onClick={close}>
          <Logo size="sm" />
        </a>
        <nav id="menu" className={`nav-links ${isOpen ? 'open' : ''}`} aria-label="Principal">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="nav-link" onClick={close}>
              {link.label}
            </a>
          ))}
        </nav>
        <a href="#gratuitos" className="btn-primary nav-cta" onClick={close}>
          Receber materiais
        </a>
        <button
          ref={toggleRef}
          type="button"
          className="nav-toggle"
          aria-expanded={isOpen}
          aria-controls="menu"
          onClick={() => setIsOpen((open) => !open)}
        >
          {isOpen ? 'Fechar' : 'Menu'}
        </button>
      </div>
    </header>
  );
};
