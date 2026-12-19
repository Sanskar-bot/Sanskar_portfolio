'use client';

import { motion } from 'framer-motion';
import type { ReactNode } from 'react';
import { dur, ease } from '@/lib/motion';

// The one reveal in the motion language: content rises 12px and fades in, once,
// the first time it scrolls into view. Used for section intros and major blocks only.
// Reduced-motion users: <MotionProvider> (reducedMotion="user") drops the movement.
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: dur.reveal, delay, ease }}
    >
      {children}
    </motion.div>
  );
}
