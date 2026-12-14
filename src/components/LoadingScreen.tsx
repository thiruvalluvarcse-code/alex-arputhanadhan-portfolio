import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface LoadingScreenProps {
  onComplete: () => void;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const start = performance.now();
    const duration = 900;
    let raf = 0;

    const tick = (now: number) => {
      const pct = Math.min(100, Math.round(((now - start) / duration) * 100));
      setProgress(pct);
      if (pct < 100) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setVisible(false);
          setTimeout(onComplete, 420);
        }, 120);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.03 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#02040a] px-6"
        >
          <div className="pointer-events-none absolute inset-0 engineering-grid opacity-30" />
          <div className="pointer-events-none absolute h-80 w-80 rounded-full bg-sky-500/15 blur-[110px]" />

          <div className="relative flex flex-col items-center">
            {/* Animated Thermal Core Ring */}
            <div className="relative h-24 w-24 mb-7 flex items-center justify-center">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0 rounded-full border border-dashed border-sky-400/50"
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-2 rounded-full border border-slate-400/25 border-t-sky-400"
              />
              <span className="font-mono text-sm font-semibold tracking-widest text-sky-300">
                {progress}%
              </span>
            </div>

            <div className="font-display text-lg sm:text-xl font-bold tracking-[0.22em] text-metallic text-center">
              ALEX ARPUTHANATHAN R
            </div>
            <div className="mt-2 font-mono text-[11px] uppercase tracking-[0.28em] text-sky-400/80">
              Initializing Thermal Research Portfolio
            </div>

            <div className="mt-6 h-[2px] w-56 sm:w-64 overflow-hidden rounded-full bg-slate-800/80">
              <div
                className="h-full bg-gradient-to-r from-blue-600 via-sky-400 to-cyan-300 transition-all duration-75"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
