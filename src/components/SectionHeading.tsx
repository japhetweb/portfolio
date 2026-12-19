import React from 'react';
import { motion } from 'framer-motion';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
}

const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  description,
  align = 'center',
}) => (
  <motion.div
    initial={{ opacity: 0, y: 16 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-80px' }}
    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    className={align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}
  >
    <span className="eyebrow">
      <span className="h-px w-6 bg-current" />
      {eyebrow}
    </span>
    <h2 className="heading-display mt-3 text-3xl sm:text-4xl">{title}</h2>
    {description && (
      <p className="mt-4 text-base leading-relaxed text-ink-600 dark:text-ink-400">
        {description}
      </p>
    )}
  </motion.div>
);

export default SectionHeading;
