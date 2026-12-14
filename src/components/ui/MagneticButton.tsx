import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  href?: string;
  download?: string | boolean;
  onClick?: (e: React.MouseEvent<HTMLElement>) => void;
  variant?: 'primary' | 'secondary' | 'ghost';
  type?: 'button' | 'submit' | 'reset';
  ariaLabel?: string;
}

export const MagneticButton: React.FC<MagneticButtonProps> = ({
  children,
  className = '',
  href,
  download,
  onClick,
  variant = 'primary',
  type = 'button',
  ariaLabel,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const x = (e.clientX - (left + width / 2)) * 0.28;
    const y = (e.clientY - (top + height / 2)) * 0.28;
    setPosition({ x, y });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  const variantClasses = {
    primary:
      'bg-gradient-to-r from-sky-500 via-blue-600 to-sky-500 text-white shadow-[0_0_28px_rgba(14,165,233,0.38)] hover:shadow-[0_0_40px_rgba(56,189,248,0.6)] border border-sky-400/40',
    secondary:
      'glass-panel text-slate-100 hover:text-sky-300 border border-slate-300/20 hover:border-sky-400/50 hover:shadow-[0_0_28px_rgba(14,165,233,0.22)]',
    ghost:
      'bg-transparent text-slate-300 hover:text-sky-300 border border-white/10 hover:border-sky-400/40',
  }[variant];

  const baseClasses = `group relative inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl font-display font-medium text-sm tracking-wide transition-all duration-300 overflow-hidden cursor-pointer select-none ${variantClasses} ${className}`;

  const innerContent = (
    <>
      <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/15 to-transparent pointer-events-none" />
      <span className="relative z-10 inline-flex items-center gap-2.5">{children}</span>
    </>
  );

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: 'spring', stiffness: 280, damping: 18, mass: 0.25 }}
      className="inline-block"
    >
      {href ? (
        <a
          href={href}
          download={download}
          onClick={onClick}
          aria-label={ariaLabel}
          className={baseClasses}
          data-cursor="pointer"
        >
          {innerContent}
        </a>
      ) : (
        <button
          type={type}
          onClick={onClick}
          aria-label={ariaLabel}
          className={baseClasses}
          data-cursor="pointer"
        >
          {innerContent}
        </button>
      )}
    </motion.div>
  );
};
