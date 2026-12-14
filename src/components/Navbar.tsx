import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Download, Menu, X, Flame } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Education', href: '#education' },
  { label: 'Research', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Publications', href: '#publications' },
  { label: 'Patent & Honors', href: '#achievements' },
  { label: 'FDPs', href: '#fdp' },
  { label: 'Contact', href: '#contact' },
];

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('hero');
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);

      const sections = ['hero', 'about', 'education', 'projects', 'experience', 'publications', 'achievements', 'fdp', 'interests', 'contact'];
      let current = 'hero';
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 160) {
            current = id;
          }
        }
      }
      setActiveId(current);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {/* Top Scroll Progress Indicator */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 z-[70] h-[3px] origin-left bg-gradient-to-r from-blue-600 via-sky-400 to-cyan-300 shadow-[0_0_12px_rgba(56,189,248,0.8)]"
      />

      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'py-3' : 'py-5'
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Primary Navigation"
            className={`flex items-center justify-between rounded-2xl px-4 sm:px-6 py-3 transition-all duration-300 ${
              scrolled
                ? 'glass-panel shadow-[0_12px_40px_rgba(2,4,10,0.8)]'
                : 'bg-navy-950/35 backdrop-blur-md border border-white/10'
            }`}
          >
            {/* Brand */}
            <a href="#hero" className="flex items-center gap-3 group">
              <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500/20 to-blue-700/20 border border-sky-400/35 group-hover:border-sky-400/70 transition-colors">
                <Flame className="h-4 w-4 text-sky-400 group-hover:scale-110 transition-transform" />
              </div>
              <div className="leading-tight">
                <div className="font-display text-sm font-bold tracking-wider text-slate-100">
                  ALEX ARPUTHANATHAN R
                </div>
                <div className="font-mono text-[10px] tracking-[0.2em] text-sky-400">
                  M.E. THERMAL ENG.
                </div>
              </div>
            </a>

            {/* Desktop Links */}
            <div className="hidden lg:flex items-center gap-1">
              {NAV_LINKS.map((item) => {
                const targetId = item.href.slice(1);
                const isActive = activeId === targetId;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    className={`relative px-3 py-1.5 rounded-lg text-xs font-medium tracking-wide transition-colors ${
                      isActive ? 'text-sky-300' : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                        className="absolute inset-0 rounded-lg bg-sky-500/15 border border-sky-400/30"
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </a>
                );
              })}
            </div>

            {/* Resume CTA + Mobile Toggle */}
            <div className="flex items-center gap-3">
              <a
                href={PROFILE.resumeUrl}
                download="Alex_Arputhanathan_R_Resume.pdf"
                className="hidden sm:inline-flex items-center gap-2 rounded-xl bg-sky-500/15 hover:bg-sky-500/25 border border-sky-400/35 px-3.5 py-2 text-xs font-semibold text-sky-200 transition-all hover:shadow-[0_0_20px_rgba(56,189,248,0.28)]"
              >
                <Download className="h-3.5 w-3.5 text-sky-400" />
                <span>Resume</span>
              </a>

              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                className="lg:hidden inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-slate-200 hover:border-sky-400/50 hover:text-sky-300 transition-colors"
              >
                {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </nav>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.22 }}
              className="lg:hidden mx-auto max-w-7xl px-4 sm:px-6 mt-2"
            >
              <div className="glass-panel rounded-2xl p-4 flex flex-col gap-1.5">
                {NAV_LINKS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="px-4 py-2.5 rounded-xl text-sm font-medium text-slate-200 hover:bg-sky-500/15 hover:text-sky-300 transition-colors"
                  >
                    {item.label}
                  </a>
                ))}
                <a
                  href={PROFILE.resumeUrl}
                  download="Alex_Arputhanathan_R_Resume.pdf"
                  onClick={() => setMobileOpen(false)}
                  className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 px-4 py-3 text-sm font-semibold text-white"
                >
                  <Download className="h-4 w-4" />
                  Download Resume (PDF)
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
};
