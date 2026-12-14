import React from 'react';
import { motion } from 'framer-motion';

interface SectionHeadingProps {
  index: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  index,
  eyebrow,
  title,
  subtitle,
  align = 'left',
}) => {
  const isCenter = align === 'center';

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`mb-12 md:mb-16 ${isCenter ? 'text-center mx-auto max-w-3xl' : 'max-w-3xl'}`}
    >
      <div
        className={`inline-flex items-center gap-3 px-3.5 py-1.5 rounded-full bg-sky-500/10 border border-sky-400/25 mb-4 ${
          isCenter ? 'mx-auto' : ''
        }`}
      >
        <span className="font-mono text-xs text-sky-400 font-semibold tracking-widest">{index}</span>
        <span className="h-3 w-px bg-sky-400/30" />
        <span className="font-mono text-xs uppercase tracking-[0.18em] text-slate-300">{eyebrow}</span>
      </div>

      <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-metallic">
        {title}
      </h2>

      {subtitle && (
        <p className="mt-4 text-slate-400 text-base sm:text-lg leading-relaxed">
          {subtitle}
        </p>
      )}

      <div className={`mt-6 flex items-center gap-2 ${isCenter ? 'justify-center' : ''}`}>
        <span className="h-[2px] w-16 bg-gradient-to-r from-sky-400 to-blue-600 rounded-full" />
        <span className="h-[2px] w-4 bg-sky-400/40 rounded-full" />
        <span className="h-1.5 w-1.5 rounded-full bg-sky-400 animate-pulse" />
      </div>
    </motion.div>
  );
};
