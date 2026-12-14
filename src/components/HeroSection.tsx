import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Download, Compass, Sparkles, Thermometer, Cpu, GraduationCap } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { ThermalCanvas } from './ThermalCanvas';
import { MagneticButton } from './ui/MagneticButton';

export const HeroSection: React.FC = () => {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-28 pb-20"
    >
      {/* Animated Engineering Gradient & Thermal Simulation Background */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_rgba(14,165,233,0.16),_transparent_52%),radial-gradient(ellipse_at_bottom_right,_rgba(37,99,235,0.18),_transparent_52%)]" />
      <div className="pointer-events-none absolute inset-0 engineering-grid opacity-45" />
      <ThermalCanvas />

      {/* 3D Ambient Engineering Orbitals */}
      <div className="pointer-events-none absolute -top-24 -right-24 h-[480px] w-[480px] rounded-full bg-sky-500/10 blur-[120px] animate-pulse-glow" />
      <div className="pointer-events-none absolute -bottom-32 -left-24 h-[460px] w-[460px] rounded-full bg-blue-600/12 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Typography, Tagline & CTAs */}
          <div className="lg:col-span-7 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="inline-flex flex-wrap items-center justify-center lg:justify-start gap-2.5 px-4 py-2 rounded-full glass-panel border border-sky-400/30 mb-6"
            >
              <span className="h-2 w-2 rounded-full bg-sky-400 animate-ping" />
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-sky-300 font-semibold">
                {PROFILE.qualification}
              </span>
              <span className="hidden sm:inline text-slate-500">•</span>
              <span className="hidden sm:inline font-mono text-xs text-slate-300">
                Engineering Researcher & Academic
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-4xl sm:text-5xl md:text-6xl xl:text-[4.25rem] font-bold tracking-tight leading-[1.06] text-metallic text-electric-glow"
            >
              ALEX ARPUTHANATHAN R
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.32 }}
              className="mt-4 flex flex-wrap items-center justify-center lg:justify-start gap-3 text-xs sm:text-sm font-mono text-slate-300"
            >
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-white/5 border border-white/10 px-3 py-1.5">
                <GraduationCap className="h-3.5 w-3.5 text-sky-400" />
                Ph.D Scholar · Anna University
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-white/5 border border-white/10 px-3 py-1.5">
                <Thermometer className="h-3.5 w-3.5 text-sky-400" />
                Heat & Mass Transfer
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-white/5 border border-white/10 px-3 py-1.5">
                <Cpu className="h-3.5 w-3.5 text-sky-400" />
                Patent Published (2024)
              </span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.42 }}
              className="mt-7 text-lg sm:text-xl md:text-2xl font-display font-medium text-slate-200 max-w-2xl mx-auto lg:mx-0 leading-relaxed"
            >
              “{PROFILE.tagline}”
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="mt-4 text-sm sm:text-base text-slate-400 max-w-2xl mx-auto lg:mx-0 leading-relaxed"
            >
              Thermal engineering researcher and academic professional combining experimental heat-transfer
              analysis, refrigerant cycle simulation, peer-reviewed publications, and nearly three years
              of university teaching & three years of dedicated research.
            </motion.p>

            {/* Primary Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.6 }}
              className="mt-9 flex flex-wrap items-center justify-center lg:justify-start gap-4"
            >
              <MagneticButton href="#projects" variant="primary" ariaLabel="Explore My Work">
                <Compass className="h-4 w-4" />
                <span>Explore My Work</span>
              </MagneticButton>

              <MagneticButton
                href={PROFILE.resumeUrl}
                download="Alex_Arputhanathan_R_Resume.pdf"
                variant="secondary"
                ariaLabel="Download Resume PDF"
              >
                <Download className="h-4 w-4 text-sky-400" />
                <span>Download Resume</span>
              </MagneticButton>
            </motion.div>
          </div>

          {/* Right Column: Profile Photo inside Animated Circular Engineering Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.88 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative flex items-center justify-center h-[310px] w-[310px] sm:h-[380px] sm:w-[380px]">
              {/* Outer Ambient Thermal Aura */}
              <div className="absolute inset-4 rounded-full bg-gradient-to-tr from-blue-600/30 via-sky-400/20 to-cyan-300/20 blur-2xl animate-pulse-glow" />

              {/* Rotating Engineering Telemetry SVG Dial */}
              <svg
                viewBox="0 0 400 400"
                className="absolute inset-0 h-full w-full animate-spin-slow"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.85" />
                    <stop offset="50%" stopColor="#94a3b8" stopOpacity="0.2" />
                    <stop offset="100%" stopColor="#0ea5e9" stopOpacity="0.8" />
                  </linearGradient>
                </defs>
                <circle
                  cx="200"
                  cy="200"
                  r="188"
                  fill="none"
                  stroke="url(#ringGrad)"
                  strokeWidth="1.5"
                  strokeDasharray="10 8"
                />
                <circle
                  cx="200"
                  cy="200"
                  r="174"
                  fill="none"
                  stroke="rgba(56, 189, 248, 0.25)"
                  strokeWidth="1"
                  strokeDasharray="48 18 8 18"
                />
                {/* Orbital Marker Nodes */}
                <circle cx="200" cy="12" r="4" fill="#38bdf8" />
                <circle cx="200" cy="388" r="3" fill="#cbd5e1" />
                <circle cx="388" cy="200" r="3.5" fill="#0ea5e9" />
              </svg>

              {/* Counter-Rotating Inner Technical Ring */}
              <svg
                viewBox="0 0 360 360"
                className="absolute inset-5 h-[calc(100%-2.5rem)] w-[calc(100%-2.5rem)] animate-spin-reverse-slow"
                aria-hidden="true"
              >
                <circle
                  cx="180"
                  cy="180"
                  r="164"
                  fill="none"
                  stroke="rgba(148, 163, 184, 0.28)"
                  strokeWidth="1.2"
                  strokeDasharray="2 10"
                />
                <path
                  d="M 180 10 A 170 170 0 0 1 325 94"
                  fill="none"
                  stroke="#38bdf8"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <path
                  d="M 180 350 A 170 170 0 0 1 35 266"
                  fill="none"
                  stroke="#0284c7"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </svg>

              {/* Profile Image Container */}
              <div className="relative h-[220px] w-[220px] sm:h-[268px] sm:w-[268px] rounded-full p-1.5 bg-gradient-to-br from-sky-400/70 via-slate-300/30 to-blue-700/70 shadow-[0_0_50px_rgba(14,165,233,0.3)]">
                <div className="relative h-full w-full overflow-hidden rounded-full bg-navy-950 border border-white/15">
                  <img
                    src={PROFILE.photoUrl}
                    alt="Alex Arputhanathan R - Thermal Engineering Researcher"
                    className="h-full w-full object-cover object-top scale-[1.03] brightness-[0.97] contrast-[1.04]"
                  />
                  {/* Subtle studio rim overlay to integrate seamlessly with dark theme */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-full shadow-[inset_0_0_28px_rgba(4,8,20,0.65)] ring-1 ring-inset ring-sky-300/20"
                  />
                </div>
              </div>

              {/* Floating Telemetry Badges around Frame */}
              <motion.div
                animate={{ y: [-4, 4, -4] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -bottom-1 sm:bottom-2 -left-2 sm:left-0 glass-panel rounded-xl px-3.5 py-2 border border-sky-400/30 shadow-lg"
              >
                <div className="flex items-center gap-2">
                  <Sparkles className="h-3.5 w-3.5 text-sky-400" />
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                      GATE 2015
                    </div>
                    <div className="font-display text-xs font-bold text-slate-100">
                      Score 443
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [4, -4, 4] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute top-3 sm:top-5 -right-2 sm:right-0 glass-panel rounded-xl px-3.5 py-2 border border-sky-400/30 shadow-lg"
              >
                <div className="font-mono text-[10px] uppercase tracking-wider text-sky-400">
                  Research & Teaching
                </div>
                <div className="font-display text-xs font-bold text-slate-100">
                  5+ Yrs Combined
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Animated Scroll Indicator */}
      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-7 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-400 hover:text-sky-300 transition-colors"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.28em]">Scroll to Explore</span>
        <div className="flex h-9 w-5 items-start justify-center rounded-full border border-slate-500/50 p-1">
          <motion.span
            animate={{ y: [0, 12, 0], opacity: [1, 0.3, 1] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            className="h-2 w-1 rounded-full bg-sky-400"
          />
        </div>
        <ArrowDown className="h-3.5 w-3.5 text-sky-400/80 animate-bounce" />
      </motion.a>
    </section>
  );
};
