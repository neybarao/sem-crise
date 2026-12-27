'use client';

import React from 'react';
import { MotionConfig } from 'framer-motion';

/** Desliga deslocamentos para quem pede menos movimento no sistema. */
export const MotionProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <MotionConfig reducedMotion="user">{children}</MotionConfig>
);
