'use client';

import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

/** Foto do painel principal. Aproxima de leve conforme a página rola. */
export const HeroPhoto: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);

  return (
    <div className="hero-photo" ref={ref}>
      <motion.picture style={reduceMotion ? undefined : { scale }}>
        <source
          type="image/webp"
          srcSet="/fotos/topo-900.webp 900w, /fotos/topo-1536.webp 1536w"
          sizes="(max-width: 768px) 160vw, 100vw"
        />
        {/* eslint-disable-next-line @next/next/no-img-element -- export estático, versões já otimizadas */}
        <img src="/fotos/topo-1536.jpg" alt="" width={1536} height={1024} fetchPriority="high" />
      </motion.picture>
    </div>
  );
};
