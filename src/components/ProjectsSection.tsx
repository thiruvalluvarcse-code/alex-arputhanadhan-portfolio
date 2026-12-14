import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Layers, Thermometer, Wind, X, CheckCircle2 } from 'lucide-react';
import { PROJECTS, ProjectItem } from '../data/portfolioData';
import { SectionHeading } from './ui/SectionHeading';
import { TiltCard } from './ui/TiltCard';

const ProjectSchematic: React.FC<{ type: ProjectItem['visualType'] }> = ({ type }) => {
  if (type === 'condenser') {
    return (
      <svg viewBox="0 0 360 170" className="h-full w-full" aria-hidden="true">
        <defs>
          <linearGradient id="thermalCoil" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#f97316" stopOpacity="0.9" />
            <stop offset="50%" stopColor="#38bdf8" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#0ea5e9" stopOpacity="0.95" />
          </linearGradient>
          <linearGradient id="airFlow" x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.05" />
            <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.45" />
          </linearGradient>
        </defs>
        {/* Condenser Housing */}
        <rect x="30" y="18" width="300" height="134" rx="14" fill="rgba(7,15,36,0.7)" stroke="rgba(56,189,248,0.28)" strokeWidth="1.2" />
        {/* Upward Airflow Streamlines */}
        {[85, 145, 205, 265].map((x, idx) => (
          <g key={x}>
            <line x1={x} y1="142" x2={x} y2="28" stroke="url(#airFlow)" strokeWidth="1.5" strokeDasharray="5 5">
              <animate attributeName="stroke-dashoffset" from="20" to="0" dur={`${1.8 + idx * 0.2}s`} repeatCount="indefinite" />
            </line>
            <polygon points={`${x},24 ${x - 4},33 ${x + 4},33`} fill="#38bdf8" opacity="0.6" />
          </g>
        ))}
        {/* Serpentine Heat Exchanger Coil */}
        <path
          d="M 62 52 H 298 C 310 52, 310 74, 298 74 H 62 C 50 74, 50 96, 62 96 H 298 C 310 96, 310 118, 298 118 H 62"
          fill="none"
          stroke="url(#thermalCoil)"
          strokeWidth="5"
          strokeLinecap="round"
        />
        {/* Temperature Probe Nodes */}
        {[
          { x: 90, y: 52, c: '#fb923c' },
          { x: 180, y: 74, c: '#38bdf8' },
          { x: 260, y: 96, c: '#38bdf8' },
          { x: 120, y: 118, c: '#7dd3fc' },
        ].map((node, i) => (
          <g key={i}>
            <circle cx={node.x} cy={node.y} r="7" fill={node.c} opacity="0.22">
              <animate attributeName="r" values="5;10;5" dur="2.4s" repeatCount="indefinite" />
            </circle>
            <circle cx={node.x} cy={node.y} r="3.2" fill={node.c} />
          </g>
        ))}
        <text x="44" y="37" fill="#94a3b8" fontSize="9" fontFamily="JetBrains Mono, monospace">
          T(x,y) THERMAL GRADIENT MAP
        </text>
      </svg>
    );
  }

  if (type === 'refrigerant') {
    return (
      <svg viewBox="0 0 360 170" className="h-full w-full" aria-hidden="true">
        <rect x="30" y="18" width="300" height="134" rx="14" fill="rgba(7,15,36,0.7)" stroke="rgba(56,189,248,0.28)" strokeWidth="1.2" />
        {/* Vapor Compression Loop */}
        <rect x="78" y="46" width="204" height="78" rx="16" fill="none" stroke="rgba(148,163,184,0.35)" strokeWidth="2.5" />
        <rect x="78" y="46" width="204" height="78" rx="16" fill="none" stroke="#38bdf8" strokeWidth="2.5" strokeDasharray="16 14">
          <animate attributeName="stroke-dashoffset" from="60" to="0" dur="2.5s" repeatCount="indefinite" />
        </rect>
        {/* 4 Thermodynamic Cycle Nodes */}
        <circle cx="78" cy="85" r="14" fill="#0c1836" stroke="#38bdf8" strokeWidth="1.8" />
        <text x="78" y="88" textAnchor="middle" fill="#e2e8f0" fontSize="8" fontFamily="JetBrains Mono">COMP</text>

        <circle cx="282" cy="85" r="14" fill="#0c1836" stroke="#cbd5e1" strokeWidth="1.8" />
        <text x="282" y="88" textAnchor="middle" fill="#e2e8f0" fontSize="8" fontFamily="JetBrains Mono">EXP</text>

        <rect x="142" y="34" width="76" height="22" rx="6" fill="#0c1836" stroke="#fb923c" strokeWidth="1.4" />
        <text x="180" y="48" textAnchor="middle" fill="#fdba74" fontSize="8" fontFamily="JetBrains Mono">CONDENSER</text>

        <rect x="142" y="114" width="76" height="22" rx="6" fill="#0c1836" stroke="#38bdf8" strokeWidth="1.4" />
        <text x="180" y="128" textAnchor="middle" fill="#7dd3fc" fontSize="8" fontFamily="JetBrains Mono">EVAPORATOR</text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 360 170" className="h-full w-full" aria-hidden="true">
      <rect x="30" y="18" width="300" height="134" rx="14" fill="rgba(7,15,36,0.7)" stroke="rgba(56,189,248,0.28)" strokeWidth="1.2" />
      {/* 3D Isometric Hybrid Composite Laminate Layers */}
      {[0, 1, 2, 3].map((layer) => {
        const yOff = 48 + layer * 18;
        const colors = ['#38bdf8', '#94a3b8', '#0ea5e9', '#cbd5e1'];
        return (
          <g key={layer}>
            <polygon
              points={`180,${yOff} 275,${yOff + 18} 180,${yOff + 36} 85,${yOff + 18}`}
              fill={colors[layer]}
              fillOpacity={0.14}
              stroke={colors[layer]}
              strokeOpacity={0.7}
              strokeWidth="1.3"
            />
          </g>
        );
      })}
      {/* Load Vector Arrows */}
      <line x1="180" y1="24" x2="180" y2="46" stroke="#38bdf8" strokeWidth="2" />
      <polygon points="180,48 175,39 185,39" fill="#38bdf8" />
      <text x="44" y="37" fill="#94a3b8" fontSize="9" fontFamily="JetBrains Mono, monospace">
        HYBRID LAMINATE STRESS ANALYSIS
      </text>
    </svg>
  );
};

export const ProjectsSection: React.FC = () => {
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  const getIcon = (type: ProjectItem['visualType']) => {
    if (type === 'condenser') return Thermometer;
    if (type === 'refrigerant') return Wind;
    return Layers;
  };

  return (
    <section id="projects" className="relative py-24 sm:py-32">
      <div className="pointer-events-none absolute left-0 top-1/3 h-96 w-96 rounded-full bg-blue-600/10 blur-[130px]" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="03"
          eyebrow="Research & Projects"
          title="Experimental & Computational Engineering Works"
          subtitle="Investigations spanning doctoral evaporative condenser thermophysics, refrigerant mixture simulations, and composite material mechanics."
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-7">
          {PROJECTS.map((project, idx) => {
            const Icon = getIcon(project.visualType);
            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.55, delay: idx * 0.1 }}
              >
                <TiltCard
                  className="flex flex-col h-full p-6 cursor-pointer group"
                  onClick={() => setSelected(project)}
                >
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-500/15 border border-sky-400/30 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-sky-300">
                      <Icon className="h-3.5 w-3.5" />
                      {project.level}
                    </span>
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-300 group-hover:border-sky-400/50 group-hover:text-sky-300 transition-colors">
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>

                  {/* Interactive Engineering Schematic Preview */}
                  <div className="mb-5 h-44 w-full rounded-xl overflow-hidden bg-navy-950/80 border border-white/10 p-1">
                    <ProjectSchematic type={project.visualType} />
                  </div>

                  <div className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                    {project.domain}
                  </div>
                  <h3 className="mt-2 font-display text-xl font-bold text-slate-100 leading-snug group-hover:text-sky-200 transition-colors">
                    {project.title}
                  </h3>
                  <p className="mt-3 text-sm text-slate-400 leading-relaxed flex-grow">
                    {project.summary}
                  </p>

                  <div className="mt-5 pt-4 border-t border-white/10 flex flex-wrap gap-1.5">
                    {project.tools.map((tool) => (
                      <span
                        key={tool}
                        className="rounded-md bg-white/5 border border-white/10 px-2.5 py-1 font-mono text-[11px] text-slate-300"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelected(project);
                    }}
                    className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-sky-400 hover:text-sky-300 transition-colors"
                  >
                    <span>Inspect Technical Brief</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/75 backdrop-blur-md p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 18 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel max-w-2xl w-full rounded-3xl p-6 sm:p-8 border border-sky-400/30 max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="inline-flex items-center rounded-full bg-sky-500/15 border border-sky-400/30 px-3 py-1 font-mono text-xs font-semibold text-sky-300">
                    {selected.level} · {selected.institution}
                  </span>
                  <h3 className="mt-3 font-display text-2xl font-bold text-slate-100 leading-snug">
                    {selected.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Close project details"
                  className="rounded-xl border border-white/15 bg-white/5 p-2 text-slate-300 hover:border-sky-400/50 hover:text-white transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="my-6 h-48 rounded-2xl bg-navy-950/90 border border-white/10 p-2">
                <ProjectSchematic type={selected.visualType} />
              </div>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                {selected.summary}
              </p>

              <div className="mt-6">
                <div className="font-mono text-xs uppercase tracking-widest text-sky-400 mb-3">
                  Technical Focus & Methodology
                </div>
                <ul className="space-y-2.5">
                  {selected.methodology.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-sm text-slate-300">
                      <CheckCircle2 className="h-4 w-4 text-sky-400 shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap gap-2">
                {selected.tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-lg bg-sky-500/10 border border-sky-400/25 px-3 py-1 font-mono text-xs text-sky-200"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
