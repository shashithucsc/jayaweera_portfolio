'use client';

import { ReactNode } from 'react';
import { motion, MotionConfig } from 'framer-motion';

interface RevealProps {
  children: ReactNode;
  className?: string;
}

/** Fades a section in once, the first time it scrolls into view. */
export default function Reveal({ children, className }: RevealProps) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        data-reveal
        className={className}
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '0px 0px -80px 0px' }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      >
        {children}
      </motion.div>
    </MotionConfig>
  );
}
