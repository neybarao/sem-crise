'use client';

import React from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

const RINGS = [70, 130, 195, 265];

/**
 * O motivo da marca contado em uma animação: a crise se espalha em ondas a partir
 * do ponto, e um arco de contenção se fecha em volta dela. Ao rolar, as ondas recuam.
 * A entrada é CSS (globals.css), então funciona antes de o JavaScript carregar.
 */
export const Ripple: React.FC = () => {
  const reduceMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const scale = useTransform(scrollY, [0, 700], [1, 0.55]);
  const opacity = useTransform(scrollY, [0, 700], [1, 0.3]);

  return (
    <div className="ripple" aria-hidden="true">
      <motion.svg
        viewBox="0 0 680 680"
        fill="none"
        style={reduceMotion ? undefined : { scale, opacity }}
      >
        <defs>
          <linearGradient id="ripple-fade" x1="0" y1="0" x2="0" y2="1">
            <stop stopColor="#EB3F00" />
            <stop offset="1" stopColor="#EB3F00" stopOpacity="0.08" />
          </linearGradient>
        </defs>
        {RINGS.map((r, i) => (
          <circle
            key={r}
            className="ripple-ring"
            style={{ animationDelay: `${150 + i * 130}ms`, opacity: 0.85 - i * 0.17 }}
            cx="340"
            cy="340"
            r={r}
            stroke="url(#ripple-fade)"
            strokeWidth="1.5"
          />
        ))}
        <circle className="ripple-arc" cx="340" cy="340" r="325" pathLength="100" transform="rotate(130 340 340)" />
        <circle className="ripple-dot" cx="340" cy="340" r="17" fill="#EB3F00" />
      </motion.svg>
    </div>
  );
};
