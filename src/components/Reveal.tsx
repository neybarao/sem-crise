'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  /** Posição no grupo: cada item entra 60 ms depois do anterior. */
  order?: number;
}

/** Entrada única ao rolar a página: curta, sem ricochete. */
export const Reveal: React.FC<RevealProps> = ({ children, className, order = 0 }) => (
  <motion.div
    className={className}
    data-reveal
    initial={{ opacity: 0, y: 14 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{ duration: 0.4, delay: order * 0.06, ease: [0.25, 0, 0.1, 1] }}
  >
    {children}
  </motion.div>
);
