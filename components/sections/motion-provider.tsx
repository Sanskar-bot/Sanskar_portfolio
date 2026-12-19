'use client';

import { MotionConfig } from 'framer-motion';
import type { ReactNode } from 'react';

// Respect the OS "reduce motion" setting for every framer-motion animation on the
// page, without branching renders (which would break server/client hydration).
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
